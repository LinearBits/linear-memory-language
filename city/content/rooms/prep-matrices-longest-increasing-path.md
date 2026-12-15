# prep-matrices-longest-increasing-path — Memory Language room prompt

Setting: Partition maze with a four-cell strictly increasing route.
Anchor: Memoize each cell’s best strictly increasing continuation.
Cast: tya, prof-quest
Data staging: Rows are 9 9 4 / 6 6 8 / 2 1 1. The orthogonal path 1 at (2,1) to 2 at (2,0) to 6 at (1,0) to 9 at (0,0) has length 4.
Impossible moment: The highlighted route uses four distinct values and no equal-value step.
Tone: hushed wonder; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n)
Wrong turn: Recompute the path from every start cell every time — exponential re-walking of answers the shelf of jars already holds.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Partition maze with a four-cell strictly increasing route. / Memoize each cell’s best strictly increasing continuation. / The highlighted route uses four distinct values and no equal-value step. / DFS plus memoization returns one plus the best larger-neighbor path

Reviewed image keys: memory-scenes/problems/matrices/longest-increasing-path/visual-cue.56891c384933.webp
