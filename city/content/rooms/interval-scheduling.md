# interval-scheduling — Memory Language room prompt

Setting: Seaside hotel front desk: a wooden booking board of ledges and grooves, brass key hooks at every row's end.
Anchor: Ben lifts the earliest-finishing green slat [1,4], then points along the green [5,7] and [8,9] choices while Link watches.
Cast: ben, link
Data staging: Six input slats sorted by finish time: [1,4],[3,5],[0,6],[5,7],[3,8],[8,9]. Greedy selects exactly [1,4],[5,7],[8,9] and rejects the three overlapping alternatives.
Impossible moment: Exactly three compatible booking slats turn green in finish-time order while the three conflicting slats flush red on the board.
Tone: warm triumph; Golden-hour wash entering past the doorway at forty-five degrees, dust motes and long slat shadows
Complexity cue: O(n log n)
Wrong turn: Sort by start time, or by shortest duration — both keep an interval that swallows the rest of the day.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the seaside hotel front desk and its wooden booking board / Ben lifting [1,4] while Link watches three green accepted and three red rejected slats / compatible slats turning green and overlapping alternatives turning red on their own / sort by end time; take any interval whose start reaches the last end; update the last end

Reviewed image keys: memory-scenes/problems/greedy/interval-scheduling/extended.1fc906b15023.webp
