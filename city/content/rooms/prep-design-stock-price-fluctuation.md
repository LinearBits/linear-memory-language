# prep-design-stock-price-fluctuation — Memory Language room prompt

Setting: A deep, walkable design workshop holds a timestamp price ledger beside max and min jars inside one open bench machine.
Anchor: Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows.
Cast: dex
Data staging: staged input: {   "ops": [     {"kind": "update", "timestamp": 1, "price": 10},     {"kind": "update", "timestamp": 2, "price": 5},     {"kind": "maximum"},     {"kind": "minimum"},     {"kind": "current"}   ] }; output: [10, 5, 5].
Impossible moment: The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(log n) update · O(log n) amortized min/max
Wrong turn: Rescan every timestamp to find the extreme on each query — O(n) work instead of checking the lazy heap top against the timestamp ledger.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its timestamp price ledger beside max and min jars / Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows. / The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top. / the timestamp map is the truth; each update adds a slip to the max and min heaps, and each query discards stale heap tops until the map confirms one

Reviewed image keys: memory-scenes/problems/design/stock-price-fluctuation/visual-cue.10a94b4ef6b1.webp
