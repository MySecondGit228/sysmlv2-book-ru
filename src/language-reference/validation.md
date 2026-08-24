# Validation Rules

Generated from the sysml-rs language pack — see the [Language Reference index](index.md) for provenance, licensing, and the raw JSON. 76 cards.

## At Most One Return Parameter {#kerml-validation-at-most-one-return-parameter}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.at-most-one-return-parameter`

A function can have at most one return parameter

**Normative clauses:** KerML §8.3.4.7.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Function](behavior.md#kerml-behavior-function)

## Behavior Not Specialize Structure {#kerml-validation-behavior-not-specialize-structure}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.behavior-not-specialize-structure`

A behavior cannot specialize a structure

**Normative clauses:** KerML §8.3.4.6.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Behavior](behavior.md#kerml-behavior-behavior)

## Binary Connector Two Ends {#kerml-validation-binary-connector-two-ends}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.binary-connector-two-ends`

A binary connector must have exactly two end features

**Normative clauses:** KerML §8.3.4.5.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Binding Connector Two Ends {#kerml-validation-binding-connector-two-ends}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.binding-connector-two-ends`

A binding connector must have exactly two end features

**Normative clauses:** KerML §8.3.4.5.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Class Not Specialize Datatype {#kerml-validation-class-not-specialize-datatype}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.class-not-specialize-datatype`

A class cannot specialize a data type or association

**Normative clauses:** KerML §8.3.4.2.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Class](structure.md#kerml-structure-class)

## Connector Owned By Type {#kerml-validation-connector-owned-by-type}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.connector-owned-by-type`

A connection must be owned by a type (part, action, etc.), not a package

**Normative clauses:** KerML §8.3.4.5.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Connection Usage](structure.md#sysml-structure-connection-usage), [Flow Connection](structure.md#sysml-structure-flow-connection), [Interface Usage](structure.md#sysml-structure-interface-usage)

## Datatype Not Specialize Class {#kerml-validation-datatype-not-specialize-class}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.datatype-not-specialize-class`

A data type cannot specialize a class or association

**Normative clauses:** KerML §8.3.4.1.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Data Type](structure.md#kerml-structure-data-type)

## Model Element Must Be Owned {#kerml-validation-model-element-must-be-owned}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.model-element-must-be-owned`

Every non-root model element is owned by (a member of) a namespace; a bare top-level usage/def that is not a package is an orphan.

**Normative clauses:** KerML §8.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## No Inherited Name Conflict {#kerml-validation-no-inherited-name-conflict}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.no-inherited-name-conflict`

Member name '{name}' conflicts with inherited member

**Normative clauses:** KerML §8.3.2.4.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Namespace](structure.md#kerml-structure-namespace)

## No Name Alias Conflict {#kerml-validation-no-name-alias-conflict}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.no-name-alias-conflict`

Member name '{name}' duplicates an alias

**Normative clauses:** KerML §8.3.2.4.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Namespace](structure.md#kerml-structure-namespace)

## Parameter Membership Owning Type {#kerml-validation-parameter-membership-owning-type}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.parameter-membership-owning-type`

Parameter membership is only allowed in behaviors and steps

**Normative clauses:** KerML §8.3.4.6.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Result Expression In Function Or Expression {#kerml-validation-result-expression-in-function-or-expression}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.result-expression-in-function-or-expression`

Result expression membership is only allowed in functions and expressions

**Normative clauses:** KerML §8.3.4.7.7

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Return Parameter Membership Owning Type {#kerml-validation-return-parameter-membership-owning-type}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.return-parameter-membership-owning-type`

Return parameter membership is only allowed in functions and expressions

**Normative clauses:** KerML §8.3.4.7.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Structure Not Specialize Behavior {#kerml-validation-structure-not-specialize-behavior}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.structure-not-specialize-behavior`

A structure cannot specialize a behavior

**Normative clauses:** KerML §8.3.4.3.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Structure](structure.md#kerml-structure-structure)

## Succession Two Ends {#kerml-validation-succession-two-ends}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.succession-two-ends`

A succession must have exactly two end features

**Normative clauses:** KerML §8.3.4.5.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Unique Owned Member Names {#kerml-validation-unique-owned-member-names}

<span class="lp-lang lp-lang-kerml">KerML</span> — `kerml.validation.unique-owned-member-names`

Duplicate owned member name '{name}'

**Normative clauses:** KerML §8.3.2.4.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Namespace](structure.md#kerml-structure-namespace)

## Accept Action Has Payload {#sysml-validation-accept-action-has-payload}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.accept-action-has-payload`

An accept action must have a payload parameter

**Normative clauses:** SysML §8.3.17.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Accept Action](behavior.md#sysml-behavior-accept-node)

## Action Typed By Behavior {#sysml-validation-action-typed-by-behavior}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.action-typed-by-behavior`

An action must be typed by action definitions

**Normative clauses:** SysML §8.3.17.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Action Usage](behavior.md#sysml-behavior-action-usage)

## Actor Membership In Req Or Case {#sysml-validation-actor-membership-in-req-or-case}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.actor-membership-in-req-or-case`

Only requirements and cases can have actors

**Normative clauses:** SysML §8.3.21.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Actor](requirements.md#sysml-requirements-actor)

## Allocation Has Ends {#sysml-validation-allocation-has-ends}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.allocation-has-ends`

An allocation must have at least two end features

**Normative clauses:** SysML §8.3.15.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Allocation Usage](structure.md#sysml-structure-allocation-usage)

## Allocation Typed By Allocation Defs {#sysml-validation-allocation-typed-by-allocation-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.allocation-typed-by-allocation-defs`

An allocation must be typed by allocation definitions

**Normative clauses:** SysML §8.3.15.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Allocation Usage](structure.md#sysml-structure-allocation-usage)

## Analysis Case At Most One Subject {#sysml-validation-analysis-case-at-most-one-subject}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.analysis-case-at-most-one-subject`

An analysis case can have at most one subject

**Normative clauses:** SysML §8.3.23.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Analysis Case](cases.md#sysml-cases-analysis-case), [Analysis Case Definition](cases.md#sysml-cases-analysis-case-definition)

## Assignment Action Has Target {#sysml-validation-assignment-action-has-target}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.assignment-action-has-target`

An assignment action must have a target feature

**Normative clauses:** SysML §8.3.17.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Assignment Action](behavior.md#sysml-behavior-assignment-node)

## At Most One Objective {#sysml-validation-at-most-one-objective}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.at-most-one-objective`

A case definition can have at most one objective

**Normative clauses:** SysML §8.3.22.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Case Definition](cases.md#sysml-cases-case-definition), [Case Usage](cases.md#sysml-cases-case-usage)

## At Most One State Subaction {#sysml-validation-at-most-one-state-subaction}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.at-most-one-state-subaction`

A state definition may have at most one entry, one do, and one exit action

**Normative clauses:** SysML §8.3.18.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [State Definition](behavior.md#sysml-behavior-state-definition), [State Usage](behavior.md#sysml-behavior-state-usage)

## At Most One Subject {#sysml-validation-at-most-one-subject}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.at-most-one-subject`

A requirement definition can have at most one subject

**Normative clauses:** SysML §8.3.21.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Case Definition](cases.md#sysml-cases-case-definition), [Case Usage](cases.md#sysml-cases-case-usage), [Requirement Definition](requirements.md#sysml-requirements-requirement-definition), [Requirement Usage](requirements.md#sysml-requirements-requirement-usage)

## At Most One View Rendering {#sysml-validation-at-most-one-view-rendering}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.at-most-one-view-rendering`

A view definition may have at most one view rendering

**Normative clauses:** SysML §8.3.26.7

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [View Definition](views.md#sysml-views-view-definition), [View Usage](views.md#sysml-views-view-usage)

## Attribute Def Not Specialize Item Def {#sysml-validation-attribute-def-not-specialize-item-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.attribute-def-not-specialize-item-def`

An attribute definition cannot specialize an item definition

**Normative clauses:** SysML §8.3.7.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Attribute Definition](structure.md#sysml-structure-attribute-definition)

## Attribute Must Not Be Composite {#sysml-validation-attribute-must-not-be-composite}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.attribute-must-not-be-composite`

An AttributeUsage must not be composite

**Normative clauses:** SysML §8.3.7.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Attribute Definition](structure.md#sysml-structure-attribute-definition), [Attribute Usage](structure.md#sysml-structure-attribute-usage)

## Attribute Typed By Datatypes {#sysml-validation-attribute-typed-by-datatypes}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.attribute-typed-by-datatypes`

An attribute must be typed by attribute definitions

**Normative clauses:** SysML §8.3.7.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Attribute Usage](structure.md#sysml-structure-attribute-usage)

## Calculation Typed By One Calc Def {#sysml-validation-calculation-typed-by-one-calc-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.calculation-typed-by-one-calc-def`

A calculation must be typed by one calculation definition

**Normative clauses:** SysML §8.3.19.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Calculation Usage](behavior.md#sysml-behavior-calculation-usage)

## Case Typed By One Case Def {#sysml-validation-case-typed-by-one-case-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.case-typed-by-one-case-def`

A case must be typed by one case definition

**Normative clauses:** SysML §8.3.22.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Case Usage](cases.md#sysml-cases-case-usage)

## Concern At Most One Subject {#sysml-validation-concern-at-most-one-subject}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.concern-at-most-one-subject`

A concern can have at most one subject

**Normative clauses:** SysML §8.3.21.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Concern Definition](requirements.md#sysml-requirements-concern-definition), [Concern Usage](requirements.md#sysml-requirements-concern-usage)

## Connection Has Ends {#sysml-validation-connection-has-ends}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.connection-has-ends`

A connection must have at least two end features

**Normative clauses:** SysML §8.3.13.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Connection Usage](structure.md#sysml-structure-connection-usage)

## Connection Typed By Association {#sysml-validation-connection-typed-by-association}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.connection-typed-by-association`

A connection must be typed by connection definitions

**Normative clauses:** SysML §8.3.13.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Connection Usage](structure.md#sysml-structure-connection-usage)

## Constraint Typed By Predicate {#sysml-validation-constraint-typed-by-predicate}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.constraint-typed-by-predicate`

A constraint must be typed by one constraint definition

**Normative clauses:** SysML §8.3.20.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Constraint Usage](requirements.md#sysml-requirements-constraint-usage)

## Decision Node One Incoming {#sysml-validation-decision-node-one-incoming}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.decision-node-one-incoming`

A decision node must have at most one incoming succession

**Normative clauses:** SysML §8.3.17.7

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Decision Node](behavior.md#sysml-behavior-decision-node)

## Enumeration Typed By One Enum Def {#sysml-validation-enumeration-typed-by-one-enum-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.enumeration-typed-by-one-enum-def`

An enumeration must be typed by one enumeration definition

**Normative clauses:** SysML §8.3.8.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Enumeration Usage](structure.md#sysml-structure-enumeration-usage)

## Exhibit State One Type {#sysml-validation-exhibit-state-one-type}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.exhibit-state-one-type`

An exhibit state must be typed by exactly one state definition

**Normative clauses:** SysML §8.3.18.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Exhibit State Usage](behavior.md#sysml-behavior-exhibit-state)

## Flow Typed By Interaction {#sysml-validation-flow-typed-by-interaction}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.flow-typed-by-interaction`

A flow connection must be typed by flow connection definitions

**Normative clauses:** SysML §8.3.16.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Flow Connection](structure.md#sysml-structure-flow-connection)

## Fork Node One Incoming {#sysml-validation-fork-node-one-incoming}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.fork-node-one-incoming`

A fork node must have at most one incoming succession

**Normative clauses:** SysML §8.3.17.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Fork Node](behavior.md#sysml-behavior-fork-node)

## Interface Has Ends {#sysml-validation-interface-has-ends}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.interface-has-ends`

An interface must have at least two end features

**Normative clauses:** SysML §8.3.14.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Interface Usage](structure.md#sysml-structure-interface-usage)

## Interface Typed By Interface Defs {#sysml-validation-interface-typed-by-interface-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.interface-typed-by-interface-defs`

An interface must be typed by interface definitions

**Normative clauses:** SysML §8.3.14.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Interface Usage](structure.md#sysml-structure-interface-usage)

## Item Def Not Specialize Attribute Def {#sysml-validation-item-def-not-specialize-attribute-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.item-def-not-specialize-attribute-def`

An item definition cannot specialize an attribute definition

**Normative clauses:** SysML §8.3.10.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Item Definition](structure.md#sysml-structure-item-definition)

## Item Typed By Item Defs {#sysml-validation-item-typed-by-item-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.item-typed-by-item-defs`

An item must be typed by item definitions

**Normative clauses:** SysML §8.3.10.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Item Usage](structure.md#sysml-structure-item-usage)

## Join Node One Outgoing {#sysml-validation-join-node-one-outgoing}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.join-node-one-outgoing`

A join node must have at most one outgoing succession

**Normative clauses:** SysML §8.3.17.11

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Join Node](behavior.md#sysml-behavior-join-node)

## Merge Node One Outgoing {#sysml-validation-merge-node-one-outgoing}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.merge-node-one-outgoing`

A merge node must have at most one outgoing succession

**Normative clauses:** SysML §8.3.17.13

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Merge Node](behavior.md#sysml-behavior-merge-node)

## Objective Membership In Case {#sysml-validation-objective-membership-in-case}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.objective-membership-in-case`

Only cases can have objectives

**Normative clauses:** SysML §8.3.22.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Objective](cases.md#sysml-cases-objective)

## Occurrence Typed By Occurrence Defs {#sysml-validation-occurrence-typed-by-occurrence-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.occurrence-typed-by-occurrence-defs`

An occurrence must be typed by occurrence definitions

**Normative clauses:** SysML §8.3.9.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Occurrence Usage](structure.md#sysml-structure-occurrence-usage)

## Parallel State No Transitions {#sysml-validation-parallel-state-no-transitions}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.parallel-state-no-transitions`

A parallel state cannot have transitions

**Normative clauses:** SysML §8.3.18.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [State Definition](behavior.md#sysml-behavior-state-definition), [State Usage](behavior.md#sysml-behavior-state-usage)

## Part Typed By Part Defs {#sysml-validation-part-typed-by-part-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.part-typed-by-part-defs`

A part must be typed by at least one part definition

**Normative clauses:** SysML §8.3.11.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Part Usage](structure.md#sysml-structure-part-usage)

## Perform Action One Type {#sysml-validation-perform-action-one-type}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.perform-action-one-type`

A perform action must be typed by exactly one action definition

**Normative clauses:** SysML §8.3.17.14

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Perform Action](behavior.md#sysml-behavior-perform-action)

## Port Definition Owned Usages Referential {#sysml-validation-port-definition-owned-usages-referential}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.port-definition-owned-usages-referential`

The non-port owned usages of a port definition must be referential (non-composite)

**Normative clauses:** SysML §8.3.12.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Port Definition](structure.md#sysml-structure-port-definition)

## Port Typed By Port Defs {#sysml-validation-port-typed-by-port-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.port-typed-by-port-defs`

A port must be typed by port definitions

**Normative clauses:** SysML §8.3.12.6

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Port Usage](structure.md#sysml-structure-port-usage)

## Port Usage Nested Usages Referential {#sysml-validation-port-usage-nested-usages-referential}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.port-usage-nested-usages-referential`

The non-port nested usages of a port usage must be referential (non-composite)

**Normative clauses:** SysML §8.3.12.6

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Port Usage](structure.md#sysml-structure-port-usage)

## Requirement Constraint In Requirement {#sysml-validation-requirement-constraint-in-requirement}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.requirement-constraint-in-requirement`

Only requirements can have assumed or required constraints

**Normative clauses:** SysML §8.3.21.7

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Requirement Constraint (assume / require)](requirements.md#sysml-requirements-requirement-constraint)

## Requirement Constraints Composite {#sysml-validation-requirement-constraints-composite}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.requirement-constraints-composite`

Assumed constraints must be composite

**Normative clauses:** SysML §8.3.21.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Requirement Definition](requirements.md#sysml-requirements-requirement-definition), [Requirement Usage](requirements.md#sysml-requirements-requirement-usage)

## Requirement Typed By One Req Def {#sysml-validation-requirement-typed-by-one-req-def}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.requirement-typed-by-one-req-def`

A requirement must be typed by one requirement definition

**Normative clauses:** SysML §8.3.21.9

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Requirement Usage](requirements.md#sysml-requirements-requirement-usage)

## Satisfy Req One Type {#sysml-validation-satisfy-req-one-type}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.satisfy-req-one-type`

A satisfy requirement must be typed by one requirement definition

**Normative clauses:** SysML §8.3.21.10

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Requirement Satisfaction](requirements.md#sysml-requirements-satisfaction)

## Send Action Has Payload {#sysml-validation-send-action-has-payload}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.send-action-has-payload`

A send action must have a payload parameter

**Normative clauses:** SysML §8.3.17.15

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Send Action](behavior.md#sysml-behavior-send-node)

## Stakeholder Membership In Requirement {#sysml-validation-stakeholder-membership-in-requirement}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.stakeholder-membership-in-requirement`

Only requirements can have stakeholders

**Normative clauses:** SysML §8.3.21.12

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Stakeholder](requirements.md#sysml-requirements-stakeholder)

## State Subaction Owned By State {#sysml-validation-state-subaction-owned-by-state}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.state-subaction-owned-by-state`

Entry, do, and exit actions can only appear in state definitions or usages

**Normative clauses:** SysML §8.3.18.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## State Typed By State Defs {#sysml-validation-state-typed-by-state-defs}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.state-typed-by-state-defs`

A state must be typed by state definitions

**Normative clauses:** SysML §8.3.18.6

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [State Usage](behavior.md#sysml-behavior-state-usage)

## Subject Is First Parameter {#sysml-validation-subject-is-first-parameter}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.subject-is-first-parameter`

The subject must be the first parameter (input) of a requirement definition

**Normative clauses:** SysML §8.3.21.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Case Definition](cases.md#sysml-cases-case-definition), [Case Usage](cases.md#sysml-cases-case-usage), [Requirement Definition](requirements.md#sysml-requirements-requirement-definition), [Requirement Usage](requirements.md#sysml-requirements-requirement-usage)

## Subject Membership In Req Or Case {#sysml-validation-subject-membership-in-req-or-case}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.subject-membership-in-req-or-case`

Only requirements and cases can have subjects

**Normative clauses:** SysML §8.3.21.11

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Subject](requirements.md#sysml-requirements-subject)

## Transition Feature In Transition {#sysml-validation-transition-feature-in-transition}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.transition-feature-in-transition`

Transition feature membership is only allowed in transitions

**Normative clauses:** SysML §8.3.18.8

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Transition Has Source {#sysml-validation-transition-has-source}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.transition-has-source`

A transition must have a source

**Normative clauses:** SysML §8.3.18.9

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Transition Usage](behavior.md#sysml-behavior-transition-usage)

## Transition Owned By State Or Action {#sysml-validation-transition-owned-by-state-or-action}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.transition-owned-by-state-or-action`

A transition must be owned by a state or an action

**Normative clauses:** SysML §8.3.18.9

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Transition Usage](behavior.md#sysml-behavior-transition-usage)

## Usage Typed By Definitions {#sysml-validation-usage-typed-by-definitions}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.usage-typed-by-definitions`

A usage must be typed by definitions

**Normative clauses:** SysML §8.3.6.4

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Use Case At Most One Subject {#sysml-validation-use-case-at-most-one-subject}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.use-case-at-most-one-subject`

A use case can have at most one subject

**Normative clauses:** SysML §8.3.25.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Use Case Definition](cases.md#sysml-cases-use-case-definition), [Use Case Usage](cases.md#sysml-cases-use-case-usage)

## Variant Membership In Variation {#sysml-validation-variant-membership-in-variation}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.variant-membership-in-variation`

A variant must be an owned member of a variation

**Normative clauses:** SysML §8.3.6.5

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Variation Members Are Variants {#sysml-validation-variation-members-are-variants}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.variation-members-are-variants`

An owned usage of a variation must be a variant

**Normative clauses:** SysML §8.3.6.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Variation Must Be Abstract {#sysml-validation-variation-must-be-abstract}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.variation-must-be-abstract`

A variation definition must be abstract

**Normative clauses:** SysML §8.3.6.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Variation No Chain {#sysml-validation-variation-no-chain}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.variation-no-chain`

A variation must not specialize another variation

**Normative clauses:** SysML §8.3.6.2

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

## Verification Case At Most One Subject {#sysml-validation-verification-case-at-most-one-subject}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.verification-case-at-most-one-subject`

A verification case can have at most one subject

**Normative clauses:** SysML §8.3.24.3

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

**Related:** [Verification Case](cases.md#sysml-cases-verification-case), [Verification Case Definition](cases.md#sysml-cases-verification-case-definition)

## View Rendering In View {#sysml-validation-view-rendering-in-view}

<span class="lp-lang lp-lang-sysml">SysML</span> — `sysml.validation.view-rendering-in-view`

Only views can have view renderings

**Normative clauses:** SysML §8.3.26.10

**Support (sysml-rs):** parse unknown · resolve unknown · elaborate unknown · execute unknown

