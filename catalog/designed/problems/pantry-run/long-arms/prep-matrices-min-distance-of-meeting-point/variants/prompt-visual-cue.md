# Min distance of meeting point — visual cue

## Published worked example

Input: {
  "grid": [
    [1, 0, 0],
    [0, 0, 1],
    [0, 1, 0]
  ]
}

Output: min distance = 4

## Scene specification

Pantry meeting grid with three people and a median meeting point.

People stand at (0,0),(1,2),(2,1). The median row and column meet at (1,1); Manhattan distances are 2,1,1 for total 4.

Choose coordinate medians separately and sum each person’s distance.

Three color-coded routes converge at the center without changing its original 0.

## Review

The reviewed views preserve the exact three people, center meeting point, and 2+1+1=4.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
