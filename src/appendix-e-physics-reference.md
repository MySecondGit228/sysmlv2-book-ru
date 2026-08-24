# Appendix E. Physics-aware Simulation Reference

This appendix is a reference catalogue for the physics-aware simulation surface that sits underneath sysml-rs's runtime. The book proper teaches the SysML v2 language; this appendix tells you which language constructs the runtime treats as physical, what it does with them, and where the spec ends and sysml-rs's runtime begins.

> **Scope tags.** Each section is tagged **[SPEC]**, **[EXTENSION]**, or **[TOOLING]** so you can tell the spec story from the sysml-rs story at a glance. The headline rule: the *modelling pattern* (specialise `GetDerivative`, classify ports as `ISQ::*`, write conservation as `assert constraint`) is spec language. The *runtime mechanism* that turns that pattern into a numerically integrated trajectory (bond-graph synthesis, DAE assembly, BDF/RK45 selection) is a sysml-rs extension.

---

## E.1 Bond-graph role classification -- [EXTENSION]

When a model imports a port type from `ISQ::*`, sysml-rs's static analysis classifies the port's role in a bond graph by examining its dimension vector. The 12 roles are:

| Role             | Plays the part of                              | Dimension formula |
|------------------|------------------------------------------------|-------------------|
| `Effort`         | Across-variable (voltage, pressure, force)     | `e`               |
| `Flow`           | Through-variable (current, flow rate, velocity)| `f`               |
| `Displacement`   | Time integral of flow                          | `f · t`           |
| `Momentum`       | Time integral of effort                        | `e · t`           |
| `Resistance`     | `e / f` constitutive ratio                     | `e / f`           |
| `Conductance`    | `f / e` constitutive ratio                     | `f / e`           |
| `Capacitance`    | `q / e` storage of displacement under effort   | `f · t / e`       |
| `Inductance`     | `p / f` storage of momentum under flow         | `e · t / f`       |
| `Power`          | `e · f`                                        | `e · f`           |
| `Energy`         | Time integral of power                         | `e · f · t`       |
| `EffortRate`     | `de/dt`                                        | `e / t`           |
| `FlowRate`       | `df/dt`                                        | `f / t`           |

The classifier is in `crates/lang/sysml-core/src/physics/domain.rs` (`BondGraphRole::dimension_formula`); a port whose declared type matches one of these formulas (within a domain's `(effort, flow)` reference pair) is assigned that role automatically. Authors do not author roles; they author types, and the runtime classifies.

> **Spec note.** The bond-graph formalism is not part of the SysML v2 spec. It is a numerical-modelling abstraction sysml-rs applies on top of `ISQ::*`-typed ports to synthesize conservation laws (E.4) and pick a DAE structure (E.5). Other SysML v2 implementations may not bond-classify at all.

## E.2 Physics domain registry -- [EXTENSION]

A *domain* is a `(effort, flow)` pair of ISQ types plus a conservation rule. sysml-rs ships seven builtin domains:

| Domain      | Effort                       | Flow                       | Conservation     |
|-------------|------------------------------|----------------------------|------------------|
| Electrical  | `ElectricPotential` (V)      | `ElectricCurrent` (A)      | KCL at junctions |
| Thermal     | `ThermodynamicTemperature` (K) | `HeatFlowRate` (W)       | Energy balance   |
| Hydraulic   | `Pressure` (Pa)              | `VolumeFlowRate` (m³/s)    | Mass continuity  |
| MechTrans   | `Force` (N)                  | `Velocity` (m/s)           | Newton's 3rd     |
| MechRot     | `Torque` (N·m)               | `AngularVelocity` (rad/s)  | Newton's 3rd     |
| Chemical    | `ChemicalPotential` (J/mol)  | `MolarFlowRate` (mol/s)    | Mole balance     |
| Luminous    | `Luminance` (cd/m²)          | `LuminousFlux` (lm)        | Radiometric balance |

Magnetic and acoustic domains are partially landed; the registry source of truth lives in `BUILTIN_DOMAINS` (`sysml-core/src/physics/domain.rs`). Adding a domain is a config change, not a code change.

## E.4 Conservation constraint generation -- [EXTENSION]

Once every port carries a bond-graph role and every connection joins a compatible `(effort, flow)` pair, the static-analysis pass walks the connection graph and synthesizes constraints at each *junction*:

- **0-junction (effort-equality, flow-summing-to-zero)** -- the standard KCL pattern. Implemented and load-bearing. The synthesized obligations are `EffortEqualityConstraint` (every port at the junction sees the same effort) and `ConservationConstraint` (the algebraic sum of flow into the junction is zero).
- **1-junction (flow-equality, effort-summing-to-zero)** -- the dual KVL pattern. Partially landed.

The author writes `connect a.in to b.out;` in SysML; the runtime emits the conservation obligations behind the scenes. There is no `assert constraint` in the model that says "current in equals current out" -- the runtime *adds* that assertion when it sees the topology. The public surface of this analysis lives in `physics/constraints.rs` and `physics/connection.rs`; the synthesized constraints flow into the same evaluator that ordinary `assert constraint` blocks use, so a violated KCL produces a Fail verdict like any other constraint.

## E.5 DAE solver and bond-graph state-space -- [EXTENSION]

A bond graph with conservation constraints is a *differential-algebraic equation* (DAE), not just an ODE: there are state derivatives *and* algebraic constraints that hold instantaneously. sysml-rs implements:

- **`BondGraphDae`** -- assembles the DAE residual `F(x, x', t) = 0` from the synthesized conservation constraints, the bond-graph storage elements (capacitors, inductors), and the constitutive relations of the resistive elements.
- **`StateVectorMap`** -- names every component of the state vector by ISQ-typed variable so a tick's `x` is human-readable.
- **`StateSpaceMatrices`** -- for linear systems, extracts `(A, B, C, D)` for inspection or analysis.
- **`EnergyBalance`** -- per-tick stored / dissipated / sourced energy reported by `BondGraphDae::compute_energy_balance` for sanity checking; a closed system with no sources should track `dE/dt ≈ -dissipated`.
- **diffsol BDF backend** -- the stiff-DAE integrator. Index-1 DAEs (typical bond-graph output) work directly; higher-index DAEs must be reduced first, which the bond-graph form usually accomplishes by construction.

The decision to build on the diffsol solver crate rather than write a solver from scratch is recorded in the sysml-rs architecture decision records.

## E.6 ODE solvers: RK4, RK45, zero-crossing -- [EXTENSION]

When the model has no algebraic conservation constraints -- pure ODE form -- the runtime drops the DAE machinery and uses one of three explicit integrators:

- **`builtin:ode-rk4`** -- fixed-step classical Runge-Kutta. Cheap, stable for non-stiff systems.
- **`builtin:ode-rk45`** -- adaptive Runge-Kutta-Fehlberg. Auto step-size control; the default for smooth non-stiff dynamics.
- **`builtin:ode-bdf`** -- the diffsol BDF path from E.5, reused for stiff pure-ODE problems.

The runtime auto-selects between them via `detect_stiffness` at session start. You do not author the choice; you author the ODE (Chapter 16 §16.B), and the solver follows. Manual selection is available via `@ToolExecution { toolName = "builtin:ode-rk45" }` on the action def, which becomes spec-faithful selection metadata.

**Zero-crossing detection** (`ode_events.rs`) sits on top of every solver. When a transition guard mentions a state variable -- `accept when temp >= 100.0` -- the runtime watches that variable and locates the crossing instant by bisection within the integration step, then fires the transition with sub-tick precision. This is what makes a thermostat trip cleanly at 100 °C and a bouncing ball bounce at exactly *y = 0*.

## E.7 Hybrid automata: states meet ODEs -- [EXTENSION]

A *hybrid automaton* is a state machine whose states each select a different ODE right-hand side. Coffee-machine boilers, bouncing balls, valves, and clutches are all hybrid: continuous evolution governed by an ODE, with discrete jumps at threshold crossings.

In sysml-rs, the recipe is:

1. Write a state machine with named states (`Heating`, `Idle`, `Falling`, `Rising`).
2. Write one `calc def :> GetDerivative` per state, named after the state.
3. Write transitions whose guards mention state variables (`accept when temp >= 100.0`).
4. The `HybridExecutor` (`sysml-runtime/src/hybrid.rs`) co-locates the SM with the ODE: at each step it asks "which state am I in?", picks the matching derivative calc, integrates, and watches every guard for a zero crossing.

**Dynamic topology** (`ConnectionGraph::disable_edge` / `enable_edge`, `physics/connection.rs:400-451`) extends this: a state can also disconnect or reconnect a connection, modelling breakers, valves, relays, and clutches that physically remove or restore bonds in the bond graph at run time. **GatedExpression** is the corresponding construct on the calc-side: a flow through a gated bond is multiplied by `0.0` or `1.0` depending on a state-machine condition.

Worked snippet (the bouncing ball, condensed from `examples/bouncing-ball/`):

```sysml
state def BallMode {
    state Falling;
    state Rising;
    transition first Falling accept when y <= 0.0 and v < 0.0 then Rising;
    transition first Rising accept when v <= 0.0 then Falling;
}

calc def FallingRhs :> GetDerivative {
    in t : Real; in y : Real; in v : Real;
    return dy_dt = v;
    return dv_dt = -9.81;
}

calc def RisingRhs :> GetDerivative {
    in t : Real; in y : Real; in v : Real;
    return dy_dt = v;
    return dv_dt = -9.81;   // Rising and Falling share gravity; reset of v is in the transition.
}
```

The transition's *effect* (not shown) reverses `v` with a coefficient of restitution. The SM picks `FallingRhs` while `Falling`, `RisingRhs` while `Rising`; the zero-crossing detector locates the floor contact instant; the transition fires; the new state's RHS is integrated.

## E.8 Spec-standard SSR pipeline -- [SPEC] primary, [EXTENSION] for auto-detection

The **State-Space Representation (SSR)** pattern is how SysML v2 models continuous and hybrid dynamics. There are three modelling moves; all three are pure spec:

```sysml
calc def HeaterRhs :> GetDerivative {
    in t : Real; in temp : Real;
    in heaterPower : Real; in ambientTemp : Real;
    attribute heatLossCoeff : Real := 0.2;
    attribute thermalMass : Real := 4180.0;
    return dT_dt = (heaterPower - heatLossCoeff * (temp - ambientTemp))
                   / thermalMass;
}

calc def BrewerReady :> GetOutput {
    in temp : Real;
    return ready : Boolean = temp >= 90.0 and temp <= 96.0;
}

action def BrewerDynamics :> ContinuousStateSpaceDynamics {
    in brewer : Brewer;
    action stateEqs : HeaterRhs {
        in t = simulationTime;
        in temp = brewer.waterTemp;
        in heaterPower = brewer.heaterPower;
        in ambientTemp = 20.0;
    }
}
```

`GetDerivative`, `GetOutput`, and `ContinuousStateSpaceDynamics` are spec-defined patterns from the standard library's `StateSpaceRepresentation` package, so that is the package to import when you specialise them. (`AnalysisTooling`, mentioned below, is a different package: it defines only the `ToolExecution` and `ToolVariable` metadata.) The author specialises them; the runtime auto-detects the specialisation and wires the integrator. A spec-faithful SysML v2 model can be picked up by *any* conformant runtime.

> **What's gone.** Earlier sysml-rs material used metadata annotations (`@ToolVariable { derivative = "..." }`, `@ToolExecution { signal = "..." }`) to declare ODE structure. The non-spec `derivative` and `signal` fields have been removed. The remaining `@ToolExecution { toolName = "builtin:ode-rk45" }` is the spec-standard solver-selection field and is kept. Old models carrying the removed fields should be rewritten using the SSR pattern shown above.

The auto-detection step -- "this calc specialises `GetDerivative`, therefore wire it as the right-hand side of the integrator for the state variable bound to its `temp` parameter" -- is the sysml-rs runtime's interpretation of how the SSR pattern should execute. The pattern is spec; the wiring is sysml-rs.

## E.9 Occurrence and Life -- [SPEC]

The spec's Occurrence model gives every behaviour-bearing element a *life*: a span of time during which it is active. The runtime types are:

- **`Life`** -- the temporal extent of an occurrence. Every behaviour-bearing usage has a `Life`; it begins when the behaviour starts and ends when it finishes.
- **`Snapshot`** -- a value of a state variable at a specific moment within a `Life`.
- **`OccurrenceInstance`** -- a runtime instance of an `Occurrence` declaration; a state machine in `Heating` has one `OccurrenceInstance` per entry into that state.
- **`OccurrenceRegistry`** -- the runtime registry that tracks `Life`s and emits temporal-relation predicates.
- **`HappensDuring` / `HappensBefore`** -- temporal relations between `Life`s, queryable from the runtime.

Source: `crates/lang/sysml-core/src/occurrence.rs`. Standard-library entry points: `Occurrences.kerml`, `OccurrenceFunctions.kerml`.

> **Why this matters for simulation.** A causal trace (Chapter 16 §16.D) is at the bottom a `HappensBefore` walk over `OccurrenceInstance`s. A verdict timeline is a `Life`-indexed projection of a constraint's `Snapshot`s. The Occurrence model is the lifecycle layer everything else hangs off of.

## E.10 Spatial frames -- [SPEC]

The spec's spatial-frame surface lives in `SpatialFrames.kerml` and supplies a typed coordinate-transformation algebra:

- **`CoordinateTransformation`** -- a typed transformation between two frames; composable.
- **`FrameRegistry`** -- runtime registry of declared frames.
- **Spatial functions (14)** -- `PositionOf`, `CurrentPositionOf`, `transform`, `CoordinateFrame`, `BaseFrame`, `RelativeTo`, and the rest.

Source: `crates/lang/sysml-core/src/spatial.rs`.

A model that imports `SpatialFrames::*` can declare poses, attach them to parts, and ask the runtime "where is part X right now in frame F?". The simulation runtime evaluates the transformation chain on demand. Spatial frames are particularly load-bearing for multi-body mechanical systems and any model that needs to switch between body-fixed and inertial coordinates.

## E.11 Performance / Evaluation model -- [SPEC]

`Performances.kerml` defines the spec's performance/evaluation surface -- the abstract "did this part do its job?" layer above raw state. Eight `Evaluation` subtypes ship in the standard library:

- `StatePerformance`, `TransitionPerformance`, `ActionPerformance`, `ConnectionPerformance`, `FlowPerformance`, `OccurrencePerformance`, `RequirementPerformance`, `VerificationPerformance`.

Plus the navigation helpers `allSubstatePerformances`, `allSubtransitionPerformances` for tree-walking a SM's performance record.

Source: `crates/lang/sysml-core/src/occurrence.rs`, since a performance is a kind of occurrence. Standard-library entry points: `Performances.kerml`, `FeatureReferencingPerformances.kerml`, `StatePerformances.kerml`.

The Evaluation surface is what verification cases project onto: `verify_with_simulation` (Chapter 10) walks a `RequirementPerformance` against the timeline, and the four-valued verdict (Pass / Fail / Inconclusive / Error) is the eventual rollup of per-tick `Evaluation` instances.

---

> **Tooling cross-references.** PH001-PH006 diagnostics (the "did you mean ISQ type?" family with quick-fix code action) are tabulated in [Appendix F](appendix-f-diagnostic-codes.md) under the PH prefix. The worked physics examples in `examples/` (bouncing-ball, coulomb-friction, damped-oscillator, dc-motor, digital-filter, espresso-pump-hybrid, espresso-production-cell, oscillator-tuning-study, physics-diagnostics-demo, radiation-cooling, three-phase-ac, valve-gating, zero-crossing-event) are catalogued in [Appendix D §Fixtures](appendix-d-tooling-notes.md). Solver wiring details (RK4 vs RK45 vs BDF auto-selection) live in [Appendix D §Solver auto-selection](appendix-d-tooling-notes.md).
