# imp-34-generate-parentheses — Memory Language room prompt

Setting: Compositor's cellar bench: a low tile rail of blank slots, forked tunnel mouths in the wall behind it.
Anchor: Choosing an opening or legal closing parenthesis across six slots for three pairs; five finished result doors stand beyond the pruned illegal choices.
Cast: h
Data staging: n = 3 pairs. Exactly five valid strings: ((())), (()()), (())(), ()(()), ()()(). The visual cue counts five results without printing candidate strings.
Impossible moment: A closing tile vanishes before it can be chosen whenever it would outnumber the openings already placed.
Tone: steady craft; warm even wash across the cellar bench, no single pool, unhurried working light, quiet dry air
Complexity cue: O(n * C_n)
Wrong turn: Generating all two-to-the-2n bracket strings and validating each with a stack — the two counters make an invalid string impossible to build.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the low cellar bench with a rail of blank slots and forked tunnel mouths behind it / a miner badger recoiling mid-swing at a fork, a tortoise setting a bracket tile, a tall man lowering a striped bar across the other fork / closing tiles dissolving in the badger's paw whenever the closes behind him outnumber the opens / add an opening bracket while fewer than n are used, add a closing bracket only while closes trail opens, and keep the path when it reaches 2n tiles

Reviewed image keys: memory-scenes/problems/backtracking/generate-parentheses.73c36061df8f.webp, memory-scenes/problems/backtracking/generate-parentheses/extended.43b2d08c91b6.webp
