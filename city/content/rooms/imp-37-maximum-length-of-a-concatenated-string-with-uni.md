# imp-37-maximum-length-of-a-concatenated-string-with-uni — Memory Language room prompt

Setting: Pantry: three bins of word tiles, a sliding peg on the wall post, eight toggles above, tunnel below.
Anchor: Tunneling past the second bin's fork with its tile pair in his paw, pickaxe mid-swing into the next fork, unheld baskets behind.
Cast: ness
Data staging: Input words un, iq, ue. Both uniq and ique contain four distinct letters; unue repeats u and is rejected. Maximum length is 4.
Impossible moment: Every tile Badger carries throws a toggle on the wall; when two tiles claim one toggle it snaps back and the fork ahead collapses into rubble.
Tone: comic chaos; hard flat light off the toggle board, dust shaking from the collapsing fork, shadows jumping along the bins
Complexity cue: O(2^n)
Wrong turn: Concatenating each candidate and re-scanning it for repeats — one 26-bit mask per word turns the whole test into a single AND.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the pantry run with word-tile bins, a row of eight toggles and a sliding peg / a miner badger tunneling under the bins with tiles in his paw, a tortoise holding a word's tiles, a teen detective at the toggle row / tiles throwing toggles from a distance, a doubly claimed toggle snapping back and collapsing the fork ahead / turn each word into a bit mask, drop the ones with an internal repeat, and DFS from the current index taking a word only when its mask misses the path's, keeping the largest bit count

Reviewed image keys: memory-scenes/problems/backtracking/maximum-unique-concatenation.1eaee6cdb4a0.webp, memory-scenes/problems/backtracking/maximum-unique-concatenation/extended.a47ffa9f856c.webp
