# prep-design-design-tic-tac-toe — Memory Language room prompt

Setting: A deep, walkable design workshop holds a miniature three-by-three board with row and diagonal counters inside one open bench machine.
Anchor: Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result.
Cast: dex
Data staging: staged input: {   "n": 3,   "moves": [     {"row": 0, "col": 0, "player": 1},     {"row": 1, "col": 0, "player": 2},     {"row": 0, "col": 1, "player": 1},     {"row": 1, "col": 1, "player": 2},     {"row": 0, "col": 2, "player": 1}   ] }; output: [0, 0, 0, 0, 1].
Impossible moment: Each move updates only its row, column, and eligible diagonals with +1 or −1; the winner appears when a line reaches absolute count 3.
Tone: steady craft; One task lamp lights the actor and changing miniature state across a deep, walkable workshop.
Complexity cue: O(1) per move
Wrong turn: Rescan every row, column and diagonal after each move — a full board sweep the counters make unnecessary.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep design workshop with its miniature three-by-three board with row and diagonal counters / Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result. / Each move updates only its row, column, and eligible diagonals with +1 or −1; the winner appears when a line reaches absolute count 3. / one signed counter per row, column and both diagonals; add plus or minus one per move and declare a winner when a counter's size reaches n

Reviewed image keys: memory-scenes/problems/design/design-tic-tac-toe/visual-cue.9e68a2d9ae7d.webp
