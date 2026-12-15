# imp-28-combination-of-subset-strings — Memory Language room prompt

Setting: Compositor's bench: a short tile rail under a high louvred window, the wall behind opening into a branching tunnel.
Anchor: Tunneling the third fork behind the bench, pickaxe mid-swing into the fork ahead, still-open tunnel beyond, unheld baskets of two tiles at finished ends.
Cast: ben
Data staging: Alphabet a,b and k = 2. Each position may reuse either letter, yielding aa, ab, ba, bb.
Impossible moment: Every fork Badger opens mints a copy of the tile above it into the basket at its end, while the rail's two tiles never diminish.
Tone: hushed wonder; cool dim bench, the minting baskets the room's single warm source, long still shadows running up the rail
Complexity cue: O(k * s^k)
Wrong turn: Writing k nested loops, one per position — the position count is only known at run time, so the recursion is the loop nest.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the compositor's bench with a tile rail and a branching tunnel behind it / a tortoise laying letter tiles on the rail, a miner badger tunneling below, a big kid gaping at the baskets / baskets filling with copies of the rail's tiles while the rail itself never loses one / at every position loop over the whole charset — no index advances — recurse, and collect the joined path when it reaches length k

Reviewed image keys: memory-scenes/problems/backtracking/subset-combinations.d45b0ad08c69.webp, memory-scenes/problems/backtracking/subset-combinations/extended.a180178c293e.webp
