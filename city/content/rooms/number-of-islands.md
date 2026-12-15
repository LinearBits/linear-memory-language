# number-of-islands — Memory Language room prompt

Setting: Panelled maze behind a three-by-three tiled floor showing the staged second example: a four-cell T-shaped island and two isolated single cells.
Anchor: Trenching the connected four-cell T-shaped island, pickaxe mid-swing at its upper-left edge; the two isolated lower land cells remain smooth.
Cast: prof-quest
Data staging: A three-by-three room grid. From far/top to near/bottom, land=1 and water=0: [1,1,1]; [0,1,0]; [1,0,1]. Six land cells form exactly three four-direction islands of sizes 4, 1, and 1; diagonal contact does not connect them.
Impossible moment: His trench races along all four connected upper land tiles as one mark while the two isolated lower tiles stay untouched.
Tone: hushed wonder; Cool dim maze lit only by his headlamp, the sinking island rimmed in that single beam.
Complexity cue: O(m·n)
Wrong turn: Count every land cell, or restart the walk from cells you have already sunk, instead of drowning each island once.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the panelled maze behind the exact three-by-three example grid / a miner badger trenching the four-cell T-shaped island, headlamp on its upper-left cell / his trench races across the four connected land tiles while both isolated lower tiles stay untouched / loop the cells; on each unvisited land cell add one to the count and DFS the whole island, marking as you go

Reviewed image keys: memory-scenes/problems/graphs/number-of-islands.a45a3398d4f1.webp, memory-scenes/problems/graphs/number-of-islands/extended.b9bf195e6522.webp, memory-scenes/problems/graphs/number-of-islands/alternate/book-4x5-grid.e3a74d45363c.webp, memory-scenes/problems/graphs/number-of-islands/alternate/v2.8f028bd933dd.webp
