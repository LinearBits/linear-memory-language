# Implement stack with min — visual cue

## Published worked example

Input: push 5,3,7,2; Min, Pop, Min

Output: [2,2,3]

## Scene specification

Plate Tower with paired value and running-minimum stacks.

Main stack bottom-to-top is 5,3,7,2; helper minima bottom-to-top are 5,3,3,2. Min=2, Pop=2, then Min=3.

The top 2 leaves both stacks, exposing a helper minimum of 3.

A second blue stack records each depth minimum beside the gold value stack.

## Review

The prior generic stack lacked the published operations. Both reviewed images show correct stack orders and query results [2,2,3].

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
