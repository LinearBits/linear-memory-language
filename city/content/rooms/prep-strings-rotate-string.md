# prep-strings-rotate-string — Memory Language room prompt

Setting: White-brick skylit compositor room with a ten-tile doubled rail and exact input, goal, and result plaques.
Anchor: Buffer points to CDEAB at indices 2 through 6 of the doubled ABCDEABCDE rail.
Cast: ness
Data staging: s="abcde", goal="cdeab". Doubled s is "abcdeabcde"; the goal appears contiguously starting at index 2, so return true.
Impossible moment: The five-tile CDEAB segment glows inside the doubled source rail as TRUE lights below.
Tone: hushed wonder; Cool dim bench, one hanging lamp pooled on the ring's joint as the only source, dust still in the beam
Complexity cue: O(n²)
Wrong turn: Build each rotation separately and compare it; the doubled string already contains every rotation as a window.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the skylit room with the ABCDEABCDE doubled rail / Buffer pointing to the highlighted CDEAB segment while Ness checks the goal / the rotation segment lighting up inside the doubled source / if lengths match, goal is a substring of s+s

Reviewed image keys: memory-scenes/problems/strings/rotate-string/extended.69d8cc311532.webp
