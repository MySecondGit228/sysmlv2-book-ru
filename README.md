# The SysML v2 Book — EN / RU Edition

A bilingual English–Russian edition of **The SysML v2 Book** — a practical
guide to the textual syntax of SysML v2, based on the OMG specification.

> **Original project:** [The SysML v2 Book](https://rickymillar.github.io/sysmlv2-book/)
> by sysml-rs contributors.
> **Original repository:** <https://github.com/RickyMillar/sysmlv2-book>
>
> This is an independent bilingual edition. The Russian translation is an
> editorial interpretation and is not affiliated with or endorsed by OMG.

## What is in here

Sixteen chapters that build one model incrementally — a smart coffee machine,
with a grinder, a brewer, a water tank and a control panel — from definitions
and usages through structure, connections, actions, states, expressions and
constraints, requirements and verification, up to running the model.

Then ten appendices for reference: a syntax quick reference, a SysML v1
migration guide, the Systems Modeling API, tooling notes, the physics-aware
simulation reference, diagnostic codes, a relationship and element kind
reference, a lexical reference, modeling review checklists, and a guide to
occurrences, time slices, and snapshots.

## Language versions

| Version | URL | Description |
|---|---|---|
| English | `/en/` | Original edition |
| Русский | `/ru/` | Professional Russian translation |

The root page (`/`) provides language selection. Each version has its own
table of contents, navigation, and search. A language switcher button
(EN / RU) is available on every page and navigates to the corresponding
chapter in the other language.

## The specification is the authority

The book teaches the language as the OMG SysML v2 and KerML specifications
define it, and cites clauses where a claim is load-bearing so you can check it.
Where it describes something a *tool* does rather than something the *language*
says, that is called out separately — usually in a blockquote — so you can skip
it and still learn the language.

Examples are checked with a maintainer-run tool rather than written from
memory. `tools/check-code-blocks.py` extracts every `sysml` code block in the
book and parse-checks it against a real parser:

```bash
SYSML_BIN=/path/to/sysml python3 tools/check-code-blocks.py
```

It reports blocks that fail to parse in any valid context. It needs a built
`sysml` binary from [sysml-rs](https://github.com/RickyMillar/sysml-rs).
The check is not yet enforced in this repository's CI: sysml-rs releases do
not currently publish the `sysml` CLI as a prebuilt binary, and generating
the parser from source is too slow for the book's build workflow, so the
check runs on a maintainer's machine before publishing.

## Repository layout

- `src/` -- English chapter sources. `src/SUMMARY.md` is the table of contents
- `src-ru/` -- Russian chapter sources. `src-ru/SUMMARY.md` is the Russian TOC
- `src/viewer/` -- committed standalone renderer bundle and baked ViewModel fixtures
- `examples/` -- three runnable example projects, 28 model files. The running
  coffee machine is `examples/coffee-machine/` (15 files)
- `tools/` -- the code-sample checker and diagram-baking scripts
- `book.toml` -- English mdBook configuration
- `book-ru.toml` -- Russian mdBook configuration
- `theme/` -- shared theme files (tabs, language switcher)

## Building

Needs [mdBook](https://rust-lang.github.io/mdBook/) and the `tabs`
preprocessor:

```bash
cargo install mdbook mdbook-tabs

# Build English edition
mdbook build             # output in docs/en/

# Build Russian edition
cp book.toml book.toml.en.bak
cp book-ru.toml book.toml
mdbook build
cp book.toml.en.bak book.toml
rm book.toml.en.bak      # output in docs/ru/

# Or build both at once:
./tools/build-all.sh

# Preview
mdbook serve -d docs/en  # English at http://localhost:3000
```

`create-missing` is off in both configurations, so a table-of-contents entry
pointing at a file that does not exist fails the build rather than quietly
generating an empty page.

### Refreshing embedded diagrams

The book ships a static copy of the current `sysml-rs` SVG renderer and pruned
ViewModel JSON for its declared coffee-machine views. This keeps GitHub Pages
self-contained; readers do not need a server running behind an embed. With a
sibling `sysml-rs` checkout, rebuild both the bundle and fixtures with:

```bash
./tools/build-viewer.sh
```

The script uses `sysml export viewmodel`, checks every baked JSON payload has
the ViewModel schema, and writes the committed `src/viewer/` output. Set
`SYSML_BIN=/path/to/sysml` to use a prebuilt CLI instead of `cargo run`.

## Architecture: bilingual edition

This repository maintains two independent mdBook builds from parallel source
trees:

- **English** (`src/`) — kept as close to upstream as possible. No editorial
  changes, no silent fixes.
- **Russian** (`src-ru/`) — professional translation following the project's
  terminology policy.

Both builds share:
- `examples/` — SysML v2 model files (never translated)
- `src/viewer/` — embedded diagram renderer and fixtures
- `src/css/` — diagram styling
- `theme/` — tabs preprocessor styles, language switcher script
- `sysml-highlight.js` — SysML syntax highlighting

The GitHub Actions workflow builds both editions and deploys them under
`/en/` and `/ru/` subpaths.

## Translating code blocks

Code blocks (SysML v2 models) are **never translated**:

- Keywords (`part def`, `item def`, `action`, `state`, etc.) stay in English
- Identifiers (variable names, type names, package names) stay in English
- Imports, expressions, commands, file paths stay in English
- Comments inside code blocks stay in English by default

Only the explanatory prose is translated. This ensures technical accuracy and
allows readers to run the examples as-is.

## Contributing

Corrections are the most useful contribution, particularly anywhere the book
states something the specification does not support. If you are reporting a
problem with an example, please include the output of `sysml check` on it.

For translation contributions, see `TRANSLATION_PLAN.md` and
`TRANSLATION_PROGRESS.md`.

## Licence

The prose is [CC-BY-4.0](LICENSE-CC-BY-4.0). The code samples and everything
under `examples/` are `MIT OR Apache-2.0`, the same terms as the tool, so you
can lift a snippet into your own model without inheriting an attribution
obligation. See [LICENSE](LICENSE).

The Russian translation inherits the CC-BY-4.0 licence for the translated
prose, and the MIT OR Apache-2.0 licence for the code samples (unchanged from
the original).

## Synchronising with upstream

The English source (`src/`) tracks the upstream commit
`87d74b3` ("Correct the syntax and relationship-kind appendices against the
specification"). To sync:

1. Add the upstream remote if not already present:
   ```bash
   git remote add upstream https://github.com/RickyMillar/sysmlv2-book.git
   ```
2. Fetch and compare:
   ```bash
   git fetch upstream
   git diff upstream/main -- src/
   ```
3. Update `src/` files as needed, then update
   `TRANSLATION_PROGRESS.md` with the new base commit SHA.
4. Mark affected Russian chapters as "Outdated" and translate updates.
