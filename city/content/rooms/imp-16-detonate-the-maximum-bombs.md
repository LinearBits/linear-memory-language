# imp-16-detonate-the-maximum-bombs — Memory Language room prompt

Setting: Rooftop hedge maze over a city plan: waist-high box hedges, one gate, chimney pots along the parapet.
Anchor: Pickaxe mid-swing into the next hedged square; one filled trench behind him, a fresh start canister under his other paw, three corridors dark ahead.
Cast: dex
Data staging: staged five bombs: A(10,10,r5), B(13,13,r5), C(16,16,r5), D(19,19,r5), E(40,40,r1). Consecutive A–D bombs reach one another; E is isolated, so maximum detonation is four.
Impossible moment: Everywhere Badger's boot lands on a new canister the trenches behind him fill smooth and the hedges forget him — the maze resets under him.
Tone: hushed wonder; Cool dusk; the healing trench's own pale line is the room's single source, Badger's headlamp small against it.
Complexity cue: O(n³)
Wrong turn: Assume the blasts are mutual — a bomb can reach its neighbour without the neighbour reaching back.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a rooftop hedge maze laid over a city plan / a miner badger trenching out from one canister, a wizard boy watching the floor heal / the trenches filling smooth and the hedges forgetting him each time he restarts / build the one-way reach graph, DFS from every bomb with a fresh visited array, keep the largest count.

Reviewed image keys: memory-scenes/problems/graphs/imp-16-detonate-the-maximum-bombs.87f1291278a9.webp, memory-scenes/problems/graphs/imp-16-detonate-the-maximum-bombs/extended.9c8d15ba054e.webp
