# longest-substring — Memory Language room prompt

Setting: Compositor's bench on one side of a traversable near-to-far aisle, with one long tile rail, deep far shelves, and a wall key cabinet within reach.
Anchor: Leo holds a frame around bca after the repeated fourth-letter a moved its left edge beyond the first a; Buffer sets the fifth letter b beside it.
Cast: leo
Data staging: All eight letters of abcabcbb remain visible in one modest row. The frame encloses the second through fourth letters bca after the first a is excluded; the fifth b is next. The longest unique span has length 3.
Impossible moment: The frame's left upright sprang past the first a on its own and a tiny pawl caught in the one-way notches behind it, barring a backward move.
Tone: quiet suspense; one pool of bench-lamp light over the rail and cabinet, the rest of the bench dim, dust still
Complexity cue: O(n)
Wrong turn: test every substring with a fresh set: the quadratic start-at-each-index loop

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the tile bench with the key cabinet above it / Leo holds a glassless frame over exactly b,c,a, the second through fourth tiles, while Buffer touches the unprocessed fifth b / the frame left upright sprang past the first a on its own and its tiny one-way pawl latched behind it / expand right; on a repeat inside the window set left to max(left, lastSeen[character] + 1), update lastSeen, and keep the longest unique length, here 3

Reviewed image keys: memory-scenes/problems/sliding-window/longest-substring/alternate/visual-cue-draft.c075ede8c015.webp
