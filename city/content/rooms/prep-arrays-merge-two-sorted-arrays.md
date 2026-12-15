# prep-arrays-merge-two-sorted-arrays — Memory Language room prompt

Setting: A deep linen cupboard with two parallel numbered towel rails: six cubbies above, three below, and a bright passage beyond the shelves.
Anchor: After 6, 5, and 3 have filled the right end of the upper rail, two backward one-slot frames each face a 2. A copy of the lower 2 flies into upper slot 2, while the lower 2 stays put.
Cast: bruno
Data staging: First sorted array [1,2,3,_,_,_] has three vacant tail slots; second sorted array is [2,5,6]. Filling from the right yields [1,2,2,3,5,6].
Impossible moment: A blue 2 copies itself from the lower frame into the upper rail's third cubby; the source 2 remains below, and the already-placed 3,5,6 stay fixed to its right.
Tone: warm triumph; Golden light from the bright far passage, dust motes on the flying 2, warm wood and a continuous green floor route drawing the eye deep into the cupboard.
Complexity cue: O(n+m)
Wrong turn: A third shelf in the ajar flank-door recess jams two front-first towels against an unplaced value: merging from the front destroys source data or consumes extra storage.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep linen cupboard with two numbered rails and a green floor route / one untouched one-slot frame per rail; Bruno beside the rails with towels across his forearms, frowning at the flying copy / the lower 2 copies itself into the upper third cubby while its source stays below / start i,j,k at the ends; fill a[k] from the larger tail and step backward. After copying 6,5,3, the tied lower 2 can overwrite the old 3 at a[2], producing [1,2,2,3,5,6]

Reviewed image keys: memory-scenes/problems/arrays/merge-two-sorted-arrays/alternate/visual-cue-draft.ce278be066d0.webp
