# Shortest Path in Binary Matrix — visual cue

## Published worked example

Input: {
  "grid": [
    [0, 0, 0],
    [1, 1, 0],
    [1, 1, 0]
  ]
}

Output: 4 cells

## Scene specification

Partition maze showing a shortest four-cell route through zeros.

Rows are 000 / 110 / 110. The eight-direction route is (0,0),(0,1),(1,2),(2,2), four cells.

BFS reaches the destination by one legal diagonal after the top-row move.

The four highlighted zero cells prove the reported path length.

## Review

The reviewed views preserve all nine bits and the exact legal four-cell route.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
