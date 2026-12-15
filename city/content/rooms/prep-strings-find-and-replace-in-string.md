# prep-strings-find-and-replace-in-string — Memory Language room prompt

Setting: Brick-cellar bench with an ORIGINAL ABCD row, two replacement cards, and a completed eight-tile output.
Anchor: Buffer points from original ABCD to the two non-interfering replacements and final E E E B F F F F row.
Cast: link
Data staging: Original s="abcd"; at 0 replace "a" with "eee" and at 2 replace "cd" with "ffff". Copy b unchanged. Result "eeebffff".
Impossible moment: The output grows from four original letters to eight finished letters without changing the original checks.
Tone: comic chaos; one hard bare bulb over the bench, the tray's end throwing a long shadow up the bulging wall, brick dust in the air
Complexity cue: O(n)
Wrong turn: Replace in the original string left to right — each replacement shifts every later index and the next source no longer lines up.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the brick cellar with original input, two operation cards, and completed output / Buffer pointing at the original-index checks while Link watches / the longer output assembling itself from two simultaneous checks on the unchanged source / map each index to its (source, target); walk i left to right: if the source matches at i, emit the target and skip its length, else copy one tile

Reviewed image keys: memory-scenes/problems/strings/find-and-replace-in-string/extended.1f915430dd23.webp
