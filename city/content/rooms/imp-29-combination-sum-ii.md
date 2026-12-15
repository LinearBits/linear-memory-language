# imp-29-combination-sum-ii — Memory Language room prompt

Setting: Pantry: a sloping cellar shelf of graded bins, a wall scale at its end, a fork-riddled tunnel below.
Anchor: Tunneling past the second bin's fork, pickaxe mid-swing into the next, the tunnel ahead open, baskets of jars unheld at finished ends.
Cast: ness, link
Data staging: Seven candidate jars in input order 10,1,2,7,6,1,5; target 8. Unique answers [1,1,6], [1,2,5], [1,7], [2,6]. The two 1 jars are distinct inputs, while duplicate result branches are skipped.
Impossible moment: The jars in the bins ahead swell as Badger's tunnel advances; the first jar too heavy for the scale seals its own fork shut.
Tone: quiet suspense; one pool of lamplight over the wall scale, the graded shelf in long shadow, held-breath air, no draught
Complexity cue: O(m * 2^n)
Wrong turn: Building every subset and filtering those that sum to the target — sorting first lets the row be cut and the duplicate branches skipped.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the cellar pantry with graded bins and a wall scale / a miner badger tunneling under the bins, a teen detective lowering a striped bar across one fork, a goggled boy wincing / jars swelling as the dig advances until one too heavy for the scale seals its own fork / sort, walk the bins from the current index while the value still fits the remaining target, skip a value equal to its predecessor at the same depth, recurse with target minus the value

Reviewed image keys: memory-scenes/problems/backtracking/combination-sum-ii.ff4176cbc0ef.webp, memory-scenes/problems/backtracking/combination-sum-ii/extended.c729d62c95c9.webp
