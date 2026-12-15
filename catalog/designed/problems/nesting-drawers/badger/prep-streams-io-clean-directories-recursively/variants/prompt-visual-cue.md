# Clean directories recursively — visual cue

## Published worked example

Input: root/a/b empty; root/keep/data.txt present

Output: [root/keep/,root/keep/data.txt]

## Scene specification

Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.

Before: root/a/b is empty and root/keep/data.txt is nonempty. After: b and a are gone; root/keep/ and root/keep/data.txt remain.

Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.

The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.

## Review

The prior drawers did not identify the published root/a/b and keep/data.txt case. Both reviewed bitmaps show the two postorder removals and exact surviving paths.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
