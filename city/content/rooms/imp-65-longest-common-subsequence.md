# imp-65-longest-common-subsequence — Memory Language room prompt

Setting: A drying-room floor of bold checkerboard tiles, two letter-tile rails set along its near and left edges.
Anchor: Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside two tile rails and pointing to the three matched letters A, C and E as their links glow.
Cast: ness
Data staging: The long rail reads a b c d e and the short rail reads a c e; the a, c and e matches lead to the final LCS length 3.
Impossible moment: Three golden links trace A to A, C to C and E to E while the unmatched B and D stay dim.
Tone: steady craft; Warm even wash from the door side across the whole floor, no lamp lit, the air perfectly still.
Complexity cue: O(m*n)
Wrong turn: Hunt the longest common substring instead — a subsequence may skip letters, so the contiguous answer comes out short.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the drying-room checkerboard floor with a letter-tile rail on two edges / the bottom-up performer with a compact upper body over long grounded legs; Ness pointing to three matching letters with a tortoise at each rail end / three golden links tracing the A, C and E matches between the two rails / dp[i][j] = dp[i-1][j-1] + 1 on a match, else max(dp[i-1][j], dp[i][j-1])

Reviewed image keys: memory-scenes/problems/dynamic-programming/longest-common-subsequence/visual-cue.8a4fba06865e.webp, memory-scenes/problems/dynamic-programming/longest-common-subsequence/alternate/visual-cue-v2.6.ec10832bff02.webp
