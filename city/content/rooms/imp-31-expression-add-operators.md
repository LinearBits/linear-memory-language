# imp-31-expression-add-operators — Memory Language room prompt

Setting: Compositor's bench: a trestle rail of digit tiles, an operator tray, a wall scale, branching tunnel beneath the boards.
Anchor: Pickaxe mid-swing into the times fork under the trestles, the fork ahead open, one unheld basket of a finished expression behind him.
Cast: prof-quest
Data staging: Digits 123 and target 6. The two valid expressions are 1+2+3=6 and 1*2*3=6.
Impossible moment: The pebbles the last addition dropped fly back out of the scale pan into Badger's paw and return multiplied when he swings at the times fork.
Tone: comic chaos; hard raking light from a swinging shop lamp, dust jolting off the trestles, shadows lurching across the rail
Complexity cue: O(n * 4^n)
Wrong turn: Building each finished expression as text and evaluating it afterwards — carry the running value and the last operand so the times case can undo it.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the compositor's bench with a digit rail, an operator tray and a wall scale / a miner badger recoiling mid-swing under the bench, a tortoise setting an operator tile, an explorer trudging back empty-handed / pebbles flying back out of the scale pan into the badger's paw and returning multiplied / at each index take every prefix as the next operand, recurse on plus, minus and times, and for times subtract the previous operand before adding its product; keep the path when the running value equals the target at the end

Reviewed image keys: memory-scenes/problems/backtracking/expression-add-operators.53b11c3ad0a1.webp, memory-scenes/problems/backtracking/expression-add-operators/extended.8c901a8ed7ea.webp
