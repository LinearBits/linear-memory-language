# imp-67-longest-palindromic-subsequence — Memory Language room prompt

Setting: A bookbinder's bench room: one long letter-tile rail, a shelf of interval jars behind, shuttered window.
Anchor: Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one hand points from four linked b tiles across the a, the other points to the final interval jar labeled 4.
Cast: tya
Data staging: Five source tiles read b b b a b. Four b tiles glow and link across the a, while the final interval jar is labeled 4.
Impossible moment: Four b tiles glow and draw golden arcs over the a tile while the empty final interval jar lights up with length 4.
Tone: hushed wonder; Cool dim shop where the linked b tiles and final interval jar cast the primary warm glow.
Complexity cue: O(n²)
Wrong turn: Expand around every centre like the substring version — a subsequence may skip letters, so contiguity is the wrong invariant.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the bookbinder's bench room with one letter-tile rail and a shelf of interval jars / the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl pointing from four linked b tiles to the jar labeled 4, with a tortoise at each end of the rail / four b tiles lighting up and linking across the skipped a while the final interval jar glows with 4 / dp[i][j] = dp[i+1][j-1] + 2 when the ends match, else max of dropping either end

Reviewed image keys: memory-scenes/problems/dynamic-programming/longest-palindromic-subsequence/visual-cue.31793e56b14c.webp, memory-scenes/problems/dynamic-programming/longest-palindromic-subsequence/alternate/visual-cue-v2.6.bd8455d68211.webp
