# union-find — Memory Language room prompt

Setting: Attic case room under a sloped ceiling: a corkboard holding the six-node weighted graph for this room.
Anchor: Kneeling beneath the board, Link pulls the fifth accepted gold rope taut after rejecting two gray ropes that would close cycles.
Cast: link, leo
Data staging: The room graph has six nodes 0..5 and eight undirected weighted edges: 0–1:4, 0–2:3, 1–2:1, 1–3:2, 2–3:4, 3–4:2, 4–5:6, 2–5:5. Kruskal accepts 1–2:1, 1–3:2, 3–4:2, 0–2:3, 2–5:5 for MST total 13. Edges 0–1:4 and 2–3:4 are rejected cycles; 4–5:6 remains unprocessed after five accepted edges.
Impossible moment: Each rope that would close a cycle grays out and gains a red X; the five taut gold ropes link all six photos for total weight 13.
Tone: warm triumph; Golden dormer shaft across the floorboards, dust motes above the tables, the corkboard in soft shadow.
Complexity cue: O(E log E)
Wrong turn: Take the cheapest ropes in order without checking whether both ends already sit at one table, and tie a loop instead of a tree.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the attic case room with a six-photo weighted graph on its corkboard / Link kneels with the fifth accepted rope while Leo watches the cycle ropes gray out / the two cycle-forming ropes mark themselves with red X signs while five gold ropes link all six photos / Kruskal accepts weights 1,2,2,3,5 for a five-edge MST totaling 13; it skips the weight-4 cycle edges and stops

Reviewed image keys: memory-scenes/problems/graphs/union-find.b5ffbf971222.webp, memory-scenes/problems/graphs/union-find/extended.ac9d64e64f08.webp
