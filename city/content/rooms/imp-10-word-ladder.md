# imp-10-word-ladder — Memory Language room prompt

Setting: A word workshop has a five-rung stair and a six-word dictionary board.
Anchor: The shortest ladder climbs the five ordered word tiles to cog.
Cast: prof-quest
Data staging: hit→hot→dot→dog→cog; wordList hot,dot,dog,lot,log,cog; length5.
Impossible moment: Every rail his ring lifts sheds one letter tile that changes to another letter in mid-air and drops back into place.
Tone: warm triumph; Golden late wash from beside the door, dust motes over the rails, warm highlights on the brass.
Complexity cue: O(n·L·26)
Wrong turn: Comparing every word against every other word instead of generating each single-letter change and testing the set.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the word workshop with a five-rung letter ladder / a teal lizard landed on the floor lifting whole word rails, a tortoise laying letter tiles / one changed letter lifting each word to the next rung / BFS level by level from the start word; at each word try every letter at every position, keep the words in the set, and take each one's tag off its hook

Reviewed image keys: memory-scenes/problems/graphs/imp-10-word-ladder.c4c2a4fc714c.webp, memory-scenes/problems/graphs/imp-10-word-ladder/extended.d6824f94d593.webp
