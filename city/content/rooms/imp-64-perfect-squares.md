# imp-64-perfect-squares — Memory Language room prompt

Setting: A stonemason's whitewashed vault: arched tool niches in one run along the wall, a banker bench, square-tile floor.
Anchor: Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one finger in an earlier niche's pebble cup, the other laying a square stone into niche twelve.
Cast: prof-quest, dex
Data staging: Niches 1, 4 and 9 show square mosaics of 1, 4 and 9 unit tiles; niche 12 holds three large tiles each marked 4 and a result cup with three pebbles.
Impossible moment: Every square stone he lifts pulls its own square hole out of the wall, and the glowing hole slides down the run to the earlier niche.
Tone: hushed wonder; Cool dim vault where the glow inside the sliding square hole is the room's single primary source.
Complexity cue: O(n * sqrt(n))
Wrong turn: Take the largest square that fits and repeat — greedy makes 12 from 9+1+1+1, four stones, when three fours suffice.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the stonemason's whitewashed vault with its run of arched niches / the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed white-haired explorer laying a square stone, a purple-haired boy with a mallet staring / a glowing square hole torn out of the wall by the lifted stone, sliding down to an earlier niche / dp[i] = min over squares j*j <= i of dp[i - j*j] + 1 — peel one square, reuse the answer beneath

Reviewed image keys: memory-scenes/problems/dynamic-programming/perfect-squares/visual-cue.3b999cf1a3a7.webp, memory-scenes/problems/dynamic-programming/perfect-squares/alternate/visual-cue.8822236637c0.webp
