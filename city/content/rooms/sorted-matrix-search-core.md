# sorted-matrix-search-core — Memory Language room prompt

Setting: Sorted matrix staircase with four visited cells and the found coordinate.
Anchor: Compare the key against one current cell and discard a row or column.
Cast: tya, ben
Data staging: Start top right at 11, move down to 22, down to 30, then left to 29 at zero-based coordinate (2,2).
Impossible moment: The two downward decisions and final left decision find 29 without inspecting unrelated cells.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m+n)
Wrong turn: Binary-search every row — a log factor the corner start never needed, since one comparison there deletes a whole line.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Sorted matrix staircase with four visited cells and the found coordinate. / Compare the key against one current cell and discard a row or column. / The two downward decisions and final left decision find 29 without inspecting unrelated cells. / from the top right, move down on a smaller value and left on a larger value

Reviewed image keys: memory-scenes/problems/matrices/search-a-sorted-matrix/extended.0483a61688e0.webp
