# dijkstra — Memory Language room prompt

Setting: Lantern corridor junction facing an engraved five-node weighted map of the staged second example.
Anchor: Lamp raised at the junction while the map reveals the cheaper four-edge route from source 4 through 2, 0, and 3 to target 1.
Cast: ness, h
Data staging: undirected weighted edges 4–2:1, 2–0:1, 4–1:6, 2–1:4, 0–3:1, 1–3:1, 2–3:5; source 4, target 1. The best route 4→2→0→3→1 costs 4, beating direct weight 6. Full distance vector in node order 0..4 is [2,4,1,3,0].
Impossible moment: The four-edge detour from 4 to 1 glows brighter than the short-looking direct edge of weight 6, because its four weights sum to 4.
Tone: quiet suspense; Warm wall lanterns illuminate the engraved weighted map, with the four-edge detour subtly brightest.
Complexity cue: O((V+E) log V)
Wrong turn: Use plain BFS by hop count and take direct 4–1 weight 6, missing the four-edge route of total weight 4.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the lantern corridor junction with a five-node weighted map / Ness holds up her lamp beside the map while H measures the best route / the four-edge route 4→2→0→3→1 outshines the direct 4–1 edge / use a min-heap to relax edges; 1+1+1+1=4 beats direct 6 and the full result is [2,4,1,3,0]

Reviewed image keys: memory-scenes/problems/graphs/dijkstra.36a5c121d450.webp, memory-scenes/problems/graphs/dijkstra/extended.b5463596a037.webp
