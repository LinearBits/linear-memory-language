# Trapping Rain Water — visual cue

## Published worked example

Input: [4,2,0,3,2,5]

Output: 9

## Scene specification

Rainy pantry basin with six indexed columns and a height-four waterline.

Heights by index are 0:4,1:2,2:0,3:3,4:2,5:5; trapped water by index is 0,2,4,1,2,0, total 9.

Water fills the interior troughs up to the limiting left wall at height four.

Four interior water-depth markers show 2,4,1,2, with no water over outer walls.

## Review

The old image did not contain the published heights. Both reviewed images show exact column heights and water amounts totaling 9.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
