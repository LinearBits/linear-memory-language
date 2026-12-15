# imp-44-word-search — Memory Language room prompt

Setting: A cellar of lettered floor tiles under waist-high partitions, one entrance, dead ends visible from the door.
Anchor: Trenching tile to adjacent tile to the bottom of one corridor, pickaxe mid-swing into the next lit tile, a chalk X on the abandoned corridor's panel.
Cast: prof-quest, h
Data staging: Exact 3×4 board rows ABCE / SFCS / ADEE. The word ABCCED follows cells (0,0)→(0,1)→(0,2)→(1,2)→(2,2)→(2,1), so answer true.
Impossible moment: The final D tile sits beside E at the end of the bent ABCCED route, reached only by an orthogonal step.
Tone: quiet suspense; Pools of headlamp light in a dim cellar, corridors beyond unlit, dust hanging in the beam.
Complexity cue: O(m·n·3^L)
Wrong turn: Enumerate every path on the board first and only then check whether it spells the word.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the lettered maze floor under low partitions / a miner badger trenching one corridor, an explorer coming back empty-handed out of another / a headlamp beam bending round a corner to reach the last tile / DFS from each cell: mark the tile, recurse on the four neighbours, restore it on the way out

Reviewed image keys: memory-scenes/problems/backtracking/word-search.503001f13195.webp, memory-scenes/problems/backtracking/word-search/extended.1ca2df495968.webp
