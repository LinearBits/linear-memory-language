# imp-0-07-shortest-distance-from-all-buildings — Memory Language room prompt

Setting: Cool tiled cellar with the staged three-row, five-column grid raised as one countable floor board.
Anchor: Standing beside the grid, showing the separate BFS distances 3, 3, and 1 adding to 7 at the center empty tile.
Cast: dex
Data staging: The room grid is exactly 3×5: top row [1,0,2,0,1], middle [0,0,0,0,0], bottom [0,0,1,0,0]. Buildings are at (0,0),(0,4),(2,2); sole obstacle at (0,2). The empty cell (1,2) has distances 3+3+1=7 and is the minimum total; output 7.
Impossible moment: The center empty tile's measuring cup fills itself in three steps of 3, 3, and 1, then glows with total 7.
Tone: steady craft; Even cool wash from beside the door, damp air, faint steam rising off the crate tops.
Complexity cue: O(B·m·n)
Wrong turn: One combined sweep out from all buildings at once, which hides the cells some building can never reach.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the tiled cellar with an exact three-by-five example grid / Gigabyte and Dex point to the center empty tile between three building crates / one measuring cup adds 3+3+1 and shines with total 7 / run BFS separately from all three buildings, sum distances on empty tiles, and choose empty cell (1,2) with minimum total 7

Reviewed image keys: memory-scenes/problems/graphs/imp-0-07-shortest-distance-from-all-buildings.d30518aab24c.webp, memory-scenes/problems/graphs/imp-0-07-shortest-distance-from-all-buildings/extended.fcee079bff64.webp
