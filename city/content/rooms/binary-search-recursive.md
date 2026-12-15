# binary-search-recursive — Memory Language room prompt

Setting: A clock tower's works stand open to the room, a short graded jar run laid along the machine's housing ledge.
Anchor: Dex points toward a nest of three progressively smaller gears as the search narrows to jar 9 and unwinds with index 5.
Cast: dex, leo, h
Data staging: Exactly nine sorted jars on the gear-machine ledge: 1, 3, 4, 6, 8, 9, 11, 14, 17. Jar 9 glows at zero-based index 5.
Impossible moment: Each wheel that turns pulls a jar off the ledge into itself, so the run left outside the works is always half the last.
Tone: hushed wonder; Cool dimness; the open works are the room's only source, a faint glow through the gear teeth, motes drifting slowly.
Complexity cue: O(log n)
Wrong turn: Recurse into both halves on every call — only one of them can still contain the target.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the open clock works with a graded jar run on the machine's housing ledge / a boy wizard leaning into the gears, a small boy testing the middle jar below / each turning wheel swallowing a jar so the run outside is always half the last / one call per halving: compare mid, then call yourself on only the surviving side until the range is empty

Reviewed image keys: memory-scenes/problems/binary-search/binary-search-recursive.b7fd5f1f23b8.webp, memory-scenes/problems/binary-search/binary-search-recursive/alternate/v2.5-review-v1.3caa5a00ab4f.webp
