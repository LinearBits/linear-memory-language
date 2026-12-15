# merge-intervals-core — Memory Language room prompt

Setting: Grand hotel front desk: brass-railed lobby board of ledges and grooves above a marble check-in counter.
Anchor: Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats.
Cast: link, ben
Data staging: Input slats [1,3], [2,6], [8,10], [15,18] on the booking board; the first pair overlaps and the other two are separate.
Impossible moment: The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched.
Tone: warm triumph; Golden-hour key raking past the viewer down the desk to the board, dust motes, no lamp
Complexity cue: O(n log n)
Wrong turn: Compare every pair of intervals for overlap instead of sorting once and sweeping.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the grand hotel lobby with the ledge board / Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats. / The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched. / sort by start, then extend the running end for overlap; emit [[1,6],[8,10],[15,18]]

Reviewed image keys: memory-scenes/problems/intervals/merge-intervals/extended.f956935f7001.webp
