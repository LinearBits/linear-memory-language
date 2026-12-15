# prep-stacks-queues-find-moving-average-in-sliding — Memory Language room prompt

Setting: Conveyor workshop with four arrival stations and a queue limited to three items.
Anchor: The oldest value 1 leaves before value 5 joins the last queue.
Cast: dex
Data staging: Queues after each arrival are [1], [1,10], [1,10,3], [10,3,5]; their displayed averages are 1,5.5,4.667,6.
Impossible moment: Four queue snapshots show the window filling, then evicting its oldest item.
Tone: steady craft; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(1) per next
Wrong turn: re-add every value in the window on each call — the k-sum per next.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Conveyor workshop with four arrival stations and a queue limited to three items. / The oldest value 1 leaves before value 5 joins the last queue. / Four queue snapshots show the window filling, then evicting its oldest item. / keep a bounded queue and running sum; divide by current queue length after each arrival

Reviewed image keys: memory-scenes/problems/stacks-queues/find-moving-average-in-sliding/extended.18c348943db6.webp
