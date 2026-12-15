# prep-strings-longest-substring-with-unique — Memory Language room prompt

Setting: Brick-walled print shop: the tile rail on the bench, a small free-standing pegboard of tagged hooks at the rail's light end.
Anchor: Ness, hands on both uprights of a three-tile frame on the rail; left upright just landed past the first a, the second a arriving under the right.
Cast: ness
Data staging: the rail a b c a b c b b; the frame over b c a; the arriving second a identical to the first; tags a b c on the pegboard with a knotted pouch beneath each
Impossible moment: The frame's left upright has torn loose and leapt several tiles in one bound, landing just past the twin a, the rail scorched where it skipped.
Tone: steady craft; warm even wash from high windows, sleeves-rolled print-shop air, faint paper dust
Complexity cue: O(n)
Wrong turn: slide the left edge one tile at a time, rechecking the window — the jump to last[c]+1 skips all of that

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a brick print shop, a tile rail with a small pegboard of tagged hooks beside it / a teen detective holding a window frame on the rail, a tortoise laying a tile at its edge / the frame's left upright leaping several tiles in one bound, scorching the rail / map each char to its last index; when it repeats inside the window, jump l to last[c]+1; track r-l+1

Reviewed image keys: memory-scenes/problems/strings/longest-substring-with-unique/extended.577e2d48b8dd.webp
