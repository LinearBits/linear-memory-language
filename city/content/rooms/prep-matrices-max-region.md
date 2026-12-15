# prep-matrices-max-region — Memory Language room prompt

Setting: Partition maze with a six-cell eight-connected green region.
Anchor: Flood all eight neighboring directions to size each region.
Cast: h
Data staging: Rows are 1100 / 0110 / 0010 / 1001. Six connected ones occupy (0,0),(0,1),(1,1),(1,2),(2,2),(3,3); (3,0) is isolated.
Impossible moment: The diagonal connection from (2,2) to (3,3) makes the large region size six.
Tone: hushed wonder; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n)
Wrong turn: Count only the four side neighbours — the diagonal corner tiles belong to the same region.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Partition maze with a six-cell eight-connected green region. / Flood all eight neighboring directions to size each region. / The diagonal connection from (2,2) to (3,3) makes the large region size six. / mark every visited one through eight-neighbor DFS and take the largest component size

Reviewed image keys: memory-scenes/problems/matrices/max-region/alternate/v2.245d80e6620d.webp
