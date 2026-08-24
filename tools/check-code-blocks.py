#!/usr/bin/env python3
"""Parse-check every ```sysml block in the book.

Each block is tried in several contexts (top level, in a package, as an
expression, as a constraint body, in a part body) because book snippets are
legitimately fragments of a larger model. A block is reported only if it
parses in none of them.

Blocks using `...` elision are illustrative and skipped. Blocks using
<angle> placeholders are syntax templates and belong in a ```text fence --
they are counted separately rather than parse-checked.

Usage:  SYSML_BIN=/path/to/sysml python3 tools/check-code-blocks.py
"""
import re, subprocess, sys, json, tempfile, pathlib, os, shutil

BOOK = pathlib.Path(os.environ.get("BOOK_ROOT", pathlib.Path(__file__).resolve().parent.parent))
# Path to a built `sysml` binary. Override with SYSML_BIN.
SYSML = os.environ.get("SYSML_BIN", "sysml")
ELIDE = re.compile(r'(^|\s)\.\.\.(\s|$)|‹|›|<\.\.\.>')
# A syntax TEMPLATE uses <angle> placeholders / [optional] parts. Per STYLE_GUIDE
# these belong in a ```text fence, not ```sysml -- so flag, don't parse-check.
TEMPLATE = re.compile(r'<[A-Za-z][A-Za-z0-9 _|:.]*>')

# Diagnostics that are defects in the TOOL, not in the book. A sample matching
# one of these is correct per the specification and must not be "fixed".
#
# satisfy-a-viewpoint: SysML-vocab.ttl declares ViewpointDefinition to be an
# rdfs:subClassOf RequirementDefinition ("...concerns that are to be satisfied
# by creating a view of a model"), and SatisfyRequirementUsage accepts any
# requirement-kind reference. The resolver does not admit the Viewpoint
# subclasses, so it reports a legal construct as unknown. Reproduces on the
# repo's own examples/coffee-machine/views.sysml, independent of the chapters.
KNOWN_TOOL_DEFECTS = [
    (re.compile(r"references unknown requirement '\w*Viewpoint'"),
     "satisfy-a-viewpoint: ViewpointDefinition is an rdfs:subClassOf "
     "RequirementDefinition, so satisfying one is what the spec intends; the "
     "resolver does not admit the Viewpoint subclasses"),
    (re.compile(r"Unexpected keyword `parallel` in state (definition|usage)"),
     "parallel state body: SysML.xtext:1740 and :1832 both define the body as "
     "`( isParallel ?= 'parallel' )? '{' StateBodyPart '}'`, so the keyword is "
     "spec; sysml-rs's parser does not accept it"),
    (re.compile(r"for loop '.*' in '.*' has no collection reference"),
     "for-loop collection (AX009): SysML.xtext:1619 defines "
     "`'for' ForVariableDeclarationMember 'in' NodeParameterMember`, so "
     "`for x in xs` is spec. The lowering never records the collection, and the "
     "tool's own snapshot test shows AX009 firing on `for item in items` while "
     "advising 'add a collection, e.g. `for x in items`'"),
]

def blocks(path):
    """Yield (start_line, code) for each ```sysml fence."""
    lines = path.read_text().splitlines(keepends=True)
    out, i = [], 0
    while i < len(lines):
        if lines[i].rstrip() == "```sysml":
            start = i + 1
            body = []
            i += 1
            while i < len(lines) and lines[i].rstrip() != "```":
                body.append(lines[i]); i += 1
            out.append((start + 1, "".join(body)))
        i += 1
    return out

def raw(code, tmpdir, n, tag=""):
    f = pathlib.Path(tmpdir) / f"b{n}{tag}.sysml"
    f.write_text(code)
    r = subprocess.run([SYSML, "--quiet", "inspect", "--no-stdlib",
                        "--diagnostics", "--json", str(f)],
                       capture_output=True, text=True, timeout=120)
    txt = r.stdout.strip()
    s = txt.find("[")
    if s < 0:
        return []
    try:
        return [d for d in json.loads(txt[s:]) if d.get("severity") == "error"]
    except json.JSONDecodeError:
        return [{"message": "HARNESS: unparseable diagnostics output"}]

# Wrappers tried in order. A block that is clean in ANY context is valid --
# book snippets are legitimately written as fragments of a larger model.
# Declaration keywords. A block containing any of these at the start of a line
# is a declaration block, and must NOT be retried as an expression -- the
# expression wrapper is lenient enough to swallow a broken declaration whole and
# report success, which manufactures a false pass. (It did exactly that for a
# 32-line `state def ... parallel` block that the parser genuinely rejects.)
DECL = re.compile(r'^\s*(package|part|action|state|attribute|item|port|connection|'
                  r'interface|requirement|constraint|calc|enum|metadata|view|viewpoint|'
                  r'rendering|analysis|verification|use|case|allocation|flow|doc|import|'
                  r'alias|occurrence|individual|transition|succession|exhibit|perform|'
                  r'satisfy|assert|allocate|variation|ref|abstract|standard)\b', re.M)

def contexts(code):
    """Wrappers worth trying for THIS block, most literal first."""
    yield ("toplevel",   code)
    yield ("in-package",  "package __W {\n%s\n}\n" % code)
    if DECL.search(code):
        # A declaration block belongs at top level or in a package. Trying it as
        # an expression or a constraint body proves nothing.
        yield ("member-of-def", "package __W {\n part def __P {\n%s\n}\n}\n" % code)
        return
    body = code.strip().rstrip(";")
    if len(body.splitlines()) <= 6:
        yield ("expression", "package __W {\n calc def __C { return : Anything = %s; }\n}\n" % body)
        yield ("constraint", "package __W {\n constraint def __K { %s }\n}\n" % code)

def check(code, tmpdir, n):
    """Return (errors, context). Empty errors == valid in some context."""
    first = None
    for tag, wrapped in contexts(code):
        try:
            errs = raw(wrapped, tmpdir, n, tag)
        except Exception as e:
            errs = [{"message": f"HARNESS: {e}"}]
        if not errs:
            return [], tag
        if first is None:
            first = errs
    return first, "none"

def main():
    if shutil.which(SYSML) is None and not pathlib.Path(SYSML).exists():
        sys.exit(f"sysml binary not found: {SYSML}\n"
                 "Build it from the sysml-rs repo and set SYSML_BIN to its path.")
    targets = sys.argv[1:] or sorted(
        str(p.relative_to(BOOK)) for p in BOOK.glob("src/**/*.md"))
    tot = ok = elided = failed = 0
    report = []
    ctxs = {}
    templates = []
    toolbugs = []
    with tempfile.TemporaryDirectory() as td:
        for rel in targets:
            p = BOOK / rel
            if not p.exists():
                continue
            for ln, code in blocks(p):
                tot += 1
                if ELIDE.search(code):
                    elided += 1
                    continue
                if TEMPLATE.search(code):
                    templates.append((rel, ln))
                    continue
                errs, ctx = check(code, td, tot)
                if errs and all(any(pat.search(e.get("message", ""))
                                    for pat, _ in KNOWN_TOOL_DEFECTS) for e in errs):
                    toolbugs.append((rel, ln))
                    continue
                if errs:
                    failed += 1
                    report.append((rel, ln, errs, code))
                else:
                    ok += 1
                    ctxs[ctx] = ctxs.get(ctx, 0) + 1
    for rel, ln, errs, code in report:
        print(f"\n=== {rel}:{ln} ===")
        for e in errs[:3]:
            print(f"  ! {e['message']}")
        first = [l for l in code.splitlines() if l.strip()][:4]
        for l in first:
            print(f"    | {l}")
    if templates:
        from collections import Counter
        print("\nMIS-FENCED TEMPLATES (should be ```text) per file:")
        for f, n in Counter(f for f, _ in templates).most_common():
            print(f"  {n:3d}  {f}")
    if toolbugs:
        print("\nKNOWN TOOL DEFECTS (sample is correct, parser is not):")
        for f, ln in toolbugs:
            print(f"  {f}:{ln}")
        for _, why in KNOWN_TOOL_DEFECTS:
            print(f"  cause: {why}")
    print("\nvalid-in-context:", ctxs)
    print(f"\nTOTAL={tot}  CLEAN={ok}  ILLUSTRATIVE={elided}  TEMPLATES={len(templates)}  TOOL-DEFECT={len(toolbugs)}  GENUINE-FAIL={failed}")

main()
