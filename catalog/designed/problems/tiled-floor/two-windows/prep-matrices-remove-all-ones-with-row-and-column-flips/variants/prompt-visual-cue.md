# Remove All Ones With Row and Column Flips — visual cue

## Published worked example

Input: [[0,1,0],[1,0,1],[0,1,0]] → true

Output: true (clearable)

## Scene specification

Three-panel tiled floor demonstrating a middle-row and middle-column flip.

Input rows 010 / 101 / 010. Flip zero-based row 1 to get 010 / 010 / 010; flip zero-based column 1 to get all zeros.

Invert the middle row, then the middle column, checking every intermediate cell.

A cross-shaped pattern disappears in two exact flips.

## Review

A draft with one-based labels conflicting with row 1 was rejected. The approved views use correct zero-based labels and all three matrices.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
