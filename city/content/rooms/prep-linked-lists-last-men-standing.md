# prep-linked-lists-last-men-standing — Memory Language room prompt

Setting: Chain workshop with five numbered links forming one circular elimination ring.
Anchor: Bruno marks every second live link for removal as the elimination ledger reads 2,4,1,5.
Cast: bruno, tya
Data staging: n=5, k=2. Start 1→2→3→4→5→1; eliminate 2, then 4, then 1, then 5; return surviving node 3.
Impossible moment: the ring hangs from no hook at all, turning level in midair by itself so the next link to count swings round into his hands
Tone: comic chaos; warm wash raking in from beside the door, dust kicked up off the planks, tin walls bouncing light, one startled witness
Complexity cue: O(n*k)
Wrong turn: simulate in an array and pop the kth each round — every pop shifts the rest and the wraparound index math goes wrong.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: workshop with a five-seat circle and an elimination ledger / Bruno removing every second live link / the ring reconnecting after each deletion until only 3 remains / circular list: advance k-1, cur.next = cur.next.next, repeat around the ring until one link remains

Reviewed image keys: memory-scenes/problems/linked-lists/last-men-standing/extended.0e0980d7bfd4.webp
