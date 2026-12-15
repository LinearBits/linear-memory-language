# prep-streams-io-rate-limiter-iterator — Memory Language room prompt

Setting: Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.
Anchor: Quest monitors the refill gate while Ben feeds source items at half-second request steps.
Cast: prof-quest, ben
Data staging: Five source items 1,2,3,4,5 are released at t=0s,0.5s,1s,2s,3s respectively.
Impossible moment: The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(1) per item
Wrong turn: Sleep a fixed gap between items — bursts are thrown away and the true rate drifts.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor. / Quest monitors the refill gate while Ben feeds source items at half-second request steps. / The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s. / tokens=min(2,tokens+elapsed*1); wait for >=1 token, spend one, release the next item at 0,0.5,1,2,3 seconds

Reviewed image keys: memory-scenes/problems/streams-io/rate-limiter-iterator/extended.1314282daf97.webp
