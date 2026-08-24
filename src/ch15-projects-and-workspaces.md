# Projects and Workspaces

## Beyond Loose Files

In [Chapter 4](ch04-packages-and-imports.md), you organized model elements into packages and split them across files. In [Chapter 14](ch14-libraries.md), you learned how standard libraries give your model reusable vocabulary. But so far, everything has been a flat directory of `.sysml` files. There is nothing that says "this directory is a project," what version it is, or what it depends on.

That works fine for a single engineer experimenting. It breaks down when you need to:

- Share your model with a team and pin it to a version
- Declare which standard libraries your model depends on
- Combine several related models into one workspace
- Reproduce the exact same dependency versions on every machine
- Distribute your model as a publishable archive

SysML v2 project infrastructure solves all of these. This chapter walks you through it by wrapping the coffee machine model in a proper project.

## Tooling Scope (Read This First)

This chapter is intentionally about **`sysml-rs` tooling**, not pure language syntax.

- The language itself is still SysML v2 (`package`, `part def`, `import`, and so on).
- Project authoring in this toolchain is done with `sysml.toml` and `sysml.lock`.
- OMG interchange artifacts (`.project.json`, `.meta.json`, `.kpar`) still exist, but they are generated/consumed by tooling rather than hand-edited in day-to-day modeling.

If you remember older docs that centered on direct `.project.json`/`.meta.json` editing, treat that as a packaging/interchange layer. The CLI workflow in this chapter is the recommended authoring path.

## Creating Your First Project

Navigate to your coffee machine directory and run:

```bash
sysml init
```

This creates a `sysml.toml` manifest and a starter source file:

```text
coffee-machine/
    sysml.toml
    src/
        main.sysml
    types.sysml
    parts.sysml
```

The output confirms what was created:

```text
Created SysML project 'coffee-machine' in coffee-machine/
  coffee-machine/sysml.toml
  coffee-machine/src/main.sysml
```

Alternatively, if you want to create a new project in a fresh directory rather than initializing the current one, pass `--name`:

```bash
sysml init --name coffee-machine
```

This creates the `coffee-machine/` directory alongside the manifest and starter file.

Run `sysml info` to see a summary:

```text
Project: coffee-machine
Version: 0.1.0
SysML Edition: 2025
IRI: urn:sysml:coffee-machine
Manifest: coffee-machine/sysml.toml
```

That is a valid project. One command, and your loose directory of `.sysml` files now has identity.

## CLI Workflow (TOML + Lock)

The normal workflow is:

1. `sysml init` to create `sysml.toml`
2. `sysml add ...` / `sysml remove ...` to edit dependencies
3. `sysml lock` to resolve and pin versions in `sysml.lock`
4. `sysml info` to inspect project metadata
5. `sysml package` to produce a `.kpar` archive for interchange

In other words: author in TOML, lock for reproducibility, package for interchange.

## The Project Manifest

Open `sysml.toml`. It looks like this:

```toml
[project]
name = "coffee-machine"
version = "0.1.0"
```

The format is [TOML](https://toml.io/) -- the same format Rust's Cargo uses. Each field in `[project]` serves a specific purpose:

- **name** identifies the project. Other projects use this name when they depend on yours.
- **version** follows [Semantic Versioning](https://semver.org/). Bump the major number for breaking changes, minor for new features, patch for fixes.

You can add optional fields to fill out the project identity:

```toml
[project]
name = "coffee-machine"
version = "0.1.0"
description = "Smart coffee machine system model"
license = "MIT"
sysml-edition = "2025"
authors = ["Alice <alice@example.com>"]
```

- **description** is a one-line summary for humans.
- **license** is an SPDX identifier such as `"MIT"` or `"Apache-2.0"`.
- **sysml-edition** is the year of the SysML specification your model targets. Defaults to `"2025"`.
- **authors** is a list of author strings.

The `sysml-edition` field determines which version of the standard library is loaded. If you omit it, the tool defaults to the 2025 edition.

## Project IRIs

Every project has an IRI (Internationalized Resource Identifier) that uniquely identifies it when it is referenced as a dependency. By default, the tool auto-generates one from the project name:

```text
urn:sysml:coffee-machine
```

You can see this in `sysml info`:

```text
IRI: urn:sysml:coffee-machine
```

If you plan to publish your project or need a more specific identifier, add a `[package]` section with an explicit IRI:

```toml
[package]
iri = "urn:acme:coffee-machine"
```

After adding this, `sysml info` shows the explicit IRI:

```text
IRI: urn:acme:coffee-machine
```

For internal projects and workspace dependencies, the auto-generated IRI is fine. Custom IRIs matter when you distribute to a registry or want a stable identifier independent of project name.

## Standard Library Tiers

Every SysML v2 project automatically loads a core set of standard libraries. These are split into tiers:

**Tier 0+1 (always loaded):** These libraries are available in every project with no configuration required.

| Library | What it provides |
|---------|-----------------|
| KerML Semantic Library | Base classifier and feature semantics |
| KerML Data Type Library | `ScalarValues`, `String`, `Integer`, `Real`, `Boolean` |
| KerML Function Library | Arithmetic and comparison operators |
| SysML Systems Library | `Parts`, `Actions`, `States`, `Connections`, `Requirements`, `ISQ`, `SI` |

This is why `import ScalarValues::*` has always worked in previous chapters -- `ScalarValues` is part of the Systems Library that loads automatically.

**Tier 2 (opt-in):** These domain libraries are not loaded by default. They are larger and specialized, so you enable only what your project needs.

| Library key | What it provides |
|-------------|-----------------|
| `quantities-and-units` | Extended quantities and units beyond ISQ/SI |
| `analysis` | Trade study, objective, and measure definitions |
| `geometry` | Spatial shapes, coordinates, and transforms |
| `metadata` | Annotation and metadata framework |
| `cause-and-effect` | Cause-and-effect and FMEA patterns |
| `requirement-derivation` | Requirement decomposition and tracing |

To enable a Tier 2 library, add a `[stdlib]` section to your `sysml.toml`:

```toml
[stdlib]
quantities-and-units = true
analysis = true
```

After adding this, `sysml info` shows the enabled domain libraries:

```text
Project: coffee-machine
Version: 0.1.0
SysML Edition: 2025
IRI: urn:sysml:coffee-machine
Manifest: coffee-machine/sysml.toml
Domain Libraries:
  - quantities-and-units
  - analysis
```

When you build a `.kpar` with `sysml package`, enabled standard libraries are emitted as usage entries in the generated `.project.json` inside the archive. You still author the selection in `[stdlib]` in `sysml.toml`.

## Adding Project Dependencies

The coffee machine depends on external model libraries the same way a software project depends on code libraries. Add dependencies in the `[dependencies]` section of `sysml.toml`.

There are four dependency forms in the manifest format:

### Path Dependencies

A path dependency points to another project on your local filesystem. This is the most common form during development, especially in a workspace:

```toml
[dependencies]
beverage-types = { path = "../beverage-types" }
```

### Git Dependencies

A git dependency fetches a project from a remote repository. You can pin to a tag, branch, or specific commit:

```toml
[dependencies]
# Pin to a release tag (recommended for stability)
thermal-model = { git = "https://github.com/acme/thermal-model", tag = "v1.0.0" }

# Track a branch (useful during development)
sensor-defs = { git = "https://github.com/acme/sensor-defs", branch = "main" }

# Pin to a specific commit (maximum reproducibility)
legacy-parts = { git = "https://github.com/acme/legacy", rev = "abc123def456" }
```

### KPAR Archive Dependencies

A kpar dependency fetches a pre-built `.kpar` archive directly from a URL:

```toml
[dependencies]
certified-parts = { kpar = "https://example.com/certified-parts-v2.kpar" }
```

### Registry Dependencies

A registry dependency uses a version constraint against a package registry (when a registry is configured):

```toml
[dependencies]
common-patterns = "1.0"
```

### Adding Dependencies from the Command Line

Instead of editing `sysml.toml` directly, you can use `sysml add`:

```bash
# Path dependency
sysml add beverage-types --path ../beverage-types

# Git dependency with tag
sysml add thermal-model --git https://github.com/acme/thermal-model --tag v1.0.0

# Git dependency on a branch
sysml add sensor-defs --git https://github.com/acme/sensor-defs --branch main

# KPAR archive
sysml add certified-parts --kpar https://example.com/certified-parts-v2.kpar
```

`sysml add` currently supports `--path`, `--git`, and `--kpar`. Registry dependencies are still valid in TOML, but you add them by editing `sysml.toml` directly.

Each `sysml add` command updates `sysml.toml` and then attempts to refresh `sysml.lock`. To remove a dependency:

```bash
sysml remove beverage-types
```

## Lock Files

When you add a dependency or run `sysml lock`, the tool generates a `sysml.lock` file that pins resolved versions:

```toml
lock_version = 1

[[package]]
name = "beverage-types"
version = "0.1.0"
source = "path:../beverage-types"
```

Each `[[package]]` entry records a resolved dependency. The `source` field uses a prefix to say where the dependency comes from:

- `path:` -- a local path, resolved relative to the manifest directory
- `git:` -- a remote repository with a resolved commit hash
- `kpar:` -- a direct KPAR archive URL
- `registry:` -- a registry with the resolved version
- `stdlib` -- a standard library entry (reserved in lock format)

Current implementation note: lock resolution is complete for path dependencies. Git/KPAR/registry resolution is still in-progress in the resolver, so those entries may stay out of `sysml.lock` until that support lands.

The lock file ensures that everyone on the team resolves to the same versions. Commit `sysml.lock` to version control alongside your `sysml.toml`.

To update the lock file after manually editing `sysml.toml`, run:

```bash
sysml lock
```

Use `--force` to re-resolve even if the lock file appears up to date:

```bash
sysml lock --force
```

The output shows what was resolved:

```text
Resolved 1 packages, wrote coffee-machine/sysml.lock
  beverage-types 0.1.0 (path:../beverage-types)
```

## Multi-Project Workspaces

As your model grows, you may want to extract reusable parts into a separate library project. For the coffee machine, the beverage types (`Water`, `CoffeeBeans`, `BrewedCoffee`, `GrindSetting`) are general enough to share with other models -- a tea machine, a juice dispenser, or a full beverage production line.

Create a workspace that holds two projects: a shared `beverage-types` library and the `coffee-machine` that uses it.

```text
beverage-workspace/
    sysml.toml          <-- workspace manifest
    beverage-types/
        sysml.toml
        src/
            types.sysml
    coffee-machine/
        sysml.toml
        src/
            parts.sysml
```

The workspace `sysml.toml` at the root lists the member projects:

```toml
[project]
name = "beverage-workspace"
version = "0.1.0"

[workspace]
members = ["beverage-types", "coffee-machine"]

[workspace.project]
sysml-edition = "2025"
license = "MIT"
```

The `[workspace]` section lists directories relative to the workspace root. The `[workspace.project]` section provides shared defaults that member manifests can inherit, such as the edition and license. Members may still override these in their own `sysml.toml`.

The `beverage-types` project has its own `sysml.toml`:

```toml
[project]
name = "beverage-types"
version = "0.1.0"
description = "Shared beverage vocabulary for system models"
```

And its source file defines the shared vocabulary:

```sysml
package BeverageTypes {
    import ScalarValues::*;

    item def Water;
    item def CoffeeBeans;
    item def BrewedCoffee;

    enum def GrindSetting {
        fine;
        medium;
        coarse;
    }
}
```

The `coffee-machine` project's `sysml.toml` declares a path dependency on `beverage-types`:

```toml
[project]
name = "coffee-machine"
version = "0.1.0"
description = "Smart coffee machine system model"

[dependencies]
beverage-types = { path = "../beverage-types" }
```

And its model imports from the shared types:

```sysml
package CoffeeParts {
    import ScalarValues::*;
    import BeverageTypes::*;

    part def Grinder {
        attribute grindSize : GrindSetting;
    }

    part def Brewer {
        attribute waterTemp : Real;
        attribute brewPressure : Real;
    }

    part def WaterTank {
        attribute currentLevel : Real;
        attribute maxCapacity : Real;
    }

    part def CoffeeMachine {
        part grinder : Grinder;
        part brewer : Brewer;
        part waterTank : WaterTank;
        attribute serialNumber : String;
    }
}
```

This is the same model from [Chapter 4](ch04-packages-and-imports.md), but now `BeverageTypes` lives in its own project, and `CoffeeParts` imports from it across a project boundary.

## How Tools Find Your Project

When you run `sysml check` or `sysml info` from any subdirectory, the tool walks up the directory tree looking for `sysml.toml`. A manifest with a `[workspace]` section takes priority -- if found, the tool treats the containing directory as the workspace root and loads all listed member projects. If no workspace manifest is found, it loads the nearest standalone `sysml.toml`.

This means you can run commands from anywhere inside the workspace:

```bash
cd beverage-workspace/coffee-machine
sysml check src/parts.sysml    # finds workspace sysml.toml in parent
```

The tool resolves the full dependency graph from the workspace root, so cross-project imports work regardless of which subdirectory you are in.

You can also specify a manifest path explicitly:

```bash
sysml info --manifest-path /path/to/sysml.toml
```

## Inspecting Project Information

`sysml info` gives a human-readable summary. For scripting or tool integration, add `--json`:

```bash
sysml info --json
```

```json
{
  "name": "coffee-machine",
  "version": "0.1.0",
  "description": "Smart coffee machine system model",
  "license": "MIT",
  "sysml_edition": "2025",
  "iri": "urn:sysml:coffee-machine",
  "manifest_path": "coffee-machine/sysml.toml",
  "authors": ["Alice <alice@example.com>"],
  "stdlib": ["quantities-and-units"],
  "dependencies": ["beverage-types"],
  "is_workspace": false
}
```

## Packaging for Distribution

Once your project is ready to share, build a `.kpar` archive:

```bash
sysml package
```

The tool reads `sysml.toml`, gathers your source files from `src/` (or the project root if no `src/` directory exists), converts the TOML manifest to the standard JSON format internally, and produces a self-contained archive:

```text
Packaged coffee-machine (3 files, 14.2 KB)
  coffee-machine/target/package/coffee-machine-0.1.0.kpar
```

By default the archive is written to `target/package/<name>-<version>.kpar`. To write it elsewhere:

```bash
sysml package --output /tmp/dist/
```

The `.kpar` format is the interchange format for SysML v2 models. It bundles your source files with metadata derived from `sysml.toml`. Other projects can then depend on it via a `kpar` dependency entry. The TOML-to-JSON conversion that the spec requires happens under the hood -- you always author in `sysml.toml` and the tool handles the rest.

## A Full Manifest Example

Here is a complete `sysml.toml` showing all available sections:

```toml
[project]
name = "coffee-machine"
version = "0.1.0"
description = "Smart coffee machine system model"
license = "MIT"
sysml-edition = "2025"
authors = ["Alice <alice@example.com>"]

# Custom IRI for registry publication (optional -- auto-generated if omitted)
[package]
iri = "urn:acme:coffee-machine"

# Tier 2 domain libraries to load (Tier 0+1 always loaded automatically)
[stdlib]
quantities-and-units = true

# Project dependencies
[dependencies]
beverage-types = { path = "../beverage-types" }
thermal-model = { git = "https://github.com/acme/thermal-model", tag = "v1.0.0" }
sensor-defs = { kpar = "https://example.com/sensors-v2.kpar" }
```

## Common Mistakes

**Mixing the new and legacy command groups.** The recommended workflow is top-level commands (`sysml init`, `sysml info`, `sysml add`, `sysml remove`, `sysml lock`, `sysml package`) with `sysml.toml` + `sysml.lock`. A legacy `sysml project ...` command group still exists for older `.project.json`/`.meta.json` flows.

**Looking for `.project.json` or `.meta.json` in your source tree.** Day-to-day authoring uses `sysml.toml` and `sysml.lock`. The JSON project/meta files are interchange artifacts (not files you normally maintain by hand in the working project directory).

**Using `urn:kpar:` IRIs for standard library dependencies.** The `urn:kpar:` scheme from earlier documentation is no longer used. Standard library loading is controlled by the `[stdlib]` section in `sysml.toml`. You do not add standard libraries to `[dependencies]` -- they are not project dependencies, they are part of the toolchain.

**Forgetting to commit `sysml.lock`.** The lock file pins exact resolved versions for reproducibility. If you commit `sysml.toml` but not `sysml.lock`, different team members may resolve to different versions of the same dependency. Always commit both.

**Forgetting to run `sysml lock` after editing `sysml.toml` by hand.** When you use `sysml add` or `sysml remove`, the lock file updates automatically. When you edit `sysml.toml` directly, it does not. Run `sysml lock` to re-resolve after manual edits.

**Using a file path in `[package].iri`.** The `iri` field takes an IRI like `urn:acme:coffee-machine`, not a file path. File paths are fragile -- they break when directory structure changes. IRIs are stable identifiers. If you do not need a custom IRI, omit the `[package]` section entirely and let the tool auto-generate `urn:sysml:<name>`.

## What You Have Built

The model is now a project rather than a pile of files. It has a manifest that
names it and pins its library tier, a stable IRI, declared dependencies with a
lock file beside them so a colleague resolves exactly what you resolved, and --
if it grew that far -- a workspace holding several projects that reference each
other by name instead of by relative path.

None of this is language. Every construct in the previous chapters is SysML v2;
`sysml.toml`, `sysml.lock` and the workspace layout are how *this* toolchain
finds and resolves models. Another SysML v2 tool will answer the same questions
differently. The concepts travel; the file names do not.

[Chapter 16](ch16-running-your-model.md) is the last one, and it asks what it
means for a model like this to *run* -- what a session is, how a state machine
advances, and where a continuous ODE fits alongside discrete behaviour.
