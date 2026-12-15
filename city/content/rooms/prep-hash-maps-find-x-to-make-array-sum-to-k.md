# prep-hash-maps-find-x-to-make-array-sum-to-k — Memory Language room prompt

Setting: Brick pantry: a bin run of pebble piles, a tall grooved post with a sliding cap-bar, a balance scale at the end.
Anchor: H sets the cap bar at 3 over four source bins while Bruno verifies 1+2+3+3=9 and cap 2 gives only 7.
Cast: h, bruno
Data staging: Input [1,2,5,8], target K=9. At cap x=3, capped values [1,2,3,3] sum to 9; cap x=2 gives [1,2,2,2] sum 7. The smallest cap reaching at least 9 is x=3.
Impossible moment: Exactly the excess above cap 3 floats out of the 5 and 8 bins, leaving visible capped amounts 3 and 3 beneath the bar.
Tone: quiet suspense; One low lamp pool over the post and scale, long shadows up the brick, frost breath hanging in the air.
Complexity cue: O(n log n)
Wrong turn: Try every x from the smallest value upward, recomputing the capped sum each time.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the brick pantry with a grooved post and a balance scale / the tallest man with his hand on a frosted cap-bar at the post's middle / pebbles above the bar floating weightless, rising with it / capped sum rises with x — binary-search x; if cappedSum(mid) >= target, hi = mid

Reviewed image keys: memory-scenes/problems/hash-maps/find-x-to-make-array-sum-to-k/alternate/v2.44b1c2e528c7.webp
