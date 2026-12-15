# Check if Word Can Be Placed In Crossword — visual cue

## Published worked example

Input: {
  "board": ["#  ", "  c", "  #"],
  "word": "abc"
}

Output: true (placeable)

## Scene specification

Crossword grid with blocked corners and the word abc fitting the middle row.

The 3x3 board has row 0 # space space, row 1 space space c, row 2 space space #. abc occupies row 1 left to right.

Check a three-cell horizontal slot bounded by the board edges and matching the existing c.

The fixed c at (1,2) completes the only displayed abc placement.

## Review

The reviewed views preserve each block and the existing c while placing abc in row 1.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
