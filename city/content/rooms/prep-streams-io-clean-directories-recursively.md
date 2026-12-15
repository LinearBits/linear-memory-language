# prep-streams-io-clean-directories-recursively — Memory Language room prompt

Setting: Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.
Anchor: Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.
Cast: 
Data staging: Before: root/a/b is empty and root/keep/data.txt is nonempty. After: b and a are gone; root/keep/ and root/keep/data.txt remain.
Impossible moment: The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.
Tone: comic chaos; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(entries)
Wrong turn: Test each directory for emptiness on the way down — a parent is never empty until its children go first.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt. / Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched. / The nested b drawer vanishes before its parent a, while the nonempty keep branch persists. / postorder recurse into children, delete a directory only once it has no remaining entries, preserve every file-bearing branch

Reviewed image keys: memory-scenes/problems/streams-io/clean-directories/extended.cb3758319963.webp
