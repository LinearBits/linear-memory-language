# imp-36-letter-combinations-of-a-phone-number — Memory Language room prompt

Setting: Locker wall: numbered lockers holding letter tiles, one locker per keypad digit, a branching tunnel under the floor.
Anchor: Tunneling the fork under locker 3, pickaxe mid-swing into the next fork, the tunnel ahead open, unheld two-tile baskets at finished ends.
Cast: bruno
Data staging: Digits 23: key 2 has a,b,c and key 3 has d,e,f. Nine outputs: ad,ae,af,bd,be,bf,cd,ce,cf.
Impossible moment: The letters rise out of locker 2 and hang over every fork Badger opens, one letter settling into each tunnel mouth as it is cut.
Tone: warm triumph; late golden light down the locker faces, motes drifting over the tunnel mouths, warm air, chins lifted
Complexity cue: O(s * 4^s)
Wrong turn: Nesting one loop per digit — the digit count is only known at run time, so the recursion has to be the loop nest.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the locker wall whose numbered lockers each hold their keypad letters / a miner badger tunneling a branching tunnel under the lockers, a tortoise laying a finished word out on the tray, a big bearded man watching / letters rising out of a locker to hang over the forks, one dropping into each tunnel mouth as it is cut / look up the current digit's letters, branch once per letter, recurse on the next digit, and record the path when the digits run out

Reviewed image keys: memory-scenes/problems/backtracking/phone-combinations.117156ea5313.webp, memory-scenes/problems/backtracking/phone-combinations/extended.642d7732e9ca.webp
