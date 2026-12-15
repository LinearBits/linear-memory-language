# prep-design-snapshot-array — Memory Language room prompt

Setting: A deep, walkable design workshop holds a array history drawers and a snapshot search control inside one open bench machine.
Anchor: Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value.
Cast: ness
Data staging: staged input: {   "length": 3,   "ops": [     {"kind": "set", "index": 0, "val": 5},     {"kind": "snap"},     {"kind": "set", "index": 0, "val": 6},     {"kind": "get", "index": 0, "snapId": 0}   ] }; output: [0, 5].
Impossible moment: The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(1) set/snap · O(log u) get
Wrong turn: Copy the whole array at every snap — memory explodes long before the snapshots run out.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its array history drawers and a snapshot search control / Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value. / The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6. / append a snapshot-and-value jar per index only when the value changes, then binary-search that index's jars for the last snapshot at or before the query

Reviewed image keys: memory-scenes/problems/design/snapshot-array/visual-cue.73598a10446e.webp
