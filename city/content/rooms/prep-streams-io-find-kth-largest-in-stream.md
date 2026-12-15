# prep-streams-io-find-kth-largest-in-stream — Memory Language room prompt

Setting: Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.
Anchor: Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.
Cast: dex, h
Data staging: After 8 the retained values are 4,5,8 and answer 4; after 2 they remain 4,5,8 and answer 4; after 9 they are 5,8,9 and answer 5.
Impossible moment: The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.
Tone: quiet suspense; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(n log k)
Wrong turn: Sort the whole stream after every arrival to read the kth value — you only ever needed k of them.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon. / Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima. / The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5. / maintain a min-heap of size k=3; after each add report its minimum, yielding [4,4,5]

Reviewed image keys: memory-scenes/problems/streams-io/kth-largest-stream/extended.12a71be8f975.webp
