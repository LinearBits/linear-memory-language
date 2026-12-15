# prep-arrays-jump-game — Memory Language room prompt

Setting: A deep gym locker pantry: five narrow lockers run along one wall from the entry toward a light hallway, with a plain reach post beside the last locker.
Anchor: Ben scans the second locker of [2,3,1,1,4]. Its jump length 3 extends a measuring rope from index 1 exactly to final index 4; the handless reach peg rises from prior reach 2 to reach 4, proving the last locker is reachable.
Cast: ben, ness
Data staging: Five fixed locker fronts read [2,3,1,1,4] left to right. At index 0, reach becomes 2. At current index 1, candidate reach is 1+3=4, so reach=max(2,4)=4: exactly the last index, and the answer is true. First processed locker and current second locker stay open and full; the three ahead remain shut.
Impossible moment: The measuring rope unspools itself from the full current locker across three locker spaces to the final locker; the separate handless peg rises with that same reach update, never down.
Tone: warm triumph; Golden late-afternoon light crosses the amber foreground rug and middle locker run; the far hall recedes in soft focus, while the single doorway recess stays dim.
Complexity cue: O(n)
Wrong turn: One human-height boarded wall door ajar near the entry, tiny Destiny behind its leaf and a dim maze of branching jump paths inside: exhaustive DFS revisits many paths instead of maintaining one farthest-reach value. No floor hatch.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep gym locker pantry with five numbered lockers, a reach post and an amber two-stripe rug / Ben at the second locker with his pink donut, hand on the current door; Ness doubts the rising peg by the far end / the current locker's measuring rope unspools itself across three spaces to the last locker while the separate untouched reach peg rises / scan only while i<=reach, update reach=max(reach,i+nums[i]); here reach goes 0→2 at index 0, then 2→4 at index 1, exactly covering final index 4, so true

Reviewed image keys: memory-scenes/problems/arrays/jump-game/alternate/visual-cue-draft.99286145c130.webp
