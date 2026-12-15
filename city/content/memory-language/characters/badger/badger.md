# Badger 🦡 — owner (non-human)

> Folder for Badger's art: drop the portrait, the full character sheet and every
> pose render here (`portrait.png`, `sheet.png`, `pose-*.png`). The spec below is the
> canon from `content/memory-language/grammar.md` v2.0; amend the doc, not this file.

## Identity
- **Owns (binding — fires when the reference solution uses it):** **Depth-first search** — walks a structure (cells, edges, children) by going deeply through one path or tunnel before trying another. **Badger inside a maze = DFS with recursive backtracking.** _BADGER ⇒ DFS_
- **Recognize at a glance:** Miner badger: headlamp helmet, overalls, pickaxe (paste block §3.6)
- **Signature verb:** Tunneling **one branch to the bottom** before climbing back — the current tunnel deepest, an abandoned side tunnel behind him with a chalk X at its mouth, untouched branches ahead still dark. **In a maze he digs a hand-deep trench along the tiles he has walked** — the trench is his path — the pickaxe mid-swing into the floor of the next open cell, dead-end trenches behind him ending at a chalk X on the panel, untouched corridors ahead smooth-floored. **Over a decision tree** (enumeration with no failing branch — subsets, permutations, combinations; §4.2) he tunnels a _branching_ tunnel, never a maze: a basket of the gathered items sits on the floor, unheld, at each finished tunnel end, the tunnel he is in still open ahead
- **Prop kit:** Pickaxe, headlamp, deep tunnel mouth, chalk X on dead ends (the X is his alone — §3.3); the hand-deep trench in a maze; the partition maze (§5) over a grid or graph; floor baskets at finished tunnel ends over a decision tree
- **What the student infers:** `dfs(node)`: visit, recurse into one neighbour fully, return, try the next; in a maze the recursion _is_ the backtracking — mark, descend, unmark on the way out; over a decision tree — choose, recurse, unchoose, collect at every leaf

## Verbatim paste block (§3.6(a) — paste unedited into every render prompt)
Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him.

## Faces (§8a(b) — fixed, never recast)
- **Working face (recipe):** Determination — brows down and in, lids narrowed, lower lip pushed out over a set jaw, head low, shoulders driving forward, weight on the front paw, pickaxe mid-swing, headlamp steady on the work
- **Reaction face (recipe):** Startle — brows shot up, mouth open, recoil half-step, weight back, pickaxe hand frozen mid-swing, free paw thrown up; ears back (paired with the body cue)

## Art brief — character sheet prompt
Produce a **character sheet** in the house style (see `../../assets/STYLE.md`): three-quarter
hero pose, front view, profile view, and one 200-px thumbnail crop, on a plain neutral
studio ground, no text. Costume, props and colours exactly as the paste block; the working
face from the table above; the prop kit laid out beside the figure as a flat lay. Never a
second character, never a room — this sheet is the canon every room quotes.
