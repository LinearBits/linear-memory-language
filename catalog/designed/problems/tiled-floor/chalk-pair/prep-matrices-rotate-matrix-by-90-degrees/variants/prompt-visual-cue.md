# Rotate matrix by 90 degrees — visual cue

## Published worked example

Input: {
  "mat": [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
  ]
}

Output: [[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]]

## Scene specification

Paired four-by-four floor grids connected by a clockwise quarter-turn.

The original rows 1..4 / 5..8 / 9..12 / 13..16 rotate to rows 13,9,5,1 / 14,10,6,2 / 15,11,7,3 / 16,12,8,4.

Transpose then reverse each row, or map (r,c) to (c,n-1-r).

Sixteen values retain identity while each moves to its exact rotated cell.

## Review

Both reviewed grids preserve all sixteen input values and the exact clockwise output.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
