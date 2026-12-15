# File line iterator — visual cue

## Published worked example

Input: file content "alpha\nbeta\ngamma"

Output: ["alpha","beta","gamma"]

## Scene specification

Warm file-reading conveyor room with one page, a parked-line buffer, and a returned-line tray.

The input page contains exactly alpha, beta, gamma on three successive lines; the final tray holds [alpha,beta,gamma] in that order.

Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.

Both hasNext() arrows converge on one transparent alpha buffer while beta and gamma wait on the conveyor.

## Review

The prior generic parcel scene did not show the published three-line input or the repeatable hasNext() contract. Both reviewed bitmaps show the same parked alpha and final alpha,beta,gamma order.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
