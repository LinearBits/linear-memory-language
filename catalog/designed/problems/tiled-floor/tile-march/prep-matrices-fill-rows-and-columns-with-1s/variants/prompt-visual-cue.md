# Fill rows and columns with 1s — visual cue

## Published worked example

Input: {
  "mat": [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ]
}

Output: [[0,1,0],[1,1,1],[0,1,0]]

## Scene specification

Before-and-after tiled floor centered on the only original one.

The sole original 1 at (1,1) fills its row and column, creating rows 010 / 111 / 010.

Mark row 1 and column 1 from the original matrix, then write the cross-shaped result.

A single center seed becomes five ones without filling the four corners.

## Review

The reviewed views keep the center seed and exact cross-shaped output.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
