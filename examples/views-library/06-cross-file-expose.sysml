// 06a — Cross-file expose, view side.
//
// Asserts: `expose Subsystem::*` resolves through the workspace graph.
// The Subsystem package lives in a sibling file (06-cross-file-subsystem.sysml).
// Loading just this file should fail to resolve; loading both via
// workspace mode should succeed.

package Views {
    import Subsystem::*;
    import StandardViewDefinitions::*;

    view def SubsystemOverview :> BrowserView;

    view subsystemOverview : SubsystemOverview {
        expose Subsystem::*;
    }
}
