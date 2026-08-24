// 10 — Anonymous scratch view.
//
// Asserts: a view usage with no dedicated view def renders as whatever
// its typing view definition prescribes (here InterconnectionView, from
// the standard library). This is the spec-faithful replacement for
// "right-click → show as IBD" — the author types a one-line scratch
// view, the editor renders it, and the artifact produced is a real
// `view` usage the author can rename and keep.
//
// Anonymous-view-usage form is in ch13 "Anonymous view usages".

package Demo {
    part def Module;
    part def Bus;

    part def Computer {
        part cpu : Module;
        part gpu : Module;
        part bus : Bus;
    }
}

package Views {
    import Demo::*;
    import StandardViewDefinitions::*;

    view scratch : InterconnectionView {
        expose Computer;
    }
}
