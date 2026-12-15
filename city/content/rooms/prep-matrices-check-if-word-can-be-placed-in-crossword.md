# prep-matrices-check-if-word-can-be-placed-in-crossword — Memory Language room prompt

Setting: Crossword grid with blocked corners and the word abc fitting the middle row.
Anchor: Check a three-cell horizontal slot bounded by the board edges and matching the existing c.
Cast: h, dex
Data staging: The 3x3 board has row 0 # space space, row 1 space space c, row 2 space space #. abc occupies row 1 left to right.
Impossible moment: The fixed c at (1,2) completes the only displayed abc placement.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(m·n)
Wrong turn: Try the word at every offset in every row and column, instead of only inside wall-bounded runs of exactly its length.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Crossword grid with blocked corners and the word abc fitting the middle row. / Check a three-cell horizontal slot bounded by the board edges and matching the existing c. / The fixed c at (1,2) completes the only displayed abc placement. / scan bounded length-three slots and accept blanks or matching fixed letters

Reviewed image keys: memory-scenes/problems/matrices/check-if-word-can-be-placed-in-crossword/extended.18f9e9be3b7c.webp
