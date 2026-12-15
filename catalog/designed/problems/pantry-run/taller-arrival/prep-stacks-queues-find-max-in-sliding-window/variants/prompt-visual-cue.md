# Find max in sliding window — visual cue

## Published worked example

Input: [1,3,-1,-3,5,3], k=3

Output: [3,3,5,5]

## Scene specification

Pantry window room with a six-tile input shelf and four separate three-tile trays.

Input indices 0..5 hold 1,3,-1,-3,5,3; the four windows [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3] have maxima 3,3,5,5.

The four window trays each identify their own largest value.

Overlapping source ranges become four separate trays so no block belongs to an incorrect window.

## Review

The prior art did not prove the published negatives and windows. A draft with misleading window outlines was rejected; both approved images show exact groups and maxima.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
