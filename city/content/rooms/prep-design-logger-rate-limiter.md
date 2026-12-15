# prep-design-logger-rate-limiter — Memory Language room prompt

Setting: A deep, walkable design workshop holds a per-message time register and print gates inside one open bench machine.
Anchor: Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips.
Cast: ness
Data staging: staged input: {   "ops": [     {"ts": 1, "msg": "foo"},     {"ts": 5, "msg": "bar"},     {"ts": 8, "msg": "foo"},     {"ts": 9, "msg": "foo"}   ] }; output: true, true, false, false.
Impossible moment: The per-key register remains f → 1, b → 5 after both refusals; f's next allowed time is 11. Rejected calls do not move the last-printed stamp.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(1) average per message
Wrong turn: Keep every message ever printed in a queue and sweep the old ones on every call.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its per-message time register and print gates / Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips. / The per-key register remains f → 1, b → 5 after both refusals; f's next allowed time is 11. Rejected calls do not move the last-printed stamp. / store each message's next-allowed time; print and re-stamp it ten later, otherwise refuse

Reviewed image keys: memory-scenes/problems/design/logger-rate-limiter/visual-cue.62df6567b816.webp
