# topological-sort — Memory Language room prompt

Setting: Far bay of the bike shop: unlabelled bicycle frames beneath a board showing the staged five-node DAG.
Anchor: Climbing back from the DFS branch with the finished-node stack complete, ready to reverse it into a valid order.
Cast: link
Data staging: exactly five nodes 0..4 and directed edges 0→1, 0→3, 3→1, 1→2; node 4 is isolated. DFS finish stack [2,1,3,0,4] reverses to the valid topological order [4,0,3,1,2].
Impossible moment: The finished-node stack flips itself over, placing isolated node 4 first and node 3 before node 1.
Tone: steady craft; Warm even wash from the high bay window, tool shadows soft, faint metal dust in the air.
Complexity cue: O(V+E)
Wrong turn: Emit nodes on DFS entry and obtain [0,1,2,3,4], which breaks the required edge 3→1 and may omit isolated node 4.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the far bike-shop bay beneath a five-node DAG board / Badger climbs back from DFS while Link watches the finished stack reverse / the finished-node stack flips itself into [4,0,3,1,2] / DFS all nodes including isolated 4; push after outgoing neighbors finish, then reverse [2,1,3,0,4]

Reviewed image keys: memory-scenes/problems/graphs/topological-sort.675ee3683eb1.webp, memory-scenes/problems/graphs/topological-sort/extended.19fab3f2b69b.webp
