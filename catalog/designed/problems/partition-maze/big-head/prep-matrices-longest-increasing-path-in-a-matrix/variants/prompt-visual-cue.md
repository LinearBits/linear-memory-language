# Longest Increasing Path in a Matrix — visual cue

## Published worked example

Input: [[9,9,4],[6,6,8],[2,1,1]] → 4

Output: longest path = 4

## Scene specification

Partition maze with the same length-four path shown from a second spatial angle.

Rows are 9 9 4 / 6 6 8 / 2 1 1. The increasing route is 1(2,1),2(2,0),6(1,0),9(0,0).

Follow increasing neighbors only and cache a solved cell length.

The final route and length stay fixed as the room framing expands.

## Review

Two earlier drafts with wrong memo labels or a reversed arrow were rejected. The approved views show 1 to 2 to 6 to 9.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, and output before approval.
