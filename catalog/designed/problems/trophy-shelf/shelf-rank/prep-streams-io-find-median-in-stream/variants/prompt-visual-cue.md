# Find median in stream — visual cue

## Published worked example

Input: [1,2,3,4,5]

Output: [1,1.5,2,2.5,3]

## Scene specification

Trophy room with a low/high seesaw and five sorted-prefix median panels.

The stream 1,2,3,4,5 yields median 1; then 1.5; then 2; then 2.5; then 3.

Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.

Five successive middle highlights step through one or two center values and produce exactly 1,1.5,2,2.5,3.

## Review

The prior trophy scene had unrelated values and no running medians. Both reviewed bitmaps show all five correct prefixes and medians.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
