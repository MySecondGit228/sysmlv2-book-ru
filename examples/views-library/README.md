# Views example library

Eleven small, self-contained models, each exercising one slice of the SysML v2
view chain -- `Stakeholder` → `Viewpoint` → `ViewDefinition` → `ViewUsage` →
`Rendering` -- and the surrounding `expose` and `filter` machinery.

[Chapter 13](../../src/ch13-metadata-and-views.md) teaches these constructs in
narrative order. This directory is for when you want to see one of them on its
own, with nothing else in the file.

Each file stays small deliberately, declares just enough supporting structure to
give the view something to expose, and parses on its own. The only pair that
belongs together is `06`, which is a deliberate two-file example.

| File | What it shows |
|---|---|
| `01-minimal-view-def.sysml` | `view def X;` plus `view x : X { expose Y; }` -- the smallest complete view. The `expose` lives in the usage body; a `view def` body admits only `filter` and `render`. |
| `02-view-usage-instance.sysml` | `view <name> : <ViewDef>` instantiates a view definition, and the supertype determines the diagram's shape. |
| `03-namespace-expose.sysml` | `expose Foo::*` (a whole namespace) against `expose Foo` (one member). Both are spec-faithful and they mean different things. |
| `04-filter-and-composition.sysml` | Two `filter` clauses on one view compose with AND. |
| `05-filter-safe-default.sysml` | What happens to a filter expression the evaluator cannot reach. The specification does not say; sysml-rs keeps the element visible rather than dropping it. |
| `06-cross-file-expose.sysml` (with `06-cross-file-subsystem.sysml`) | `expose Subsystem::*` resolving across two files in one workspace. |
| `07-rendering-binding.sysml` | `render rendering r : RenderingDef` binds a view to a rendering definition. |
| `08-viewpoint-satisfaction.sysml` | The full chain from a stakeholder through a viewpoint to the views that satisfy it. |
| `09-eight-supertypes.sysml` | All eight standard view definitions -- GeneralView, InterconnectionView, ActionFlowView, StateTransitionView, SequenceView, GeometryView, GridView, BrowserView -- plus the GeneralView-with-filter recipe that replaces the nonexistent UseCaseView/RequirementView. |
| `10-anonymous-scratch-view.sysml` | An anonymous view usage: the modelling equivalent of asking a tool to "show me this as a diagram". |

## Checking them

```bash
sysml check examples/views-library/01-minimal-view-def.sysml
```

`08-viewpoint-satisfaction.sysml` currently reports that its viewpoint is an
unknown requirement. That diagnostic is wrong: a `ViewpointDefinition` is a kind
of `RequirementDefinition`, so satisfying one is exactly what the specification
intends. The file is correct and the resolver is not.
