# Merge K sorted streams in one — visual cue

## Published worked example

Input: A=[1,4,7], B=[2,5,8], C=[3,6,9]

Output: [1,2,3,4,5,6,7,8,9]

## Scene specification

Trophy sorting room with three labeled source lanes, one current-head heap, and an output ribbon.

Source A is 1,4,7; B is 2,5,8; C is 3,6,9. After popping 1, current heap heads are A4,B2,C3.

Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.

Only one trophy head per lane enters the heap, yet the complete ribbon becomes 1 through 9 in sorted order.

## Review

The prior scene had a mixture of unrelated trophy values and no sorted streams. Both reviewed bitmaps show exact A/B/C lanes, replacement head A4, and output 1..9.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
