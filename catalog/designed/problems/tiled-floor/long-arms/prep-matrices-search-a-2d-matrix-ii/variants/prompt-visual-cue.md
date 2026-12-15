# Search a 2D Matrix II — visual cue

## Published worked example

Input: {
  "matrix": [
    [1, 4, 7, 11],
    [2, 5, 8, 12],
    [3, 6, 9, 16],
    [10, 13, 14, 17]
  ],
  "target": 5
}

Output: true (found)

## Scene specification

Tiled-floor sorted matrix with a four-comparison stair path.

Start top right at 11; 11>5 move left to 7; 7>5 move left to 4; 4<5 move down to 5 and succeed.

Eliminate a column or row after each comparison while retaining sortedness.

The path makes the top-right 11 to target 5 staircase exact.

## Review

A draft used decimal-looking step labels and was rejected. The approved views preserve all sixteen digits and the 11,7,4,5 path.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
