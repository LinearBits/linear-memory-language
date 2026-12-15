# prep-design-load-balancer — Memory Language room prompt

Setting: A deep, walkable design workshop holds a server turntable with a fixed round-robin pointer inside one open bench machine.
Anchor: H, tall in navy with a gold star badge, works fixed pointer controls inside the open cabinet and appraises the card under the pointer.
Cast: h
Data staging: staged input: {   "servers": ["A", "B"],   "ops": [     {"kind": "next"},     {"kind": "next"},     {"kind": "next"},     {"kind": "add", "server": "C"},     {"kind": "next"}   ] }; output: A, B, A, B.
Impossible moment: Serving reads the current card before stepping modulo the current pool size; the newly appended C waits after B on this lap.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(1) next · O(n) add/remove
Wrong turn: Rescan every backend for the least loaded one on each request instead of just stepping the index.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its server turntable with a fixed round-robin pointer / H, tall in navy with a gold star badge, works fixed pointer controls inside the open cabinet and appraises the card under the pointer. / Serving reads the current card before stepping modulo the current pool size; the newly appended C waits after B on this lap. / serve servers[index], then index = (index + 1) mod length — the pointer wraps, nothing is searched

Reviewed image keys: memory-scenes/problems/design/load-balancer/visual-cue.3642cd75baea.webp
