# prep-arrays-find-duplicate-and-missing — Memory Language room prompt

Setting: Deep galley pantry with a low worktable on the walkable route, far shelves, and eight toggle levers on a pale birch right-wall board.
Anchor: Dex flips one plain bit lever; a two-channel gate separates the unmatched 3 and 2 after equal expected and actual values cancel.
Cast: dex
Data staging: Back expected cubbies read [1,2,3,4], with no jar in the 3 cubby. Front actual jars read [1,2,2,4], both 2 jars visible. The left candidate bowl holds 3; the right holds 2. Scanning the actual jars confirms [duplicate, missing] = [2,3].
Impossible moment: The plain lever rocks the table gate; matched 1, one 2, and 4 cancel across the rows while a wooden 3 and glass 2 remain in opposite bowls.
Tone: steady craft; Warm practical pantry light reaches the worktable from above and deeper in the room; all eight switches remain unlit.
Complexity cue: O(n)
Wrong turn: Build a second n-slot counting tray to find the duplicate and missing value; it spends O(n) auxiliary space instead of O(1).

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep galley pantry with two four-position number rows and eight plain toggles on the wall / Dex, the wild-haired wizard, holds one unlit lever with his eyes on it / one lever rocks a two-channel gate and leaves 3 and 2 in opposite bowls beneath matching expected and actual rows / XOR [1,2,3,4] with [1,2,2,4] to get 2^3; its lowest set bit splits odd and even numbers, leaving candidate 3 in the odd bucket and 2 in the even bucket; scan the actual array to confirm 2 occurs twice and return [2,3]

Reviewed image keys: memory-scenes/problems/arrays/find-duplicate-and-missing/alternate/visual-cue-draft.925e5fcd6702.webp
