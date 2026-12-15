# Buildings With an Ocean View — visual cue

## Published worked example

Input: [4,2,3,1]

Output: [0,2,3]

## Scene specification

Ocean-facing pantry terrace with four index-and-height plaques and the ocean on the right.

Building heights by index are 0:4, 1:2, 2:3, 3:1. Indices 0,2,3 see the ocean; index 1 is blocked by height 3.

A right-to-left scan keeps the taller visible buildings and rejects only index 1.

The 2-height building is hidden behind the 3-height building toward the ocean.

## Review

The old skyline did not display the published array. Both reviewed images label all four indices and heights and show exactly [0,2,3].

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
