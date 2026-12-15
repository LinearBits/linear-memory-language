# prep-matrices-battleships-in-a-board — Memory Language room prompt

Setting: Tiled-floor naval board with one isolated X and one vertical three-cell ship.
Anchor: Count each ship once at its top-left starting cell, with no neighboring X above or left.
Cast: bruno, leo
Data staging: Rows are X..X, ...X, ...X. The X at (0,0) is one ship; (0,3),(1,3),(2,3) form the second ship.
Impossible moment: The single X and vertical ship are spatially separated on the exact staged board.
Tone: steady craft; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n)
Wrong turn: Flood-fill every X to count components — a visited grid and a whole traversal for something one corner test settles in place.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Tiled-floor naval board with one isolated X and one vertical three-cell ship. / Count each ship once at its top-left starting cell, with no neighboring X above or left. / The single X and vertical ship are spatially separated on the exact staged board. / count a ship only when the current X has no X above or to its left

Reviewed image keys: memory-scenes/problems/matrices/battleships-in-a-board/extended.eb8d3e846719.webp
