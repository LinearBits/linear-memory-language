# imp-4-floyd-city-of-blinding-lights — Memory Language room prompt

Setting: Map-hall with a tiled road ledger, a high clerestory window and plain skirting.
Anchor: Pointing to the highlighted road ledger entries 0→1, 1→2, and 2→3 that combine into the shortest 0→3 query.
Cast: tya, h
Data staging: staged four-city example: six directed roads 0→1:3, 1→2:2, 2→3:4, 0→2:8, 1→3:12, and 3→0:5. Highlight 0→1→2→3; 3+2+4=9, so dist[0][3]=9.
Impossible moment: Only the three ledger entries on the shortest route glow, and their weights assemble into the 0→3 result tile.
Tone: steady craft; Warm even wash from the clerestory, sleeves rolled, the checker floor evenly lit, faint chalk dust.
Complexity cue: O(n³)
Wrong turn: Run a fresh shortest-path search from every city in turn, when one triple loop over an intermediate already answers every pair.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the checker-floored map hall with a six-entry road ledger / a small girl pointing to three glowing road entries / the highlighted road weights assemble into the 0→3 result tile / dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) — every pair rebuilt from earlier answers, one intermediate at a time

Reviewed image keys: memory-scenes/problems/graphs/imp-4-floyd-city-of-blinding-lights.d91d59dd0402.webp, memory-scenes/problems/graphs/imp-4-floyd-city-of-blinding-lights/extended.60b4e2ccc9b9.webp
