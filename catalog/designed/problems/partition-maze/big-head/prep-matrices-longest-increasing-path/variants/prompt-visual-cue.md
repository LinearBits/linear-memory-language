# Longest increasing path — visual cue

## Published worked example

Input: [[9,9,4],[6,6,8],[2,1,1]]

Output: length 4

## Scene specification

Partition maze with a four-cell strictly increasing route.

Rows are 9 9 4 / 6 6 8 / 2 1 1. The orthogonal path 1 at (2,1) to 2 at (2,0) to 6 at (1,0) to 9 at (0,0) has length 4.

Memoize each cell’s best strictly increasing continuation.

The highlighted route uses four distinct values and no equal-value step.

## Review

The reviewed views preserve all nine values and the valid length-four route.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
