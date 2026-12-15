# prep-arrays-trap-most-water — Memory Language room prompt

Setting: Walkable tiled bathhouse locker hall: one straight run of exactly eight equal open pine cubbies, each holding one slim height bottle, receding from the doorway toward an open arch and a distinct far indoor hall; a floor drain stays beside the run.
Anchor: Bruno's two long flat hands rest directly on the height-8 bottles at zero-based indices 1 and 6. The shorter outer bottles at indices 0 and 7 have been discarded after inward moves, leaving width 5 and best area 40 between his hands.
Cast: bruno
Data staging: Learn Example 1 has exactly eight heights [1,8,6,2,5,4,8,3], each on one bottle in one run. Start at (0,7): discard shorter height 1 at index 0, then shorter height 3 at index 7. The remaining height-8 walls at zero-based indices 1 and 6 form width 5, so 5×min(8,8)=40. A compact arithmetic tile by the run reads 5×8=40; no ninth bottle, 49, or separate trapped-water pockets.
Impossible moment: one transparent, flat-topped rectangular sheet of water stands unsupported only between the two selected height-8 bottles, with its top level with both bottle tops; it is a single container span, not separate water trapped in interior dips
Tone: steady craft; warm doorway daylight across near, middle, and far tiled floor; gentle light continues through the open arch into the far indoor hall; no glowing props
Complexity cue: O(n)
Wrong turn: one near-flank boarded door stands ajar with tiny Destiny behind its leaf; a dim recess holds a receding series of two-bottle testing stands, physically showing the wrong choice to try every pair of lines

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a walkable tiled bathhouse locker hall with one eight-bottle cubby run and a far indoor arch / Bruno's long arms touch the two height-8 bottles at indices 1 and 6 after the short outer bottles are discarded / one unsupported rectangular water span stands only between his two selected hands, level with the height-8 bottle tops / start l and r at the ends, move the shorter wall inward, and retain max(width times min height); here (6-1) times 8 = 40, and an equal-height tie permits either next move

Reviewed image keys: memory-scenes/problems/arrays/trap-most-water/extended.73d434a3d3f4.webp
