# Appendix C. The Systems Modeling API

The SysML v2 OMG specification defines a standard REST API for programmatic access to model data. sysml-rs implements that API's read-side as a subset, then extends it with a sysml-rs-native REST surface, a pair of WebSocket streams, and an MCP transport that share a single in-process service. This appendix is the reference for that combined surface.

This appendix is **`[TOOLING]`** end-to-end. Other SysML v2 implementations may expose a different shape; the spec only nails down the OMG REST subset.

This appendix is a reference companion to the modelling chapters. You do not need any of it to write a SysML v2 model. Come here when you are ready to connect a model to your broader engineering toolchain.

---

## Section 1 -- OMG-compatible endpoints

The SysML v2 spec organises model data around four concepts:

| Concept     | Description                                                          |
|-------------|----------------------------------------------------------------------|
| **Project** | A top-level container. Every model lives inside a project.          |
| **Branch**  | A named line of development within a project (similar to git).      |
| **Commit**  | An immutable snapshot of the model at a point in time.              |
| **Element** | Any SysML element: parts, requirements, actions, connections, …    |

All commit-scoped queries pin a project and a commit so reports are reproducible. sysml-rs's REST surface implements the project/commit/element subset of OMG and exposes:

```text
GET  /projects                                             # List projects
GET  /projects/{projectId}/commits                         # List commits
GET  /projects/{projectId}/commits/{commitId}/model        # Get a stored model
POST /projects/{projectId}/commits/{commitId}/model        # Store a model (auth-gated)
```

**Compatibility notes.** The OMG spec further defines branch operations and a richer query language (`PrimitiveConstraint`, `CompoundConstraint`). sysml-rs does not implement the full OMG query DSL today; the practical equivalent is the sysml-rs-native `/models/:uri/find` endpoint described in Section 2 plus the `POST /api/command` dispatcher. If your tooling needs strict OMG-conformance for branches or compound query objects, treat sysml-rs as a partial implementation and round-trip through a conformant store for those operations.

The full OMG references live in the spec distribution:

- `references/sysmlv2/OpenAPI.json` -- endpoints, request/response schemas, error codes (OMG subset only).
- `references/sysmlv2/SysmlAPISchema.json` -- element-payload JSON Schema.
- `references/sysmlv2/SysML-v2-API-Cookbook/` -- Jupyter notebooks of common query patterns.

---

## Section 2 -- sysml-rs REST endpoints

Beyond the OMG subset, sysml-rs exposes a URI-scoped API rooted at the model URI you loaded with `POST /sources` or `POST /files`. Endpoints split into reads (no auth) and writes (auth-gated when `SYSML_API_TOKEN` is set).

### Loading and discovery

| Method | Path                                            | Purpose                                                |
|--------|-------------------------------------------------|--------------------------------------------------------|
| GET    | `/health`                                       | Liveness probe.                                        |
| GET    | `/models`                                       | List models loaded in this service.                    |
| POST   | `/sources`                                      | Load a model from a source string.                     |
| POST   | `/files`                                        | Load a model from a local file path.                   |
| GET    | `/workspace/files`                              | List files in the current workspace.                   |

### Queries against a loaded model

| Method | Path                                                          | Purpose                                                |
|--------|---------------------------------------------------------------|--------------------------------------------------------|
| GET    | `/models/:uri/find?pattern=&kind=`                            | Find elements by name pattern, optional kind filter.   |
| GET    | `/models/:uri/stats`                                          | Element counts, kinds, totals.                         |
| GET    | `/models/:uri/tree`                                           | Containment-tree projection.                           |
| GET    | `/models/:uri/unverified`                                     | Requirements lacking verification.                     |
| GET    | `/models/:uri/elements/:id`                                   | A single element's payload.                            |
| GET    | `/models/:uri/elements/:id/children`                          | Direct children.                                       |
| GET    | `/models/:uri/elements/:id/ancestors`                         | Owner chain.                                           |
| GET    | `/models/:uri/elements/:id/descendants`                       | Transitive children.                                   |
| GET    | `/models/:uri/trace?source_kind=&target_kind=&relation_kind=` | Traceability matrix between kinds.                     |
| GET    | `/models/:uri/diagnostics`                                    | Diagnostics for the loaded model.                      |
| GET    | `/models/:uri/export/json`                                    | Canonical JSON export of the model.                    |
| POST   | `/models/:uri/check`                                          | Re-evaluate constraints; returns verdict frames.       |
| POST   | `/eval`                                                       | Evaluate a SysML expression in the loaded scope.       |

The replacement for the OMG `PrimitiveConstraint` query is the find endpoint:

```text
GET /models/coffee.sysml/find?pattern=Brewer&kind=PartDefinition
```

For ad-hoc dispatch, every command in the registry is reachable via `POST /api/command`:

```json
{
  "command": "sysml.find",
  "params": {
    "uri": "coffee.sysml",
    "pattern": "Brewer",
    "kind": "PartDefinition"
  }
}
```

The same command is also reachable as a named route at `POST /api/commands/sysml.find`. `GET /commands` returns the full runtime catalog with parameter metadata; this is sysml-rs's machine-readable schema introspection, in lieu of an OpenAPI document for the native surface.

### Diagrams and views

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/models/:uri/views` | List declared view definitions and usages in the model. |
| GET | `/models/:uri/views/:view_id/render` | Render a declared view as a renderer-neutral **ViewModel**. |
| POST | `/views/scratch` | Produce a `view scratch` source snippet for an `expose` selection (a mutation route). |

#### View data over the wire

The forward diagram contract is the renderer-agnostic **`ViewModel`**: a scene plus design tokens, text-map, interaction descriptors, frame metadata, and (where applicable) a non-graph model. Call it through the native command surface, either with `POST /api/command` or its catalogued named alias `POST /api/commands/sysml.diagram.viewmodel`:

```json
{
  "command": "sysml.diagram.viewmodel",
  "params": {
    "uri": "coffee.sysml",
    "view_usage_id": "<declared-view-element-id>",
    "expanded_ids": []
  }
}
```

`GET /commands` is the machine-readable catalog for the command surface; use it rather than copying a fixed command list into a client. The React-SVG application consumes `ViewModel`.

`GET /models/:uri/views/:view_id/render` returns the same `ViewModel` contract as the named command. No native `GET /models/:uri/diagram` route is registered.

To create a scratch-view snippet, post the selected names to the root-scoped route:

```json
POST /views/scratch
{ "expose": ["Coffee::Brewer"] }
```

Like other native writes, this route requires `Authorization: Bearer <token>` when `SYSML_API_TOKEN` is configured.

### Sessions API

A *simulation session* is a stateful runtime over a loaded model. Sessions are created, stepped, queried, and closed:

| Method | Path                                            | Purpose                                                |
|--------|-------------------------------------------------|--------------------------------------------------------|
| POST   | `/sessions/simulate/start`                      | Start a simulate session over an ODE-bearing model.    |
| POST   | `/sessions/:key/step`                           | Step a simulate session by N ticks.                    |
| DELETE | `/sessions/:key`                                | Stop a simulate session.                               |
| POST   | `/sessions/action/start`                        | Start an action-execution session.                     |
| POST   | `/sessions/action/:key/step`                    | Step an action session.                                |
| DELETE | `/sessions/orchestrator/:key`                   | Stop an orchestrator session.                          |

Continuous-time and orchestrator sessions have no dedicated start/step routes. Continuous sessions start through the command dispatcher (`sysml.simulate.continuous.auto`), orchestrator sessions start via `sysml.orchestrate.workspace.start`, and both step through the same `POST /sessions/:key/step` route as simulate sessions.

Sessions return a `RuntimeSession` payload carrying the session key, current tick, the snapshot of state at this tick, and the most recent verdict frames. Idle sessions time out after **3,600 s** (ADR-005). The runtime keeps a tiered history per session: the last ~1 000 ticks at full fidelity plus ~10 000 decimated, so a long-running session does not unbound the memory but recent detail is always available.

**Forking and archives** expose the same shape via the dispatcher:

- `sysml.sessions.fork` -- clone a session at the current tick into an independent session key.
- `sysml.sessions.fork_with_overrides` -- fork with per-binding overrides; the equations workbench uses this for parameter sweeps.
- `sysml.sessions.diff` / `sysml.sessions.diff_timeline` -- compare two sessions by ending state or by tick-aligned trajectory.
- `sysml.sessions.archive_*` -- list, read, and mark archived snapshots; a *golden* marker is a curated reference run a new session can be diffed against.

### Breakpoints

A breakpoint pauses a session when a model event matches its predicate. The wire shape is a six-variant tagged union:

- `state-entry` -- fires when a named state machine enters a named state.
- `transition-fire` -- fires when a named transition fires.
- `action-invoke` -- fires when a named action begins execution.
- `constraint-violation` -- fires when a constraint emits a non-Pass verdict.
- `threshold-crossing` -- fires when a state variable crosses a numeric threshold (sub-tick precision via the zero-crossing detector; see Appendix E.6).
- `conditional` -- fires when a Boolean expression over the snapshot evaluates true.

Tools: `sysml.breakpoint.set`, `sysml.breakpoint.clear`, `sysml.breakpoint.list`. Hits surface as `Breakpoint` frames over the session-events WebSocket (Section 3).

### Analysis API

The analysis tools all dispatch through `/api/command` and the MCP equivalent. They read a loaded model and (for some) a session; none mutate the model.

| Tool                              | One-line                                                                  |
|-----------------------------------|---------------------------------------------------------------------------|
| `sysml.verify`                    | Verification cases over the loaded model; rolls up to a `VerifySummary`. |
| `sysml.verify_timeline`           | Tick-aligned verdict timeline for a session.                              |
| `sysml.verify_with_simulation`    | Run verification against a fresh simulation session.                      |
| `sysml.solve`                     | Parametric solver over a constraint network.                              |
| `sysml.whatif` / `whatif_sweep`   | One-shot or swept binding-override re-evaluation.                         |
| `sysml.trade_study`               | Multi-objective trade-study evaluation.                                   |
| `sysml.trade_study_ode_sweep`     | Trade study with a swept ODE parameter.                                   |
| `sysml.montecarlo`                | Monte Carlo over distributions of bindings.                               |
| `sysml.sensitivity_analyze`       | Local sensitivity around a binding point.                                 |
| `sysml.causation_trace`           | Walk causal links backward from a value change.                           |
| `sysml.batch_*`                   | Slice / status / results for multi-job batches.                           |
| `sysml.aggregate`                 | Aggregate verdict / value rollups across a model.                         |
| `sysml.workspace.verify`          | Verify every model in the workspace.                                      |

Semantics for the verify-shaped tools are in Chapter 10; semantics for sweep / Monte Carlo / sensitivity tools sit on top of the equations-workbench substrate from Chapter 16 §16.C.

### Workspace loading

A *workspace* is a collection of related model files governed by `sysml.toml`. The workspace tools let you load and operate over the whole collection:

| Tool                                  | One-line                                                            |
|---------------------------------------|---------------------------------------------------------------------|
| `sysml.load_workspace`                | Discover and load every model in a workspace root.                  |
| `sysml.workspace.info`                | List loaded URIs, manifest entries, and per-file diagnostics totals.|
| `sysml.workspace.verify`              | Run verification across every model in the workspace.               |
| `sysml.orchestrate.workspace.start`   | Start an orchestrator session bridging multiple subsystems.         |

See Chapter 15 for the `sysml.toml` shape and workspace concept.

### `sysml.expression.ast`

`POST /api/commands/sysml.expression.ast` returns the parsed AST of every expression in an element, paired with its parameter list and source span. The JSON shape:

```json
{
  "element_id": "...",
  "element_kind": "ConstraintUsage",
  "element_name": "...",
  "source": "...",
  "ast": { "...": "..." },
  "parameters": [ { "name": "temp", "type": "Real" }, ... ]
}
```

The equations workbench (Chapter 16 §16.C and Appendix D §Equations workbench) consumes this directly to build its KaTeX-rendered equation list. The wire shape is a sysml-rs extension; the underlying AST nodes correspond to spec-defined expression operators.

### Snapshot projections

Session snapshots come in three projections plus a delta form:

- **`NormalizedSnapshot`** -- the full normalised view: every value, verdict, and event at a tick.
- **`SubsystemView`** -- projection scoped to a single subsystem (one state machine, one ODE, one action).
- **`ConstraintView`** -- projection scoped to a constraint, carrying its current verdict plus the **`operands`** field -- an array of named operand values used in the most recent evaluation, suitable for an editor lens or a "why did this fire?" inspector.
- **`DeltaFrame`** -- what changed between two ticks, used by the WebSocket streamer to send sparse updates.

---

## Section 3 -- WebSocket streams

Two upgrade endpoints expose long-lived streams:

| Path                                | Purpose                                                                   |
|-------------------------------------|---------------------------------------------------------------------------|
| `/lsp`                              | LSP transport over WebSocket (browser-hosted Monaco bridge).              |
| `/api/sessions/:id/events`          | Per-session live event stream (snapshots, verdicts, breakpoint hits).     |

### `/api/sessions/:id/events`

Negotiated via `Sec-WebSocket-Protocol` between two subprotocols, in server preference order:

- `sysml-session-v1-cbor` -- CBOR-encoded binary frames (preferred for high-rate sessions).
- `sysml-session-v1-json` -- JSON text frames (default and human-readable).

Both subprotocols carry the same `SessionFrame` enum:

- **`Hello`** -- sent immediately on connect; carries session key, current tick, and active subprotocol.
- **`Tick`** -- sent per new orchestrator tick; carries a `DeltaFrame` against the prior tick.
- **`Verdict`** -- sent on a constraint or requirement verdict change; carries the new verdict plus its operand snapshot.
- **`Completed`** -- sent when the session finishes naturally.
- **`Error`** -- sent on runtime failures with a structured `error_code` (see `sysml-runtime/session_events::error_codes`).

The query string supports `?since=<tick>` for resume cursors. Slow subscribers may receive a `Lagged` notice and should resync via `sysml.sessions.info`.

---

## Section 4 -- Authentication & operational notes

### Network exposure

`sysml-api` binds **`127.0.0.1:8080`** by default -- reachable from this machine only. Exposing the server beyond loopback is a deliberate act: pass the address you want as a positional argument (`sysml-api 0.0.0.0:8080`). The server does not refuse a non-loopback bind, but it warns on startup that the server is reachable beyond this machine, and warns again if `SYSML_API_TOKEN` is unset, because writes are then unauthenticated.

### Authentication

- **Reads are open** in all configurations. Rate-limit at the perimeter.
- **Writes** -- the mutation routes plus `/api/command` and the named `/api/commands/*` routes -- are gated by the `SYSML_API_TOKEN` env var. If unset, mutations are open; that is the development default, contained by the loopback bind. If set, every mutating request must carry `Authorization: Bearer <token>`. An empty `SYSML_API_TOKEN` is treated as unset rather than as an empty required token, because silently accepting the empty string would grant everyone access. There is no built-in user model; the bearer token is opaque shared-secret material -- rotate it like any other secret. The token is fixed when the router is built, not re-read per request, so rotating it means restarting the server.

> **Security note.** The defaults -- loopback bind, localhost-only CORS, no token -- let a fresh checkout work with zero configuration while staying unreachable from other machines. What they do *not* give you is authenticated writes: anything that can reach the port can mutate model state until `SYSML_API_TOKEN` is set. Set the token before opting in to any wider exposure (a non-loopback bind or permissive CORS); the server warns loudly about both, but it will not stop you.

### CORS, body limits

- **CORS** defaults to **localhost-only**: browser origins on `localhost`, `127.0.0.1`, or `[::1]` are allowed, on any port and either scheme; all other origins are refused. Permissive CORS (`Any` origin, methods, headers) is an explicit opt-in via the `--permissive-cors` flag or `SYSML_API_CORS=permissive` -- any other value of that variable, including unset, means localhost-only -- and the server prints a startup warning when it is active.
- **Body limit** is **50 MB** per request. Large model uploads should be split or staged through the workspace loader.

### Architecture: one service, many transports

The same `Arc<SysmlService>` powers four call sites:

```
                         ┌─────────── HTTP / WebSocket  (sysml-api)
                         │
   ┌──────────────┐      ├─────────── stdio LSP         (sysml-lsp-server)
   │ SysmlService │ ─────┤
   └──────────────┘      ├─────────── stdio MCP         (sysml-mcp / sysml-api --mcp)
                         │
                         └─────────── direct call       (sysml-cli)
```

Adding a `#[service_command]` annotation in `sysml-service` exposes a feature on every transport simultaneously: REST gets a `POST /api/commands/<name>` route, MCP gets a `<name>` tool, the CLI gets a subcommand, and the LSP gains a workspace command. Loads, sessions, and command results are visible across transports -- a model loaded via REST is queryable from MCP, a session started in CLI is steppable via WebSocket. This is a deliberate design choice; tooling can rely on the cross-visibility.

### OpenAPI & schema introspection

- `GET /commands` returns the runtime command catalog with `CommandMeta` and `ParamMeta` per command -- sysml-rs's machine-readable schema for the native surface.
- `references/sysmlv2/OpenAPI.json` describes the OMG subset only; do not expect it to cover sysml-rs-native endpoints.
- The MCP transport advertises the same catalog via the standard MCP `tools/list` protocol.

---

## Practical automation targets

When starting with API automation, begin with read-only operations that produce immediate value.

### Requirement coverage report

```text
GET /models/coffee.sysml/unverified
```

Returns requirements lacking a verification case. Pair with `GET /models/coffee.sysml/trace?source_kind=RequirementDefinition&target_kind=VerificationCaseDefinition` for the full satisfaction matrix.

### Model summary dashboard

```text
GET /models/coffee.sysml/stats
```

Returns element counts by kind. Track across commits to see how the model grows.

### Cross-commit diff analysis

Pair `GET /projects/{projectId}/commits` with two `GET /projects/{projectId}/commits/{commitId}/model` calls and diff the canonical JSON. For richer change review, use `sysml.sessions.diff_timeline` over fork-with-overrides sessions.

---

## Best practices

**Always pin a commit.** Reports and exports should record the commit ID that produced them so results are reproducible and auditable.

**Read first, write later.** Build trust in your automation by producing useful reports before attempting programmatic model modifications. Read-only automation has no risk of corrupting model data.

**Query server-side.** Downloading all elements and filtering locally works for small models but does not scale. Prefer `find`, `trace`, and the MCP queries.

**Keep automation narrow.** One well-maintained coverage report is worth more than ten fragile scripts.

## Common pitfalls

**Treating the OMG subset as the full surface.** sysml-rs's REST API extends the OMG shape with URI-scoped endpoints, sessions, analysis, and workspace operations. If your tooling targets only the OMG subset you will miss the bulk of what is available.

**Querying without commit scope.** Without a pinned commit, the same query can return different results across runs.

**Automating writes before establishing read visibility.** Teams that jump straight to programmatic model updates often create elements that conflict with manual modelling.

**Trusting the unset-token default beyond your laptop.** The loopback bind and localhost-only CORS defaults contain an unauthenticated server to your own machine. The moment you bind beyond loopback or pass `--permissive-cors`, set `SYSML_API_TOKEN` first -- the server warns, but does not refuse.

## Further reading

- **MCP-aware assistants** -- If you are using Claude Code or another MCP-aware assistant, every command listed above is available as a `sysml_*` tool. Run `sysml-api --mcp` to expose the service over MCP stdio. The catalogue is the same as `GET /commands`.
- **OMG references** -- `references/sysmlv2/OpenAPI.json` (REST), `SysmlAPISchema.json` (payloads), `Systems-Modeling-API.xmi` (service architecture), and the `SysML-v2-API-Cookbook` Jupyter notebooks describe the OMG-compatible subset.
- **Session lifecycle** -- the 3,600 s session timeout and the tiered history rules are documented in the sysml-rs architecture decision records.
- **Session events schema** -- the `SessionFrame` types in `crates/tooling/sysml-api` are the authoritative wire contract for the `/api/sessions/:id/events` stream.
