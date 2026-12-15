# Find moving average in sliding window — visual cue

## Published worked example

Input: k=3; [1,10,3,5]

Output: [1,5.5,4.667,6]

## Scene specification

Conveyor workshop with four arrival stations and a queue limited to three items.

Queues after each arrival are [1], [1,10], [1,10,3], [10,3,5]; their displayed averages are 1,5.5,4.667,6.

The oldest value 1 leaves before value 5 joins the last queue.

Four queue snapshots show the window filling, then evicting its oldest item.

## Review

The earlier generic moving-window picture omitted the exact four queues. Both reviewed images show all values, eviction, and published averages.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
