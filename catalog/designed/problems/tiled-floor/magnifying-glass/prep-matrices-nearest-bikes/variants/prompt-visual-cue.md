# Nearest bikes — visual cue

## Published worked example

Input: {
  "grid": ["....", ".Y..", "...X", "X..."]
}

Output: nearest = 3

## Scene specification

Tiled floor with a person and two equally near bikes.

Y is at (1,1), bikes X at (2,3) and (3,0). Both Manhattan distances are 3, so the minimum is 3.

Measure orthogonal steps to each bike and retain the minimum distance.

Two separate three-step routes make the tie visible on the exact four-by-four board.

## Review

The reviewed views preserve the exact Y and X positions and show two distance-three routes.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
