# Longest Line of Consecutive One in Matrix — visual cue

## Published worked example

Input: {
  "mat": [
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [0, 0, 0, 1]
  ]
}

Output: longest line = 3

## Scene specification

Tiled-floor 3x4 grid with a highlighted diagonal of three ones.

Rows are 0 1 1 0 / 0 1 1 0 / 0 0 0 1. The diagonal (0,1),(1,2),(2,3) has length 3.

Track horizontal, vertical, and both diagonal one-run lengths by cell.

The longest diagonal crosses three exact one cells and is longer than the other shown runs.

## Review

The reviewed views show the exact twelve-cell grid and diagonal length 3.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
