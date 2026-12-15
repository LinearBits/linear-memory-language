# Max region — visual cue

## Published worked example

Input: {
  "mat": [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 1, 0],
    [1, 0, 0, 1]
  ]
}

Output: max region = 6

## Scene specification

Partition maze with a six-cell eight-connected green region.

Rows are 1100 / 0110 / 0010 / 1001. Six connected ones occupy (0,0),(0,1),(1,1),(1,2),(2,2),(3,3); (3,0) is isolated.

Flood all eight neighboring directions to size each region.

The diagonal connection from (2,2) to (3,3) makes the large region size six.

## Review

The reviewed views show all sixteen original bits and correctly count six green cells.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
