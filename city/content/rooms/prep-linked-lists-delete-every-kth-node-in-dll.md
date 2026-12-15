# prep-linked-lists-delete-every-kth-node-in-dll — Memory Language room prompt

Setting: Chain workshop with an exact six-node doubly linked input and three-node survivor board.
Anchor: Bruno holds a removed link while the board marks every second input node 2, 4, and 6 for deletion.
Cast: bruno
Data staging: INPUT [1,2,3,4,5,6], k=2. Delete original positions 2,4,6; RESULT [1,3,5] with both forward and backward links.
Impossible moment: before the freed link has left his hands, the links above and below it stretch toward each other and clip together across the gap unaided.
Tone: comic chaos; bright flat overhead wash, mid-snap energy, chain dust kicked up, Bruno the one startled figure
Complexity cue: O(n)
Wrong turn: relink prev.next and forget next.prev — half a deletion; the backward walk still finds the ghost.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: chain workshop with six input nodes and three bidirectional survivor nodes / Bruno holding a removed link beside the complete board / the neighboring links reconnecting around each even-positioned deletion / walk counting; at step k: prev.next = next, next.prev = prev, reset the count, continue from next

Reviewed image keys: memory-scenes/problems/linked-lists/delete-every-kth-node-in-dll/alternate/v2.880530e5d1d1.webp
