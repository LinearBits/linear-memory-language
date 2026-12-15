# Diagonal Traverse — visual cue

## Published worked example

Input: [[1,2,3],[4,5,6],[7,8,9]]

Output: [1,2,4,7,5,3,6,8,9]

## Scene specification

Nine-tile floor with diagonal bands and a numbered output ribbon.

The exact 3x3 grid 1 2 3 / 4 5 6 / 7 8 9 traverses diagonals as 1; 2,4; 7,5,3; 6,8; 9.

Visit cells by diagonal index and alternate the direction of each band.

The output ribbon makes the alternating diagonal order visible against the unchanged grid.

## Review

The reviewed views show all nine original cells and the exact nine-value output.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
