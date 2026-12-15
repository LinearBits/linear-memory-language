# prep-matrices-find-path-between-cells — Memory Language room prompt

Setting: Partition maze with a seven-cell orthogonal route through open zero tiles.
Anchor: Walk only open 0 cells in four directions and mark visited positions.
Cast: leo, h
Data staging: Rows are 0010 / 1010 / 0000 / 0110. The route is (0,0),(0,1),(1,1),(2,1),(2,2),(2,3),(3,3).
Impossible moment: The route crosses seven cells and never enters a blocked 1 tile.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n)
Wrong turn: Walk the four directions without marking cells visited and the recursion simply steps back the way it came, forever.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Partition maze with a seven-cell orthogonal route through open zero tiles. / Walk only open 0 cells in four directions and mark visited positions. / The route crosses seven cells and never enters a blocked 1 tile. / DFS or BFS over open orthogonal neighbors reaches the destination

Reviewed image keys: memory-scenes/problems/matrices/find-path-between-cells/alternate/v2.747a7f9b85aa.webp
