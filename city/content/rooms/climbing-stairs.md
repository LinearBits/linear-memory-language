# climbing-stairs — Memory Language room prompt

Setting: A tall larder: one run of identical bins climbing a stepped shelf wall, flour sacks at the end.
Anchor: Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the current bin, fingertips of one hand spanning the two earlier jars' lids, the other steadying the empty jar just set in the current bin.
Cast: leo, bruno
Data staging: The last three stair bins are labeled 4, 5 and 6; their answer jars hold 5, 8 and 13 pebbles, so n = 6 has 13 ways.
Impossible moment: The two earlier jars tip forward on their own and pour their pebbles through the air into the empty jar in the current bin.
Tone: steady craft; Warm even wash raking in from beside and above the doorway, flour dust hanging over the bins
Complexity cue: O(n)
Wrong turn: Recurse on n-1 and n-2 with no memo — the same stair recounted exponentially many times.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the tall larder with a run of bins up a stepped shelf wall / the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small boy with fingertips spanning two earlier jar lids, a big man with a flour sack / the two earlier jars tipping themselves and pouring pebbles through the air into the empty jar / dp[i] = dp[i-1] + dp[i-2]; each step is reached from one below or two below

Reviewed image keys: memory-scenes/problems/dynamic-programming/climbing-stairs/visual-cue.2f8ba093b20f.webp, memory-scenes/problems/dynamic-programming/climbing-stairs/alternate/visual-cue-v2.6.42f59572d87c.webp
