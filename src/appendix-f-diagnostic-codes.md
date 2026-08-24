# Appendix F. Diagnostic Codes

This appendix is a reference for every diagnostic code an editor or CLI tool may surface against a SysML v2 model. The book uses these codes inline as `E200`, `S001`, `PH006`, etc.; this appendix is where you look them up.

> **Tag:** `[TOOLING]`. The codes themselves are sysml-rs's diagnostic vocabulary -- other SysML v2 implementations may emit a different set or use different identifiers. The *checks behind the codes* (e.g. "every requirement should have a verification case") are spec-faithful where applicable; the *labels* are sysml-rs.

## Severity legend

| Severity  | When the editor surfaces this                          |
|-----------|--------------------------------------------------------|
| Error     | The model does not parse, validate, or execute. Fix to proceed. |
| Warning   | The model is structurally valid but semantically suspect. Fix unless intentional. |
| Info      | A non-blocking observation. Often intentional; review and dismiss if so. |

Source of truth: `crates/lang/sysml-core/src/error_codes.rs` and the `health.rs` modules under `crates/lang/sysml-core/` and `crates/lang/sysml-runtime/`.

---

## E-series -- Structural integrity

| Code  | Severity | Triggered when                                              | Quick-fix                       | Source                                  |
|-------|----------|-------------------------------------------------------------|---------------------------------|-----------------------------------------|
| E001  | Error    | Element exists with no owner.                               | --                               | `sysml-core/error_codes.rs`             |
| E002  | Error    | Ownership cycle detected.                                   | --                               | `sysml-core/error_codes.rs`             |
| E003  | Error    | Membership reference is dangling.                           | --                               | `sysml-core/error_codes.rs`             |
| E004  | Error    | Relationship source's element type is invalid for the kind. | --                               | `sysml-core/error_codes.rs`             |
| E005  | Error    | Relationship target's element type is invalid for the kind. | --                               | `sysml-core/error_codes.rs`             |
| E006  | Error    | Relationship reference is dangling.                         | --                               | `sysml-core/error_codes.rs`             |
| E007  | Error    | Owning-membership reference is dangling.                    | --                               | `sysml-core/error_codes.rs`             |
| E008  | Error    | Owning-membership type is not allowed in this context.      | --                               | `sysml-core/error_codes.rs`             |
| E200  | Error    | A name reference does not resolve to any in-scope element.  | Add import (auto-import lens)   | `sysml-core/error_codes.rs`             |

## S-series -- Semantic checks

| Code  | Severity | Triggered when                                                      | Quick-fix | Source                       |
|-------|----------|---------------------------------------------------------------------|-----------|------------------------------|
| S001  | Error    | Two members in the same namespace share a name.                     | --         | `sysml-core/error_codes.rs`  |
| S015  | Error    | A usage element has a typing that is not allowed.                   | --         | `sysml-core/error_codes.rs`  |
| S030  | Error    | A specialization crosses an incompatible type boundary.             | --         | `sysml-core/error_codes.rs`  |
| S041  | Error    | `ReturnParameterMembership` appears outside a function/expression.  | --         | `sysml-core/error_codes.rs`  |
| S042  | Error    | A membership appears in the wrong ownership context.                | --         | `sysml-core/error_codes.rs`  |
| S043  | Error    | `SubjectMembership` appears outside a requirement or case.          | --         | `sysml-core/error_codes.rs`  |
| S044  | Error    | `ObjectiveMembership` appears outside a case.                       | --         | `sysml-core/error_codes.rs`  |
| S045  | Error    | `ActorMembership` appears outside a requirement or case.            | --         | `sysml-core/error_codes.rs`  |
| S046  | Error    | `StakeholderMembership` appears outside a requirement.              | --         | `sysml-core/error_codes.rs`  |
| S047  | Error    | `RequirementConstraintMembership` appears outside a requirement.    | --         | `sysml-core/error_codes.rs`  |
| S048  | Error    | `ViewRenderingMembership` appears outside a view.                   | --         | `sysml-core/error_codes.rs`  |
| S051  | Error    | `ResultExpressionMembership` appears outside function/expression.   | --         | `sysml-core/error_codes.rs`  |
| S060  | Error    | A member's cardinality is violated.                                 | --         | `sysml-core/error_codes.rs`  |
| S066  | Error    | A function has more than one `ReturnParameterMembership`.           | --         | `sysml-core/error_codes.rs`  |
| S067  | Error    | An expression has more than one `ReturnParameterMembership`.        | --         | `sysml-core/error_codes.rs`  |
| S068  | Error    | A state definition has duplicate subactions.                        | --         | `sysml-core/error_codes.rs`  |
| S069  | Error    | A state usage has duplicate subactions.                             | --         | `sysml-core/error_codes.rs`  |
| S070  | Error    | A `ViewDefinition` has more than one `ViewRenderingMembership`.     | --         | `sysml-core/error_codes.rs`  |
| S071  | Error    | A `ViewUsage` has more than one `ViewRenderingMembership`.          | --         | `sysml-core/error_codes.rs`  |
| S090  | Error    | An `AttributeUsage` is composite -- attributes must not be composite. | --        | `sysml-core/error_codes.rs`  |
| S091  | Error    | An `AttributeDefinition` is composite.                              | --         | `sysml-core/error_codes.rs`  |
| S106  | Error    | A connection is owned by a package instead of a type.               | --         | `sysml-core/error_codes.rs`  |
| S107  | Error    | An interface is owned by a package instead of a type.               | --         | `sysml-core/error_codes.rs`  |
| S108  | Error    | A flow is owned by a package instead of a type.                     | --         | `sysml-core/error_codes.rs`  |
| S130  | Error    | A `RequirementDefinition` constraint is not composite.              | --         | `sysml-core/error_codes.rs`  |
| S131  | Error    | A `RequirementUsage` constraint is not composite.                   | --         | `sysml-core/error_codes.rs`  |
| S132  | Error    | A `SatisfyRequirementUsage` is typed by more than one requirement.  | --         | `sysml-core/error_codes.rs`  |
| S133  | Error    | A `ConcernDefinition` has more than one `SubjectMembership`.        | --         | `sysml-core/error_codes.rs`  |
| S134  | Error    | A `ConcernUsage` has more than one `SubjectMembership`.             | --         | `sysml-core/error_codes.rs`  |
| S135  | Error    | A `VerificationCaseDefinition` has more than one subject.           | --         | `sysml-core/error_codes.rs`  |
| S136  | Error    | A `VerificationCaseUsage` has more than one subject.                | --         | `sysml-core/error_codes.rs`  |
| S137  | Error    | An `AnalysisCaseDefinition` has more than one subject.              | --         | `sysml-core/error_codes.rs`  |
| S138  | Error    | An `AnalysisCaseUsage` has more than one subject.                   | --         | `sysml-core/error_codes.rs`  |
| S139  | Error    | A `UseCaseDefinition` has more than one subject.                    | --         | `sysml-core/error_codes.rs`  |
| S140  | Error    | A `UseCaseUsage` has more than one subject.                         | --         | `sysml-core/error_codes.rs`  |

## V-series -- Property validation

| Code  | Severity | Triggered when                                       | Quick-fix | Source                       |
|-------|----------|------------------------------------------------------|-----------|------------------------------|
| V001  | Error    | A required property is missing.                      | --         | `sysml-core/error_codes.rs`  |
| V002  | Error    | A property has the wrong value type.                 | --         | `sysml-core/error_codes.rs`  |
| V003  | Error    | A property requires at least one value.              | --         | `sysml-core/error_codes.rs`  |
| V004  | Error    | A property allows at most one value.                 | --         | `sysml-core/error_codes.rs`  |
| V005  | Error    | A read-only property was modified.                   | --         | `sysml-core/error_codes.rs`  |

## IM-series -- Imports

| Code  | Severity | Triggered when                                                                  | Quick-fix         | Source                       |
|-------|----------|---------------------------------------------------------------------------------|-------------------|------------------------------|
| IM001 | Info     | Import references a namespace unresolved in the current workspace context.      | --                 | `sysml-core/import_health.rs`|
| IM002 | Warning  | Recursive import targets a non-namespace element.                                | --                 | `sysml-core/import_health.rs`|
| IM003 | Warning  | The same namespace is imported twice in the same scope.                          | Remove duplicate  | `sysml-core/import_health.rs`|
| IM004 | Error    | A circular import chain was detected.                                            | --                 | `sysml-core/import_health.rs`|
| IM005 | Info     | An import is unused.                                                             | Remove import     | `sysml-core/import_health.rs`|
| IM006 | Warning  | Import references an unknown standard-library namespace.                         | --                 | `sysml-core/import_health.rs`|

## SM-series -- State machines

| Code  | Severity | Triggered when                                                | Quick-fix | Source                                |
|-------|----------|---------------------------------------------------------------|-----------|---------------------------------------|
| SM001 | Error    | A state machine has no states.                                | --         | `sysml-runtime/statemachine/health.rs`|
| SM002 | Warning  | A state machine has no explicit initial state.                | --         | `sysml-runtime/statemachine/health.rs`|
| SM003 | Warning  | A state machine has no valid transitions.                     | --         | `sysml-runtime/statemachine/health.rs`|
| SM004 | Warning  | A state is unreachable from the initial state.                | --         | `sysml-runtime/statemachine/health.rs`|
| SM005 | Warning  | A state has no outgoing transitions (dead end).               | --         | `sysml-runtime/statemachine/health.rs`|
| SM006 | Error    | A transition's source is not a state inside its machine.      | --         | `sysml-runtime/statemachine/health.rs`|
| SM007 | Error    | A referenced state machine cannot be found.                   | --         | `sysml-runtime/statemachine/health.rs`|

## AX-series -- Actions

| Code  | Severity | Triggered when                                                          | Quick-fix | Source                            |
|-------|----------|-------------------------------------------------------------------------|-----------|-----------------------------------|
| AX001 | Error    | An action has no action steps.                                          | --         | `sysml-runtime/actions/health.rs` |
| AX002 | Warning  | An action has no explicit control flow; steps will execute sequentially.| --         | `sysml-runtime/actions/health.rs` |
| AX003 | Error    | A decision node has no outgoing branches.                               | --         | `sysml-runtime/actions/health.rs` |
| AX004 | Warning  | A fork node has no matching join.                                       | --         | `sysml-runtime/actions/health.rs` |
| AX005 | Warning  | An action step is unreachable.                                          | --         | `sysml-runtime/actions/health.rs` |
| AX006 | Error    | A step references an unknown action.                                    | --         | `sysml-runtime/actions/health.rs` |
| AX007 | Error    | An `if` action has no condition expression.                             | --         | `sysml-runtime/actions/health.rs` |
| AX008 | Error    | A `while` loop has no condition expression.                             | --         | `sysml-runtime/actions/health.rs` |
| AX009 | Error    | A `for` loop has no collection reference.                               | --         | `sysml-runtime/actions/health.rs` |
| AX010 | Warning  | A `send` action has no target endpoint.                                 | --         | `sysml-runtime/actions/health.rs` |
| AX011 | Warning  | An `accept` action has no receiver.                                     | --         | `sysml-runtime/actions/health.rs` |
| AX012 | Warning  | A `perform` action has no behaviour.                                    | --         | `sysml-runtime/actions/health.rs` |
| AX013 | Warning  | An assignment action has no target feature.                             | --         | `sysml-runtime/actions/health.rs` |

## FL-series -- Flows and ports

| Code  | Severity | Triggered when                                                                      | Quick-fix | Source                            |
|-------|----------|-------------------------------------------------------------------------------------|-----------|-----------------------------------|
| FL001 | Info/Error | A flow has no explicit source endpoint (info) or is missing one entirely (error).  | --         | `sysml-runtime/flows/health.rs`   |
| FL002 | Info/Error | A flow has no explicit target endpoint (info) or is missing one entirely (error).  | --         | `sysml-runtime/flows/health.rs`   |
| FL003 | Warning  | A flow has the same source and target.                                              | --         | `sysml-runtime/flows/health.rs`   |
| FL004 | Warning  | Multiple flows leave the same source -- possible unintentional multicast.            | --         | `sysml-runtime/flows/health.rs`   |
| FL005 | Warning  | A flow references an unknown payload type.                                          | --         | `sysml-runtime/flows/health.rs`   |
| FL006 | Info     | A succession flow is recorded -- delivery is blocked until the source completes.     | --         | `sysml-runtime/flows/health.rs`   |
| FL007 | Warning  | A flow endpoint does not resolve to a known part or port.                           | --         | `sysml-runtime/flows/health.rs`   |
| FL008 | Info     | A flow's payload type is set but the endpoints lack a matching feature type.        | --         | `sysml-runtime/flows/health.rs`   |
| FL009 | Warning  | A succession flow's source action was not found in any action definition.            | --         | `sysml-runtime/flows/health.rs`   |
| FL010 | Warning  | A flow connects ports of mismatched types.                                          | --         | `sysml-runtime/flows/health.rs`   |
| FL011 | Info     | A target port expects a feature that is not present on the source.                  | --         | `sysml-runtime/flows/health.rs`   |
| FL013 | Info     | An output port is not sourced by any flow.                                          | --         | `sysml-runtime/flows/health.rs`   |
| FL014 | Warning  | A flow has a direction conflict between its endpoints.                              | --         | `sysml-runtime/flows/health.rs`   |
| FL015 | (varies) | A port has a noteworthy multiplicity.                                               | --         | `sysml-runtime/flows/health.rs`   |
| FL016 | Warning  | A flow's source and target ports are not structurally compatible.                   | --         | `sysml-runtime/flows/port.rs`     |

## VC-series -- Verification cases

| Code  | Severity | Triggered when                                                                  | Quick-fix | Source                          |
|-------|----------|---------------------------------------------------------------------------------|-----------|---------------------------------|
| VC001 | Error    | A verification case has no requirements to verify.                              | --         | `sysml-runtime/cases/health.rs` |
| VC002 | Error    | A requirement has an invalid constraint expression.                             | --         | `sysml-runtime/cases/health.rs` |
| VC003 | Warning  | A requirement has no constraint expressions.                                    | --         | `sysml-runtime/cases/health.rs` |
| VC004 | Warning  | A requirement has no valid constraints -- verification will vacuously pass.      | --         | `sysml-runtime/cases/health.rs` |
| VC005 | Warning  | A verification case references an unknown requirement.                          | --         | `sysml-runtime/cases/health.rs` |
| VC006 | Info     | A requirement has assumptions that may render its verification vacuous.         | --         | `sysml-runtime/cases/health.rs` |
| VC007 | Warning  | A requirement references an unknown subject.                                    | --         | `sysml-runtime/cases/health.rs` |
| VC008 | Info     | A verification case has no explicit subject.                                    | --         | `sysml-runtime/cases/health.rs` |
| VC009 | Warning  | An assumption constraint has no expression.                                     | --         | `sysml-runtime/cases/health.rs` |
| VC010 | Error    | A `satisfy` references an unknown requirement.                                  | --         | `sysml-runtime/cases/health.rs` |

## CN-series -- Constraints

| Code  | Severity | Triggered when                                                       | Quick-fix | Source                       |
|-------|----------|----------------------------------------------------------------------|-----------|------------------------------|
| CN001 | Warning  | A constraint's expression cannot be compiled.                        | --         | `sysml-runtime/constraints.rs`|
| CN002 | Info     | A constraint has a free variable with no value -- verdict inconclusive.| --        | `sysml-runtime/constraints.rs`|
| CN003 | Warning  | A constraint is violated by the current model state.                 | --         | `sysml-runtime/constraints.rs`|
| CN004 | Warning  | A constraint's expression evaluates to a non-boolean value.          | --         | `sysml-runtime/constraints.rs`|
| CN005 | Info     | A constraint has no expression to evaluate.                          | --         | `sysml-runtime/constraints.rs`|

## RQ-series -- Requirements

| Code  | Severity | Triggered when                                                  | Quick-fix | Source                          |
|-------|----------|-----------------------------------------------------------------|-----------|---------------------------------|
| RQ001 | Warning  | A `satisfy` cannot resolve its requirement reference.           | --         | `sysml-runtime/cases/health.rs` |
| RQ002 | Info     | A requirement is not satisfied by any element.                  | --         | `sysml-runtime/cases/health.rs` |
| RQ003 | Info     | A requirement has no verification case.                         | --         | `sysml-runtime/cases/health.rs` |

## PH-series -- Physics

| Code  | Severity | Triggered when                                                                 | Quick-fix                              | Source                          |
|-------|----------|--------------------------------------------------------------------------------|----------------------------------------|---------------------------------|
| PH001 | Warning  | A flow connection joins ports from incompatible physics domains.               | --                                      | `sysml-core/error_codes.rs`     |
| PH002 | Warning  | All ports at a junction face the same direction -- conservation imbalance.      | --                                      | `sysml-core/error_codes.rs`     |
| PH003 | Warning  | A physics-typed port is missing its effort or flow feature.                    | --                                      | `sysml-core/error_codes.rs`     |
| PH004 | Warning  | A direction conflict exists on a flow connection.                              | --                                      | `sysml-core/error_codes.rs`     |
| PH005 | Info     | An R/C/I element is detected by topology but not wired with a constraint.      | --                                      | `sysml-core/error_codes.rs`     |
| PH006 | Info     | A `Real`-typed attribute could use an ISQ type to enable physics features.     | "Did you mean ISQ type?" -- replaces `Real` with the dimensionally-suggested ISQ type. | `sysml-core/error_codes.rs` + `sysml-lsp-server/code_actions.rs` |

For the analysis behind the PH-series -- bond-graph role classification, conservation-law generation, and the physics domain registry -- see [Appendix E](appendix-e-physics-reference.md).

---

## Code lenses

The editor surfaces code-lens annotations alongside diagnostics. The lens kinds are:

- **Constraint lens** -- Live PASS / FAIL beside an `assert constraint`. Reflects the most recent CN001-CN005 evaluation; clicking opens the equations workbench focused on that constraint.
- **Domain classification lens** -- On a `port`, shows the inferred physics domain (Electrical, Thermal, …) when a domain can be inferred from the port's ISQ type.
- **Verdict lens** -- Beside a `verify` action, shows the rolled-up four-valued verdict (Pass / Fail / Inconclusive / Error) of the last verification run.
- **Coverage lens** -- On a requirement, shows whether it is satisfied (RQ002 silent), not satisfied (RQ002), or has no verification case (RQ003).
- **Auto-import lens** -- Above an `E200`-flagged identifier, offers the matching import statement as a one-click insert.
- **PH006 quick-fix lens** -- Above a `Real`-typed attribute that could be ISQ-typed, offers the suggested ISQ type as a one-click replacement.

The lens infrastructure lives in `crates/tooling/sysml-lsp-server/src/code_lens.rs`; quick-fix actions live in `code_actions.rs`. New code lenses are added by registering a producer that walks the model and emits lens descriptors.
