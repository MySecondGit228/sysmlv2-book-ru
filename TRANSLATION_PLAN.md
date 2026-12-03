# Translation Plan — The SysML v2 Book EN/RU Edition

## 1. Licence assessment

The original book prose is licensed under **CC-BY-4.0** (Creative Commons Attribution 4.0 International).

Section 2(a)(1)(b) explicitly grants the right to:

> produce, reproduce, and Share **Adapted Material** — material … that is
> translated, altered, arranged, transformed, or otherwise modified.

Section 3(a)(4) confirms that adapted material may be shared under the
Adapter's License, provided it does not prevent recipients from complying
with CC-BY-4.0.

The code samples and `examples/` are **MIT OR Apache-2.0**, which also
permits translation and adaptation.

**Conclusion: the licence explicitly permits creating and distributing a
Russian-language translation.** The only obligation is proper attribution
(Section 3(a)(1)): retain author credits, the copyright notice, a reference
to CC-BY-4.0, and a notice indicating modifications.

## 2. Architecture overview

### 2.1 Generator

- **mdBook** (v0.5.2) with the **mdbook-tabs** preprocessor (v0.3.4).
- mdBook natively supports a single `src/` directory and a single `book.toml`.
- It does **not** have built-in i18n / multi-language support like Hugo or
  Jekyll plugins.

### 2.2 Chosen architecture: dual `book.toml` + shared resources

We use **two independent mdBook builds**, each with its own `book.toml`,
pointing at its own `src/` tree, but **sharing** all non-text assets:

| Resource | Location | Shared by EN / RU |
|---|---|---|
| English source files | `src/` | EN only |
| Russian source files | `src-ru/` | RU only |
| Images, diagrams, fixtures | `src/viewer/` | Both |
| CSS | `src/css/` | Both |
| Examples | `examples/` | Both |
| Tools | `tools/` | Both |
| Theme | `theme/` | Both |
| Syntax highlighter | `sysml-highlight.js` | Both |

Each build outputs to a separate subdirectory under `_book/`:
- `mdbook-en build` → `_book/en/`
- `mdbook-ru build` → `_book/ru/`

### 2.3 Directory structure (post-implementation)

```
sysmlv2-book-ru/
├── book.toml                          # EN default (unchanged from upstream)
├── book-ru.toml                       # RU configuration (new)
├── README.md                          # Updated for bilingual edition
├── TRANSLATION_PLAN.md               # This file
├── TRANSLATION_PROGRESS.md           # Per-chapter status
├── TRANSLATION_REPORT.md             # Final report (created at end)
├── GLOSSARY.md                       # Terminology glossary (new)
├── LICENSE*                          # Original licences (unchanged)
├── sysml-highlight.js                # Shared
├── theme/                            # Shared
│   ├── tabs.css
│   ├── tabs.js
│   └── head.hbs                      # Shared header template (new)
├── src/                              # EN source (upstream, minimally modified)
│   ├── SUMMARY.md
│   ├── title.md
│   ├── ch01-*.md … ch16-*.md
│   ├── appendix-*.md
│   ├── language-reference/
│   ├── viewer/
│   ├── css/
│   └── language-pack/
├── src-ru/                           # RU source (new)
│   ├── SUMMARY.md                    # Russian TOC
│   ├── title.md                      # Russian title page
│   ├── ch01-*.md … ch16-*.md         # Russian chapters
│   ├── appendix-*.md                 # Russian appendices
│   ├── language-reference/           # Russian language reference
│   ├── viewer/                       # Symlink or copy of src/viewer/
│   ├── css/                          # Symlink or copy of src/css/
│   └── language-pack/                # Symlink or copy of src/language-pack/
├── examples/                         # Shared
├── tools/                            # Shared
├── .github/
│   └── workflows/
│       └── pages.yml                 # Updated for dual build
└── _book/                            # Build output (gitignored)
    ├── en/                           # English site
    │   ├── index.html
    │   ├── ch01-why-textual-sysml.html
    │   └── …
    └── ru/                           # Russian site
        ├── index.html
        ├── ch01-pochemu-textovyy-sysml-v2.html
        └── …
```

### 2.4 Language switcher

A lightweight JavaScript-based language switcher is embedded in the mdBook
header template (`theme/head.hbs`). It:

1. Detects the current chapter slug (e.g. `ch03-definitions-and-usages`).
2. Maps it to the corresponding chapter in the other language.
3. Navigates to `<base>/en/ch03-definitions-and-usages.html` or
   `<base>/ru/ch03-pochemu-textovyy-sysml-v2.html`.
4. If a translation is not yet available, shows a fallback link to the
   English original.

The switcher is a small inline script — no external dependencies.

### 2.5 Root page (index.html)

A minimal `index.html` is placed at the root of the published site. It:

- Detects the user's preferred language (via `Accept-Language` header
  simulation via JS, or simply shows a language selection page).
- Provides two large clickable cards: "English" and "Русский".
- Links to `/en/` and `/ru/` respectively.

### 2.6 GitHub Pages deployment

The site is published as a **GitHub Pages Project Page** (under
`<username>.github.io/<repo>/`), not a User Page (`<username>.github.io`).

The workflow builds both versions and uploads the combined `_book/` as the
deploy artifact. The published URL structure:

```
https://mysecondgit228.github.io/sysmlv2-book-ru/      → index.html (language selection)
https://mysecondgit228.github.io/sysmlv2-book-ru/en/    → English book
https://mysecondgit228.github.io/sysmlv2-book-ru/ru/    → Russian book
```

## 3. Implementation phases

### Phase 1: Infrastructure (no content changes to EN)

1. Create `src-ru/` directory structure mirroring `src/`.
2. Create `book-ru.toml` with RU metadata.
3. Create `theme/head.hbs` with language switcher.
4. Create root `index.html` for language selection.
5. Update `.github/workflows/pages.yml` for dual build.
6. Verify both builds succeed locally.

### Phase 2: Glossary and style guide

1. Create `GLOSSARY.md` with SysML v2 / KerML terminology.
2. Create `STYLE_GUIDE.md` (internal) for translation conventions.

### Phase 3: Translation — chapters (1–16)

Translate each chapter sequentially:
- ch01 → ch16, preserving all code blocks, cross-references, and diagram embeds.

### Phase 4: Translation — appendices (A–J)

Translate all 10 appendices.

### Phase 5: Translation — language reference

Translate the language reference section (13 topic pages).

### Phase 6: Integration and quality assurance

1. Verify all cross-references in RU version.
2. Test language switcher functionality.
3. Verify shared resources load correctly in both versions.
4. Run full build for both EN and RU.
5. Quality review of terminology, grammar, and technical accuracy.

### Phase 7: Documentation and reporting

1. Update `README.md` for bilingual edition.
2. Create `TRANSLATION_REPORT.md`.
3. Final verification.

## 4. Technical decisions

| Decision | Choice | Rationale |
|---|---|---|
| Separate `src-ru/` vs. subdirectories | Parallel directory | Cleanest separation; no mdBook plugin needed |
| Shared viewer / examples | Symlink or copy | Avoids duplication; one source of truth |
| Language switcher | Inline JS in `head.hbs` | No external dependencies; works with static site |
| Root page | Static `index.html` | Simplest approach for GitHub Pages |
| Upstream sync | Preserve `src/` untouched | Easy to rebase or cherry-pick from upstream |
| mdBook version | Keep 0.5.2 | Matches upstream CI; stability |
| Code blocks | Unchanged in RU | SysML v2 syntax is English; never translated |
| Cross-references | Updated to point at same-language target | User stays in their chosen language |
| Diagrams | Keep original images; translate captions | Technical accuracy preserved |
| Language-pack JSON | Shared (machine-readable, no translation needed) | Not reader-facing content |

## 5. Upstream sync strategy

- The `src/` directory is kept identical to upstream (the commit SHA is
  recorded in `TRANSLATION_PROGRESS.md`).
- When upstream updates, compare `src/` against the new upstream to identify
  changed files.
- Update `TRANSLATION_PROGRESS.md` status to "Outdated" for affected RU
  chapters.
- Translate updated sections; update the source commit SHA record.

## 6. Risk assessment

| Risk | Mitigation |
|---|---|
| mdBook build breaks with dual config | Test thoroughly before translation begins |
| Cross-reference breakage during translation | Use stable section IDs; verify after each chapter |
| Terminology inconsistency | Maintain GLOSSARY.md; review per chapter |
| Viewer/diagrams break in RU build | Symlink shared resources; verify paths |
| GitHub Pages path issues | Use relative paths throughout; test with `mdbook serve` |
| Context limit for translation work | Process chapter by chapter; save state in TRANSLATION_PROGRESS.md |
