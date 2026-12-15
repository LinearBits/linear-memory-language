# Rate limiter iterator — visual cue

## Published worked example

Input: burst=2, rate=1 token/s, request step=0.5s; source [1,2,3,4,5]

Output: items 1..5 at [0,0.5,1,2,3] seconds

## Scene specification

Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.

Five source items 1,2,3,4,5 are released at t=0s,0.5s,1s,2s,3s respectively.

Quest monitors the refill gate while Ben feeds source items at half-second request steps.

The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.

## Review

The prior machine scene had no token or timing data. Both reviewed bitmaps show the published burst, rate, source sequence, and five release times.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
