# Print matrix in spiral order — visual cue

## Published worked example

Input: {
  "mat": [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]
}

Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]

## Scene specification

Nine-tile floor with clockwise perimeter arrows and a center finish.

Rows are 1 2 3 / 4 5 6 / 7 8 9. The clockwise spiral visits 1,2,3,6,9,8,7,4,5.

Peel the top, right, bottom, and left boundaries, then take the center.

The perimeter wraps once around the single remaining center tile 5.

## Review

The reviewed views preserve exact grid positions and all nine output entries in spiral order.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
