# imp-27-combinations — Memory Language room prompt

Setting: Pantry: a run of four numbered bins on a whitewashed shelf, its floor opening into a branching tunnel.
Anchor: Mid-tunnel at the fork under bin 3, pickaxe mid-swing into the next fork, the tunnel ahead still open, unheld two-jar baskets at finished ends.
Cast: leo
Data staging: Four input numbers 1, 2, 3, 4 with k = 2. Six unordered pairs: [1,2], [1,3], [1,4], [2,3], [2,4], [3,4].
Impossible moment: Each basket locks its two jars in climbing order; a jar set out of order rolls itself back uphill into its bin.
Tone: steady craft; warm even daylight down the bin run, sleeves-rolled wash, the tunnel mouths plainly lit, dry still air
Complexity cue: O(k * C(n,k))
Wrong turn: Generating every subset of 1..n and keeping the ones of size k — starting each branch one past the last pick gives only the increasing ones.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the pantry with four numbered bins and a forking tunnel beneath them / a miner badger tunneling a branching tunnel with two-jar baskets at its finished ends, a small boy with glasses watching / jars rolling back uphill into their bins whenever a basket's pair falls out of climbing order / recurse from the next number up, add it to the path, collect a copy when the path reaches length k

Reviewed image keys: memory-scenes/problems/backtracking/combinations.751312152aa7.webp, memory-scenes/problems/backtracking/combinations/extended.b4f17788e4c4.webp
