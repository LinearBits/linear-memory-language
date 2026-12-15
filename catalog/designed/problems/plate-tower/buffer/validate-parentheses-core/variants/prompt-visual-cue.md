# Validate parentheses — visual cue

## Published worked example

Input: ([{}])

Output: true

## Scene specification

Sunlit Plate Tower bracket room with a six-tile input row and reverse-order matching stations.

The exact sequence ([{}]) pushes (, [, { then matches {}, [], () in that order, leaving an empty stack.

Three opening bracket tiles are pushed, then each closing bracket removes its matching top.

The nested brackets form three perfectly matched pairs and light the true result.

## Review

The earlier generic scene did not prove the published nested brackets. Both reviewed images show exact six symbols, three match types, and true.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
