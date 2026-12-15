# Word search on board — visual cue

## Published worked example

Input: {
  "board": [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"]
  ],
  "word": "ABCCED"
}

Output: "ABCCED" found

## Scene specification

Partition maze board with a six-letter orthogonal word path.

Board rows are ABCE / SFCS / ADEE. Path is A(0,0),B(0,1),C(0,2),C(1,2),E(2,2),D(2,1).

Backtrack through up, down, left, and right neighbors without reusing a cell.

The highlighted path spells ABCCED across six distinct board cells.

## Review

The reviewed views preserve all twelve board letters and the exact six-cell word.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
