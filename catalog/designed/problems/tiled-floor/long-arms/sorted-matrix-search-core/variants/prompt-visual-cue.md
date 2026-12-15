# Search a sorted matrix — visual cue

## Published worked example

Input: {
  "mat": [
    [1, 4, 7, 11],
    [8, 9, 16, 22],
    [10, 13, 29, 30],
    [21, 27, 33, 34]
  ],
  "key": 29
}

Output: [2,2]

## Scene specification

Sorted matrix staircase with four visited cells and the found coordinate.

Start top right at 11, move down to 22, down to 30, then left to 29 at zero-based coordinate (2,2).

Compare the key against one current cell and discard a row or column.

The two downward decisions and final left decision find 29 without inspecting unrelated cells.

## Review

The reviewed views show every grid number, the exact 11,22,30,29 path, and output [2,2].

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
