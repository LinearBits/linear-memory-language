# prep-strings-word-wrap — Memory Language room prompt

Setting: Whitewashed scullery pantry, four bins holding a word rail, a peg post beside the run, an output tray at the light end
Anchor: Head twice canon, one finger on the set line tray behind the bb bin, the other hand holding a trial tray of aaa with three blank tiles of slack
Cast: tya, h
Data staging: Word rails aaa, bb, cc, ddddd in four bins, reading back toward the door; line width six; Tya's trial tray holds aaa and three blank slack tiles
Impossible moment: The three blank slack tiles on Tya's tray have swelled into a three-by-three square of blanks hanging off its end, still growing under her hand
Tone: hushed wonder; Cool dim scullery, one lamp over the trial tray as the single source, the bins in soft shadow, wide eyes
Complexity cue: O(n^2)
Wrong turn: Pack each line greedily with all that fits — aaa bb / cc / ddddd costs 16 where the table's aaa / bb cc / ddddd costs 10.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the whitewashed scullery with word rails in bins / a big-headed small girl with a finger on an earlier line tray holding a trial tray, a tortoise setting lines on the output tray, a tall man double-taking / slack tiles swelling into a square hanging off the tray / from the last word back: dp[i] = min over j of (width - length) squared + dp[j+1], last line free; next[i] records the cut

Reviewed image keys: memory-scenes/problems/strings/word-wrap/visual-cue.73049f1d0018.webp, memory-scenes/problems/strings/word-wrap/alternate/visual-cue.7b5cc6323355.webp
