# Find path between cells — visual cue

## Published worked example

Input: {
  "mat": [
    [0, 0, 1, 0],
    [1, 0, 1, 0],
    [0, 0, 0, 0],
    [0, 1, 1, 0]
  ],
  "sx": 0,
  "sy": 0,
  "dx": 3,
  "dy": 3
}

Output: [[0,0],[0,1],[1,1],[2,1],[2,2],[2,3],[3,3]]

## Scene specification

Partition maze with a seven-cell orthogonal route through open zero tiles.

Rows are 0010 / 1010 / 0000 / 0110. The route is (0,0),(0,1),(1,1),(2,1),(2,2),(2,3),(3,3).

Walk only open 0 cells in four directions and mark visited positions.

The route crosses seven cells and never enters a blocked 1 tile.

## Review

The reviewed views show the exact grid and a valid seven-cell open path.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
