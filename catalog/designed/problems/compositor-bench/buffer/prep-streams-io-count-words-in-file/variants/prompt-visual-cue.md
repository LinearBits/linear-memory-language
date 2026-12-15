# Count words in file — visual cue

## Published worked example

Input: hello world foo

Output: 3

## Scene specification

File-scanning compositor room with one three-word page, a token conveyor, a counter, and an EOF gate.

Input page reads exactly hello world foo; three token cards read hello, world, foo; counter reads 3.

Buffer separates the three words while Ness points to the token cards and the clean EOF gate.

Each scanned word becomes one card and advances the counter; whitespace leaves no card.

## Review

The prior generic letter scene did not display the published text or count. Both reviewed bitmaps show exactly three words and counter 3.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
