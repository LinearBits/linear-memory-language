# Battleships in a Board — visual cue

## Published worked example

Input: {
  "board": [
    ["X", ".", ".", "X"],
    [".", ".", ".", "X"],
    [".", ".", ".", "X"]
  ]
}

Output: 2 battleships

## Scene specification

Tiled-floor naval board with one isolated X and one vertical three-cell ship.

Rows are X..X, ...X, ...X. The X at (0,0) is one ship; (0,3),(1,3),(2,3) form the second ship.

Count each ship once at its top-left starting cell, with no neighboring X above or left.

The single X and vertical ship are spatially separated on the exact published board.

## Review

The former board did not prove the example. Both reviewed views preserve the exact X positions and result 2.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
