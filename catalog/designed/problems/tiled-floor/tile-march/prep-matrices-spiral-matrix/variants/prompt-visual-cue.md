# Spiral Matrix — visual cue

## Published worked example

Input: {
  "matrix": [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]
}

Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]

## Scene specification

Second spatial view of the same exact three-by-three spiral.

Rows 123 / 456 / 789 yield spiral order 1,2,3,6,9,8,7,4,5.

Traverse the clockwise outer ring before the center 5.

Two distinct room framings preserve the same nine-cell spiral.

## Review

The reviewed views preserve all nine input values and exact output order.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
