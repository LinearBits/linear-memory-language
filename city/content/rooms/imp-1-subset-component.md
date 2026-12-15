# imp-1-subset-component — Memory Language room prompt

Setting: Pantry bin run whose floor opens into two branching tunnel mouths; a small joined table stands alongside.
Anchor: Halfway into the left tunnel mouth, pickaxe mid-swing, a floor basket at the finished branch end, the right mouth still open.
Cast: bruno, tya
Data staging: Room data d=[2,5,9]: jar 2 has bit 1 only (0010), jar 5 has bits 0 and 2 (0101), jar 9 has bits 0 and 3 (1001). For subsets of [5,9], component counts are {}→64, {5}→63, {9}→63, {5,9}→62, totaling 252. Including or excluding singleton-bit 2 doubles this to 504.
Impossible moment: Both of Badger's tunnel mouths show the same pantry beyond — one bin dark in one, lit in the other.
Tone: hushed wonder; Cool dimness; the lit bin inside the right tunnel mouth is the room's only source, the air dead still.
Complexity cue: O(2ⁿ · 64²)
Wrong turn: Enumerating subsets of every value, including the ones with fewer than two set bits that can join nothing.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the pantry bin run whose floor opens into two branching tunnels / a miner badger in one branching tunnel, a big man pushing two tables into one beside the run / both tunnel mouths showing the same pantry, one bin dark in one view and lit in the other / subset branches for 5 and 9 give 64+63+63+62=252; choosing or omitting 2 does not change unions, so the answer is 504

Reviewed image keys: memory-scenes/problems/graphs/imp-1-subset-component.3c3830974ae1.webp, memory-scenes/problems/graphs/imp-1-subset-component/extended.07e9bf83a4a4.webp
