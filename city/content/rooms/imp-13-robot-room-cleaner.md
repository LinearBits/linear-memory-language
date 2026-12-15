# imp-13-robot-room-cleaner — Memory Language room prompt

Setting: Studio apartment stripped bare: waist-high panels laid over its parquet grid, one doorway, radiator under a shuttered window.
Anchor: Pickaxe mid-swing into the next open square; hand-deep trench behind him, a dead-end trench ending at a chalk X, dark corridors ahead.
Cast: ness, leo
Data staging: staged 3×3 room rows 111/101/111: 1 is open, center 0 is a wall. The robot starts at (1,0), explores four relative directions, backtracks, and cleans all eight open cells.
Impossible moment: The trench Badger just dug springs shut behind him and hauls him backward to the previous square, boots skidding; the sweep stays.
Tone: quiet suspense; Cool dim room, Badger's headlamp the single pool of light raking the trench; dust hanging still.
Complexity cue: O(cells)
Wrong turn: Track absolute coordinates the blind robot cannot see instead of offsets from its own start cell.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a bare apartment turned into a low panel maze over parquet / a miner badger trenching one corridor while a teen detective trudges back empty-handed / the trench snapping shut and dragging the badger back a square / DFS from the start with relative coordinates in a visited set; clean, recurse, then physically retrace one step back.

Reviewed image keys: memory-scenes/problems/graphs/imp-13-robot-room-cleaner.c53dea704deb.webp, memory-scenes/problems/graphs/imp-13-robot-room-cleaner/extended.ade1dedef84a.webp
