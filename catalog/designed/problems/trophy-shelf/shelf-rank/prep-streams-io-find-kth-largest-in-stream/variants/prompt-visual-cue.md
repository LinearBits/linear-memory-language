# Find Kth largest in stream — visual cue

## Published worked example

Input: k=3; init=[4,5]; add [8,2,9]

Output: [4,4,5]

## Scene specification

Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.

After 8 the retained values are 4,5,8 and answer 4; after 2 they remain 4,5,8 and answer 4; after 9 they are 5,8,9 and answer 5.

Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.

The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.

## Review

The prior trophies did not match the stream. A generated variant also misleadingly aimed 9 at discard; it was rejected. Both approved bitmaps keep 9, discard 4, and show [4,4,5].

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
