# Appendix D: Tooling Notes (sysml-rs)

The language chapters teach SysML v2 -- the OMG specification, KerML, the standard library, and the modeling patterns any conformant tool should support. Real systems work, however, runs on a *particular* tool, and the *particular* tool you use as you read this book is **sysml-rs**: an open-source SysML v2 toolchain (parser, analyzer, simulation runtime, language server, REST/MCP service, and editor extensions).

This appendix collects the runtime mechanisms, UI surfaces, wire shapes, and IDE specifics that the language chapters cross-reference. Nothing here is required to *write* a SysML v2 model. Everything here is something you might want to know once your model is large enough to need a tool to help you operate it.

> **Spec vs. tooling.** The contents of this appendix are sysml-rs-specific. Other SysML v2 tools may behave differently -- they may pick different solvers, render diagrams differently, surface different diagnostics, or choose different defaults. Where a topic has a spec-faithful counterpart elsewhere in the book, this appendix cross-references it.

## §Getting the tool

Every `sysml` command in this book assumes you have the binary. There is no
published package for it yet, so you build it from source, and the build has two
prerequisites that are genuinely required rather than optional.

The authoritative instructions are the Quick start in the
[sysml-rs README](https://github.com/RickyMillar/sysml-rs#quick-start) -- follow
that rather than this summary, which exists so you know what you are in for:

1. **Fetch the specification sources.** The OMG materials are not vendored, and
   `sysml-core`'s build script generates element kinds, property accessors and
   the validation dispatcher from the fetched grammar and vocabulary files. So
   `cargo build` fails outright without this step. It is a script in the repo,
   roughly 210 MB on a first run.
2. **Generate the parser.** The tree-sitter parser is generated rather than
   committed, because it is a single C file of about 80 MB. Generation takes
   tens of minutes, and is a one-time cost unless you change the grammar. The
   ABI version matters: the Rust crate this workspace builds against reads ABI
   14, and a parser generated at ABI 15 compiles and then crashes at parse time.
3. **Build**, with `cargo build --release`.

The binary lands in `target/release/sysml`. Put that directory on your `PATH`, or
call it by full path. A debug build works too and is much faster to produce, but
loading the standard library takes seconds rather than a moment, which you will
notice if you run many commands.

You will also want a Rust toolchain, Node.js for the tree-sitter CLI, a C
compiler, and several GB free for `target/`.

## §Running a model from the command line

The language chapters show you what a model *means*. This section shows you the
commands that act on one. Everything below was run against the book's own
`examples/coffee-machine/` model, and the output is what the tool actually
printed.

The `sysml` binary is the entry point, and `--quiet` suppresses progress
chatter so the result is the only thing on stdout.

**Check a file.** The one you will run most:

```bash
sysml check examples/coffee-machine/definitions.sysml
```

**Evaluate an expression** without a model at all, which is the quickest way to
settle a question about operator precedence or a library function:

```bash
sysml eval '2 + 3 * 4'
# 14
```

**Simulate a state machine.** Takes the state machine's name and the file.
`--auto` walks the transitions on its own and stops when it detects a cycle;
`--events` drives it with a specific sequence, and `--interactive` reads events
from stdin:

```bash
sysml simulate GrinderController examples/coffee-machine/orchestration.sysml --auto
```

```text
State Machine: GrinderController | Initial: idle

  Available: startGrind (-> grinding)
  auto-demo mode

  idle -[startGrind]-> grinding
  grinding -[doseReached]-> dosed
  dosed -[clearDose]-> idle
  Available: startGrind (-> grinding)
  (cycle detected, stopping)
```

> **A caution about reading these runs.** The reported initial state and the
> reported transition targets are not always right. `MachinePowerStates` in
> `examples/coffee-machine/states.sysml` declares `entry; then off;` and the tool
> reports `Initial: warmingUp`; in the same run it prints
> `warmingUp -[powerOff]-> warmingUp` while its own `Available` line for that
> event correctly says `-> off`. The model is fine -- the declared transition is
> `first warmingUp accept powerOff then off`. The defect is deterministic per
> file and survives a model that is identical apart from whitespace, so it is not
> something you can spot by reading your model. Cross-check a run against the
> transitions you wrote before you trust it. The run above was checked line by
> line against its model, and `BoilerController` in the same file
> (`entry; then cold;`, reported `Initial: cold`) reports correctly too.

Add `--trace` for a step-by-step execution trace, or `--json` to get the same
run as structured output.

**Run an action.** Same shape -- the action's name, then the file:

```bash
sysml run GrindBeans examples/coffee-machine/actions.sysml
# action: GrindBeans
# completed after 2 step(s)
```

**Run a verification case**, which is how the four-valued verdict of
[Chapter 10](ch10-requirements-and-verification.md) is produced:

```bash
sysml verify <CaseName> <file>
```

**Interrogate a model** without running it. `query` has four subcommands, and
`unverified` is the one worth wiring into review:

```bash
sysml query stats      examples/coffee-machine/definitions.sysml
sysml query find       <pattern> <file>
sysml query trace      <file>     # requirements to parts, via satisfy
sysml query unverified <file>     # requirements with no verification
```

```text
Elements: 155
Relationships: 0

Elements by kind:
  OwningMembership                    73
  FeatureTyping                       25
  AttributeUsage                      14
```

**Export.** Three targets are available. `plantuml` emits a text diagram and
`json` emits canonical model JSON. `viewmodel` exports a declared view's
renderer-agnostic `ViewModel` from a workspace; this is the diagram contract
used by the React-SVG viewer.

```bash
sysml export plantuml <file>
sysml export json     <file>
sysml export viewmodel --workspace <directory> --view <declared-view-name>
```

There are further subcommands for dependency and project work -- `init`, `add`,
`remove`, `lock`, `update`, `tree`, `why`, `fetch`, `cache`, `package` -- which
[Chapter 15](ch15-projects-and-workspaces.md) covers, and `analysis`,
`trade-study`, `solve`, `flow` and `trace` for the analysis surfaces. `sysml
help <command>` is authoritative for any of them.

> **Spec vs. tooling.** None of these command names are in the specification.
> The specification defines what a model means and what a conformant tool must
> be able to determine; it does not define a command-line interface. Another
> SysML v2 tool will do these same things under different names.

## §Solver auto-selection

When sysml-rs's runtime detects an ODE in your model -- a `calc def :> GetDerivative` paired with an `action def :> ContinuousStateSpaceDynamics` (see [Chapter 16 §16.B](ch16-running-your-model.md)) -- it chooses an integrator automatically. You do not author the choice.

The selection is heuristic. At session start, the runtime probes the system for stiffness -- the ratio of the fastest to the slowest local time scale -- and picks one of three integrators:

| Integrator | When picked                                                  |
|------------|--------------------------------------------------------------|
| RK4        | Smooth, non-stiff dynamics with a fixed step size suited to fast feedback (e.g. mechanical motion, simple thermal lag). |
| RK45       | Smooth dynamics with adaptive step control -- when accuracy varies across the trajectory and a fixed step would either over- or under-resolve. |
| BDF        | Stiff systems where explicit methods would force prohibitively small steps (e.g. fast electrical transients coupled to slow thermal response). |

The probe runs once at session start and the choice is held for the run; reset returns to the same probe. If you observe an unexpectedly large per-tick wallclock, the most likely cause is a stiff system being integrated by RK45 -- restarting the session triggers a fresh probe.

### Zero-crossing detection

When a state-machine transition's guard mentions a continuously-varying state variable -- `temp >= 100.0`, `position <= 0.0`, `current > i_max` -- the runtime watches that variable and fires the transition the instant the guard becomes true, with sub-tick precision. The detection is a root-finding step on the integrator's interpolant.

Authoring habits that make zero-crossing work cleanly:

- Express thresholds as direct comparisons on a state variable (`temp >= 100.0`), not as derived expressions.
- Avoid hysteresis loops where two transitions would both fire on the same crossing -- pick one canonical guard.
- For rapidly-oscillating signals near a threshold (chatter), add an explicit hysteresis margin (`temp >= 100.0` to enter, `temp <= 95.0` to leave).

## §Equations workbench

The equations workbench is the UI surface for the binding-override pattern in [Chapter 16 §16.C](ch16-running-your-model.md). It is a tab in the simulation app (and a programmatic counterpart on the REST/MCP API) that:

1. Lists every `calc def` and computed-attribute expression in the model.
2. Renders each one as KaTeX-typeset math (see §KaTeX rendering below).
3. Exposes the named inputs and current bindings as editable fields.
4. Re-evaluates the calc when a binding is overridden, *without* re-running the surrounding simulation.

The conceptual move -- equation, binding, override -- is spec-faithful and lives in Chapter 16. The workbench is the interactive front end. Under the hood, every override goes through the same `whatif` API path that programmatic trade-study and Monte Carlo runs use, so the workbench and a `whatif_sweep` script see the same answer for the same overrides.

## §KaTeX rendering

Constraints, calc bodies, and inline expressions render as KaTeX-typeset math in the simulation app's expression view. The math notation correspondence is the standard reading of the operators -- `>=` reads as `≥`, `*` reads as juxtaposition or a `·` dot, `/` reads as a fraction, `**` and `^` read as superscript, `and`/`or`/`not` read as `∧`/`∨`/`¬`, `abs(x)` reads as `|x|`, `sqrt(x)` reads as `√x`. The correspondence itself is part of the spec language story; the renderer is sysml-rs.

If you write expressions intending a particular math reading, prefer:

- `pow(x, 2)` over `x ** 2` for clarity in mixed-form review.
- `abs(x)` over conditional-absolute-value tricks -- KaTeX collapses the former cleanly.
- Named subexpressions (`calc def`) over deeply-nested inline expressions when the constraint will be presented to non-modelers.

## §Causal trace

Every value change in a running session is recorded with its cause: the action that fired, the transition that switched modes, the integrator step that produced a new value. The runtime exposes this as a `causation.trace` query.

Conceptual model in [Chapter 16 §16.D](ch16-running-your-model.md). The wire-shape detail:

- The trace is a directed graph of *cause → effect* edges, with each edge tagged by the model element that produced the change.
- The walker is breadth-first from a target value-change; depth is configurable.
- The session keeps a ring-buffered history of recent ticks so a backwards walk does not blow up memory.

Authoring habits that make a clean trace:

- Name your transitions, constraints, and actions with descriptive identifiers -- `Idle->Heating` and `BrewTempReq` produce far more readable traces than `t_3` and `c_17`.
- Keep calc-def bodies referentially transparent (no side effects) so the causal edge is unambiguous.
- Avoid unnamed inline expressions inside requirement constraints -- name the constraint so the trace can refer to it.

## §Breakpoints

Breakpoints stop a session at a specific event so the operator can inspect the state. Six event kinds are supported:

| Variant                   | Fires when                                              |
|---------------------------|---------------------------------------------------------|
| `state-entry`             | The session enters a named state                       |
| `transition-fire`         | A named transition fires                                |
| `action-invoke`           | An action is invoked (entry, do, or exit)              |
| `constraint-violation`    | A named asserted constraint flips to Fail              |
| `threshold-crossing`      | A named state variable crosses a configured threshold  |
| `conditional`             | A user-supplied Boolean expression becomes true        |

Breakpoints are session-level -- set from the UI or REST/MCP API, not authored inside the model. They do not affect a model's portability; another tool that reads the same model will not even see them. Resuming from a breakpoint continues the session from the same tick.

## §Live overlays

When you run a session against a diagram view, the runtime overlays live information on top of the static rendering:

- The currently-active state in a state-transition view is highlighted.
- Flow edges in an action-flow view animate ("marching ants") while their action is active.
- Value badges appear next to attributes that are state variables, updating each tick.
- Action tokens move along action sequences as they execute.
- Transition arrows pulse briefly when a transition fires.
- Zero-crossing markers appear at the crossing tick on a state-transition trace.
- Hovering over a node reveals its current value, with a sparkline for state variables.

The overlays are part of the simulation-app rendering pipeline; they do not modify the underlying SysML v2 model. A diagram with overlays disabled is the same diagram you would see from a static view.

## §Verify tools

The verification tools surface the conceptual story of [Chapter 10](ch10-requirements-and-verification.md) §"How verification verdicts work". The relevant invocations:

| Tool                            | What it does                                                  |
|---------------------------------|---------------------------------------------------------------|
| `sysml.verify`                  | Runs a verification case and returns a `VerifySummary`.       |
| `sysml.verify.timeline`         | Returns the per-tick verdict stream when the case runs against a simulation. |
| `sysml.unverified`              | Lists requirements with no verification case attached.        |
| `sysml.trace_matrix`            | Cross-references requirements, verification cases, and their `Verify` links. |
| `sysml.verify_with_simulation`  | The simulation-coupled verification path (Chapter 10 §"Verifying against a simulation"). |

The "Full Traceability Loop" in Chapter 10 maps to concrete tool calls:

| Question                                                  | Tool                                                |
|-----------------------------------------------------------|-----------------------------------------------------|
| "Is anything not satisfied?"                              | `sysml.unverified` + diagnostic RQ002              |
| "Are verification cases linked to their requirements?"    | `sysml.trace_matrix(VerificationCaseUsage, Verify, RequirementDefinition)` |
| "Are there orphan verification cases?"                    | Diagnostic RQ003                                    |
| "What evidence does this case produce?"                   | `sysml.verify` → inspect `evidence` on the verdict |

> **Compliance is not a separate workflow.** Older sysml-rs material may mention a Compliance tab. That has been folded into Verify; analysis-style verification, IEC compliance templates, and conformance reports are all reached through `sysml.verify` with the right method tag on the verification case.

## §Diagnostics

The IDE language server emits diagnostic codes by category. Severities are *error* (blocks parse / analysis), *warning* (likely-wrong but parseable), and *info* (an observation worth noting). The categories the language chapters cross-reference:

- **CN001–CN005 -- constraint diagnostics.** Live PASS/FAIL constraint code lens; the runtime emits one of CN001–CN005 if the asserted constraint is suspect (unevaluable expression, type mismatch, missing operand, scope ambiguity, contradictory composition). Cross-ref: Chapter 9.
- **RQ001–RQ003 -- requirement diagnostics.** Flag incomplete requirements (no `text`, no `subject`, no satisfaction or verification linkage). Cross-ref: Chapter 10.
- **VC001–VC010 -- verification-case diagnostics.** Flag verification cases without a `verify` clause, without a method tag, without a subject, and so on. Cross-ref: Chapter 10.
- **IM001–IM010 -- import diagnostics.** Unresolved imports, redundant wildcards, shadowed names. Cross-ref: Chapter 4.
- **PH001–PH006 -- physics diagnostics.** Unit mismatches, unclassifiable port roles, missing ISQ types. Cross-ref: Chapter 14, Appendix E.
- **E2xx -- structural / parse errors.** General syntactic issues (unexpected token, missing `;`, missing `}`).
- **FL0xx -- flow diagnostics.** Mis-typed flows, flow without connection, etc.

Quick-fixes are offered for the codes most likely to come up while drafting:

| Code   | Quick-fix                                                       |
|--------|-----------------------------------------------------------------|
| `E200` | Auto-import for an unresolved name                              |
| `S001` | Suggest closest spec keyword for a typo                          |
| `PH006`| Replace a `Real` attribute with the suggested ISQ type          |
| missing `;` | Insert the terminator                                       |
| missing `}` | Close the brace                                             |

Info-level codes (CN001 in some contexts, IM002, FL013) are not errors -- they are observations. Reviewers should not dismiss them, but they do not block analysis.

## §Hover

The IDE hover surface (over an identifier in `.sysml` source) shows:

- The element's signature (definition, kind, qualified name).
- Its supertypes (`:>` chain).
- Inherited members from those supertypes.
- Evaluated default values for attributes (where the default is an expression).
- The physics classification (when an attribute is ISQ-typed and the bond-graph synthesis assigned it a role).
- The element's `doc` paragraph, if present.

Hover content is a tooling surface -- it does not modify the model. The same information is reachable via `sysml.element` on the REST/MCP API.

## §Fixtures

The diagram fixtures embedded throughout the language chapters live in `src/viewer/fixtures/`. They are JSON snapshots of model rendering, generated against the current backend and shipped with the book. When the backend's rendering changes (operand projection, visual-style refresh, layout tweak), the fixtures need regeneration to match.

## §Visual style

This is the long-form home for the "tool conventions" callout referenced from [Chapter 3](ch03-definitions-and-usages.md) and [Chapter 13](ch13-metadata-and-views.md).

**Definition vs usage corners (spec).** The SysML v2 graphical-notation specification mandates a visual cue to distinguish definitions from usages: definitions render with **sharp** corners, usages render with **rounded** corners. Every conformant SysML v2 tool follows this convention. It is the visual half of the def/usage split that the language enforces in syntax.

**Card aesthetic (sysml-rs).** sysml-rs's diagram renderer uses a card metaphor: each element is presented as a card with a header band and a body section. The header carries the element's name and its discriminating glyph (definition keyword, supertype, multiplicity); the body lists the element's owned members (attributes, ports, parameters, transitions, constraints).

**OKLCH header palette (sysml-rs).** Header colours are drawn from an OKLCH palette tuned for perceptual uniformity across light and dark backgrounds. Each element kind has a stable hue -- parts in one band, requirements in another, verification cases in a third -- so a viewer scanning a dense diagram can quickly identify what kind of element each card represents without reading the text.

**Dark-mode parity (sysml-rs).** The same diagram renders in light and dark modes with the same information density and contrast ratio. Hue assignments are preserved across modes; lightness is adjusted.

**The eight ViewDefinition shapes (spec).** Every view definition in your model derives from one of the eight standard view definitions -- `GeneralView`, `InterconnectionView`, `ActionFlowView`, `StateTransitionView`, `SequenceView`, `GeometryView`, `GridView`, `BrowserView` -- and the renderer picks a layout engine based on that supertype. (Requirement and use-case views are `GeneralView` specializations with a `filter`; the standard library defines no dedicated view definition for them.) See [Chapter 13 §"What kind of diagram does a view become?"](ch13-metadata-and-views.md) for the full table.

## §Workspace loading

`sysml.toml` is the project manifest sysml-rs uses to define a workspace: which files belong to the project, which library versions are pinned, which dependencies are imported. It has full LSP support -- diagnostics, completion, hover, doc links, inlay hints -- when edited inside an IDE that uses the sysml-rs language server.

The workspace loading API:

- `sysml.load_workspace(uri)` -- loads every file in the workspace into the analyzer.
- `sysml.workspace.info` -- returns the loaded URIs, library versions, and dependency graph.
- `sysml.workspace.verify` -- runs verify across every verification case in the workspace.

Cross-file resolution caches resolved library imports for warm reloads (under 500 ms for typical workspaces) and uses three-tier scheduling -- eager for the active file, lazy for in-workspace dependencies, on-demand for stdlib lookups.

## What's not in this appendix

The neighbouring appendices carry the topics this one does not:

- **Appendix C (The Systems Modeling API)** -- the full REST surface, WebSocket streams, sessions, breakpoints, and analysis-tool catalogue.
- **Appendix E (Physics-aware Simulation Reference)** -- the bond-graph and DAE story, the SSR pipeline, occurrence/spatial/performance models.
- **Appendix F (Diagnostic Codes)** -- the per-code reference table; the §Diagnostics section above is a category-level summary.
