# prep-matrices-word-search-on-board — Memory Language room prompt

Setting: Partition maze board with a six-letter orthogonal word path.
Anchor: Backtrack through up, down, left, and right neighbors without reusing a cell.
Cast: ness, link
Data staging: Board rows are ABCE / SFCS / ADEE. Path is A(0,0),B(0,1),C(0,2),C(1,2),E(2,2),D(2,1).
Impossible moment: The highlighted path spells ABCCED across six distinct board cells.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n·4^s)
Wrong turn: Copy the visited board for every branch — one shared board, marked going in and unmarked coming out, is enough.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Partition maze board with a six-letter orthogonal word path. / Backtrack through up, down, left, and right neighbors without reusing a cell. / The highlighted path spells ABCCED across six distinct board cells. / DFS each starting cell, marking and restoring visited cells while matching the next letter

Reviewed image keys: memory-scenes/problems/matrices/word-search-on-board.d5004e34742e.webp, memory-scenes/problems/matrices/word-search-on-board/alternate/v2.500feefbc2e1.webp
