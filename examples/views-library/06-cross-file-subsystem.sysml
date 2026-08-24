// 06b — Subsystem package referenced from 06-cross-file-expose.sysml.
//
// This file is the second half of the cross-file expose fixture.
// Load both files together (workspace mode) for the expose in
// 06-cross-file-expose.sysml to resolve.

package Subsystem {
    part def Compressor;
    part def Pump {
        part inlet : Compressor;
    }
    part def Tank;
}
