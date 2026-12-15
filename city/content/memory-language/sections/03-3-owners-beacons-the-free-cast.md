## 3. Owners, Beacons & the Free Cast

Owners, beacons and modifiers carry technique meaning; inference cues add a bounded
relationship under those techniques:

- **Owners** (§3.1) — the four non-human characters. Each owns one technique. When the
  reference solution uses it, the owner MUST be in the scene — never dropped, only demoted
  to support (§4).
- **Beacons** (§3.2) — owner-free scene and body archetypes with **one stable meaning**
  each. A beacon is either built into the room (furniture) or **performed by any human**.
  A beacon that fires is, like an owner, never dropped.
- **Modifiers** (§3.3) — natural cues for helper steps, subordinate to whatever larger
  algorithm they serve.
- **Inference cues** (§3.7) — relationships with visible evidence for one or two inference
  steps. They never fire an owner rule, replace an anchor, or silently change a beacon's
  meaning.

**Humans own nothing.** Prof. Quest, H, Ness, Tya, Leo, Ben, Link, Bruno, and Dex are a
**free repertory** (§3.4): any of them may appear in any room when that is good for the
room — emotional fit, physical fit, variety, chemistry. No technique is tied to a human,
and a human's presence certifies nothing.

**One beacon per technique per room; beacons never mix their props.** Every beacon has an
exclusive prop signature; two techniques in one solution mean two beacons (or an owner and
a beacon), each complete and separate — the big head never carries the shuffled deck.
Where the solution genuinely uses both, the second is support (§4), smaller, feeding the
anchor.

### 3.1 Owners — the four non-human characters

Each row is binding presence: when the reference solution uses the technique, the owner is
in the scene. Their fixed faces are in §8a(b); their combos and bans are in §3.5.

| Owner           | Owns — fires when the reference solution…                                                                                                                                                                                        | Recognize at a glance                                                                                                                                                                                                                                                                                                                                                                                                           | Signature verb — what they are _always_ doing                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Prop kit                                                                                                                                                                                                                         | What the student infers                                                                                                                                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **BADGER** 🦡   | **Depth-first search** — walks a structure (cells, edges, children) by going deeply through one path or tunnel before trying another. **Badger inside a maze = DFS with recursive backtracking.** _BADGER ⇒ DFS_                 | Miner badger: headlamp helmet, overalls, pickaxe (paste block §3.6)                                                                                                                                                                                                                                                                                                                                                             | Tunneling **one branch to the bottom** before climbing back — the current tunnel deepest, an abandoned side tunnel behind him with a chalk X at its mouth, untouched branches ahead still dark. **In a maze he digs a hand-deep trench along the tiles he has walked** — the trench is his path — the pickaxe mid-swing into the floor of the next open cell, dead-end trenches behind him ending at a chalk X on the panel, untouched corridors ahead smooth-floored. **Over a decision tree** (enumeration with no failing branch — subsets, permutations, combinations; §4.2) he tunnels a _branching_ tunnel, never a maze: a basket of the gathered items sits on the floor, unheld, at each finished tunnel end, the tunnel he is in still open ahead                                                                                                                                                                                                                | Pickaxe, headlamp, deep tunnel mouth, chalk X on dead ends (the X is his alone — §3.3); the hand-deep trench in a maze; the partition maze (§5) over a grid or graph; floor baskets at finished tunnel ends over a decision tree | `dfs(node)`: visit, recurse into one neighbour fully, return, try the next; in a maze the recursion _is_ the backtracking — mark, descend, unmark on the way out; over a decision tree — choose, recurse, unchoose, collect at every leaf |
| **GIGABYTE** 🦖 | **Breadth-first search** — visits a structure ring by ring: distance layers, multi-source wavefronts, level order, hand-offs. **Gigabyte + maze = BFS.** _GIGABYTE ⇒ BFS_                                                        | Chubby teal lizard, purple spines, green glowing belly plate with a faint falling-dot pattern — no glyphs, no static, a soft self-glow that casts no light (§9; paste block §3.6)                                                                                                                                                                                                                                               | **Jumping to make physical concentric ground ripples** — he has just landed; inner rings already passed (visited, consumed), the current ring mid-lift, outer rings untouched. Several ripple centres meeting = multi-source; a ring visibly passing its push to the next = the hand-off. **In a maze the rings flow along the corridors and stop at walls**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Raised concentric rings frozen in the floor (wood, stone, tile), several centres when multi-source; the partition maze (§5)                                                                                                      | A queue processed level by level; distance = ring number; multi-source = seed the queue with every start; the frontier hands off to the next layer                                                                                        |
| **BUFFER** 🐢   | **Strings** — essential in every string problem; string matching is his second verb with the same meaning. **Two Buffers = compare two strings; two Buffers at opposite ends of one rail = palindrome check**                    | Green tortoise, round glasses, gray "BUFFERING…" cap                                                                                                                                                                                                                                                                                                                                                                            | Slowly carrying / laying **letter tiles** one at a time, unbothered, a trail of tile footprints behind. _Matching:_ a **short second rail** (the pattern) held under the long rail and slid along it — on a mismatch he slides the short rail forward by its own repeated head, never back to the start                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Letter tiles on a rail, tile footprints; the short pattern rail under the long text rail                                                                                                                                         | Iterate the characters; compare two strings position by position; from both ends inward = palindrome; the pattern-rail shove = the failure function in one move                                                                           |
| **MR. NULL**    | **Invalidity** — a placement or choice that breaks a **positional** constraint (attack lines and other line checks — row, column, diagonal, adjacency; non-positional checks stay with the human's recoil alone, §14 decision 3) | The series villain NULL: mute, kid-sized hole of TV static, blank white missing-pixel eyes; whatever it touches forgets itself. **Rendered as** a child-sized, child-shaped **flat cut-out silhouette** standing upright — hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white static, two small blank white square eyes, no mouth, no hand detail, no shadow of his own (paste block §3.6) | Standing perfectly still, **visible through a row, column, or diagonal doorway** from the candidate placement — a real door frame set on the attack line: in a wall, or free-standing on the floor for a diagonal, and then **built, not magical** — a jamb bolted to the tiles with a threshold and a hinged door swung open, so the only strange thing about it is who stands in it. **Sightline staging (binding):** the candidate tile, the doorway and Mr. Null lie on one straight floor line visibly continuous from the camera — the tiles along that row, column, or diagonal between candidate and doorway are the drained, patternless ones, so the line reads from any angle; the candidate sits in the near third of the plate and the doorway in the far third, the line running _away_ from the camera, never across it; a plain pale wall behind him. Seen along that line, Mr. Null fills the frame: _this choice is invalid_. He does nothing else, ever | The doorway on the line; nothing else — his body is the prop                                                                                                                                                                     | The constraint check fails along that line — `if not valid(choice): continue`; the attacked square, the violated constraint, the choice the loop skips                                                                                    |

Owners are certificates: **Gigabyte in a room means BFS is in the solution; Badger means
DFS; Buffer means strings; Mr. Null means a choice in frame is invalid.** They never appear
off-technique, and no human presence certifies anything (§3.4). **Mr. Null is a marker,
never an anchor** — his rules are in §3.5 and §13 (Null law).

### 3.2 The Beacon Lexicon — owner-free archetypes, one stable meaning each

Every row is binding: the meaning never drifts, the props never mix. A performed beacon
is performed by any human; a furniture beacon stands in the room. Each row gives the
beacon, its stable meaning, **what the student infers** (the implementation idea in one
clause), the **working face and body recipe** the performer holds — mechanical
(brow / lids / mouth / head / weight / hands), never an emotion noun alone (§8a) — and the
**confusable-with guard**: the one detail that keeps the beacon apart from its false
friends, binding in frame (§13 Beacon law). Every beacon must read at thumbnail, in
grayscale, and in profile (§9); its thumbnail class is listed after the tables and its
paste block for the prompt is in §3.6.

**Paradigm family** — the shape of the whole solution.

| Beacon (`id`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Stable meaning                                                                           | What the student infers                                                                                                                               | Working face & body recipe (performer)                                                                                                                                                                                                                                                                                                                                                                                                                                    | Confusable with → the guard (binding)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **DP direction proportions** `big-head` — choose exactly one mutually exclusive silhouette from the algorithm. **Top-down memoization:** only the mind/head is enlarged in both axes: the cranium is at least 1.5 times canonical width and 1.3 times canonical crown-to-chin height (hair alone never counts), with head height at least three times chin-to-sole body height (3:1). The head occupies at least 75% of the visible figure above a pencil-thin body reduced to about 50% of canonical height and thickness; keep that small body visible. **Bottom-up tabulation:** the face/head and chest/upper torso are reduced to about 50% of canonical scale, while the waist-to-sole lower body is exactly three times the waist-to-crown upper part (3:1), occupies about 75% of the figure, and is unmistakably larger. Hands and feet stay canon-sized; face, hair and costume identity stay canonical; the chosen ratio must remain obvious at 200 px, in grayscale and in profile | Dynamic-programming direction: enlarged mind/head = top-down memo lookup; enlarged lower body = bottom-up construction from base cases | Top-down: check `memo[state]` before recursing. Bottom-up: initialize the base state, then build `dp[i]`, `dp[r][c]`, or rolled `prev`/`curr` state from already completed lower/earlier answers | **Top-down:** calm "already know it": brows level, lids half-lowered, small closed smile, head tilted toward the cached answer, one finger already resting on it. **Bottom-up:** calm upward build: brows level, mouth closed, gaze on the next state, one foot planted at the base/earlier state, one hand indicating a completed lower/earlier answer and the other placing the next answer | → `minions`: neither state is a uniformly half-height copy; a second performer copy is allowed only for the scoped array-dimension rule (§3.4), at full size with the same silhouette. → the chibi canon: top-down must have the wide-and-tall head with at least a 3:1 head-to-body ratio and bottom-up must have the exact 3:1 waist-down-to-waist-up ratio with the face/chest visibly halved; normal proportions, a 1:1 or 2:1 ratio, or combining both distortions on one body are invalid. → `tile-march`: a value built from earlier solved cells uses the bottom-up silhouette, not the march. → `rolled-sheet`: the same bottom-up body rule applies, while the clipboard and torn pages distinguish rolled state from a retained table |
| **Rolled sheet** `rolled-sheet` — **no-table bottom-up sub-cue of `big-head`:** the performer wears the bottom-heavy 3:1 waist-down silhouette, with face/head and chest about half canonical scale, while holding one loose sheet on a clipboard as large as the compact upper torso (§9 scale-up); every earlier page is torn out and dropped in a bin at the performer's boot; the sheet carries only two marks — two small numerals or two tally groups, one above the other — nothing else written, and the torn pages show no writing; never a retained 1-D or 2-D table in frame | Rolled-state bottom-up DP: only live recurrence values in `O(1)` auxiliary space | keep only the live recurrence scalars, such as `prev` and `curr`; compute the next value from completed earlier values before overwriting them | Calm upward build; clipboard tilted toward the work, one foot grounded at the earliest state, the free hand dropping a torn page into the bin **without looking**; the compact head never turns to the bin | → `big-head` with a retained table: no table, grid, or row of answers anywhere in frame — the bottom-heavy body carries bottom-up direction and the bin of torn pages is the no-table tell. A rolling row whose width grows with input still costs `O(k)` space, not this constant-state cue |
| **Greedy grab** `greedy-grab` — a person taking the best visible item _now_ from a graded **row of objects** (largest, or frontmost), that item already in hand, a gap left where it stood, the rest untouched — the gradient visible by size or position (or a sorted collection from §3.3)                                                                                                                                                                                                                                                                                                                                            | Greedy choice: the locally best pick every step, never revisited                         | order by the key (size, position, a sorted collection from §3.3), take the best, move on — no lookback                                                | Decisive grab: brows high and relaxed, eyes on the item in hand (not the row), open grin, chest out, weight rocked onto the front foot, the grabbing hand closed, the other hand already reaching for the next                                                                                                                                                                                                                                                            | → the sorting modifier: the grab leaves a visible gap in the graded row; a sorted run alone has no gap and no hand on it. → `shelf-rank`: greedy is a horizontal row of objects with a gap and no bin; the heap is a vertical shelf with a bin or output row and no gap (the slot refills). → `minion-basket`: one closed hand on one item; the basket is held out in both hands                                                                                                                                                                                                   |
| **Minions** `minions` — a main human with smaller matching copies of themselves — **at most 3 visible smaller copies of the same human**, one generation, same costume colours, same hair, same beard or glasses, **each minion the main human shrunk uniformly, the top of its head at the main human's waist**, standing on the floor, never overlapping the main human's silhouette, each busy on its own part of the same job; **only one minion at a time shows its face** — a working minion is seen from behind or head down                                                                                                     | Divide and conquer: subproblems return partial results                                   | split the input, recurse on the halves, combine on the way back (merge sort, quick sort, D&C maxima)                                                  | Main human — receiving combiner: brows lifted, lips parted, chin level, **arms out at waist height, palms up, ready to combine**, weight centred; at the merge instant (two fronts in hand) the _two-fronts comparison_ (§8a vocabulary) is the working face instead — spec notes "appraisal instant". Minions: heads down, brows level, lips pressed, eyes on their own half, hands busy — the main human's _features_ at small scale, never the main human's expression | → `big-head`: minions keep canon head-to-body proportion at half height; a minion never wears a big head, long arms, or any other body beacon. → `family-table`: the D&C table is one continuous table; the family table is two visibly different tables butted with a seam. → the cast: a minion is never a second cast member — the main human shrunk, nothing else                                                                                                                                                                                                              |
| **Laughing minion with a basket** `minion-basket` — a matching minion returning laughing with a basket or concrete result, **the basket held out in both hands at arm's length**                                                                                                                                                                                                                                                                                                                                                                                                                                                        | A subproblem has succeeded and is returning a value for combination                      | `return combine(left, right)` — the recursive call came back holding something                                                                        | Success: brows up, eyes crescent, mouth open wide in a laugh, chin up, basket held out at arm's length in both hands, weight forward on the front foot                                                                                                                                                                                                                                                                                                                    | → `greedy-grab`: two hands on a held-out basket versus one closed hand and a gap in a row. → the accumulation vessel (§3.3): a basket in frame is always a result that came back or was collected (held out here; on the floor at Badger's finished tunnel ends, §3.1) — never a running total                                                                                                                                                                                                                                                                                     |
| **Sad empty-handed return** `sad-return` — a character returning sadly, empty-handed, from a road or branch, walking back along their own footprints — a straight out-and-back pair of tracks, the body coming back                                                                                                                                                                                                                                                                                                                                                                                                                     | A failed recursive branch: undo the latest choice and backtrack                          | the call returned false — `path.pop()` / restore the state, try the next candidate                                                                    | Failure: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, both palms turned out and empty, weight back on the heels, walking, facing back the way they came — never a half-turn, never standing still                                                                                                                                                                                                                           | → `looping-footprints` / `two-walkers`: a straight out-and-back pair of tracks with a body coming back; looping is a closed ring of prints with a body stopped on it. → the visited modifier: visited prints have no body walking them back. → the reversal modifier: one figure walking back is the sad return; a reversed row is a whole row turned about, standing still, no footprints. → `null-doorway`: the returner never stands at the candidate tile — when both appear, a second human at the candidate carries the recoil (§3.5)                                        |
| **Barrier before the walk** `barrier` — a road or branch closed with a physical barrier — a **striped bar or sawhorse** across its mouth at floor level (never a chain: chains are lists; never boards: boards are the trap door, §8b) — before anyone has walked it; always at a fork with at least one open sibling branch beside it, inside the structure, never on the entry wall; the ground beyond unmarked and dark                                                                                                                                                                                                              | Pruning / branch-and-bound: cut the branch before descending                             | `if bound >= best: continue` — the test runs _before_ the recursive call; the subtree is never visited                                                | Firm refusal (cut before entering): brows level, mouth closed and firm, chin down, **one hand lowering the bar while the body already turns away**, gaze past the barrier to the next open branch; no footprints beyond the bar                                                                                                                                                                                                                                           | → the trap door (§8b): a striped bar or sawhorse at floor level across a branch mouth, never door-sized, never boarded; the trap door is boarded, dust-coloured, on the flanking entry wall. → `null-doorway`: Mr. Null stands in an _open_ doorway on the attack line; nothing bars it. → `re-link`: no chain anywhere near a barrier                                                                                                                                                                                                                                             |
| **Gear nest** `gear-nest` — mechanical gears visible inside a real functioning clock, lift, press, or machine, each wheel driving one or two visibly smaller identical ones — the count is the number of recursive calls per frame (§3a) — the smallest stamped `1`; the works are never on a bench, never touched, and host no other furniture inside                                                                                                                                                                                                                                                                                  | Pure recursion: smaller gears repeat the same job and the smallest gear is the base case | `f(n)` calls `f(n-1)` … down to the base case, then unwinds                                                                                           | Unmanned by default. **A human at the works is a watcher, never the drive** — hushed wonder: lids wide, mouth parted, brows high, hands still, leaning toward the open works, head craned toward the smallest gear                                                                                                                                                                                                                                                        | → `open-machine`: gears are exposed, meshed, unmanned and untouched, never on a bench; the design machine sits on a bench with hands inside it, shows miniature structure furniture (hooks, plates, a rope-line, bins, a miniature chain) and never a gear                                                                                                                                                                                                                                                                                                                         |

**Structure-transform family** — the solution rebuilds the structure.

| Beacon (`id`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Stable meaning                                                                                                             | What the student infers                                                                                                         | Working face & body recipe (performer)                                                                                                                                                                                                                                                                           | Confusable with → the guard (binding)                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Family table** `family-table` — two groups' tables pushed together into one family table, a visible seam where they meet; each table carries a cluster of one kind of object (mugs on one, plates on the other), distinct from the other table's, **no people seated**; the root is a single larger chair at the head of the joined table; `find` = chairs dragged up toward the head chair; union by size = short straight drag scuffs under the smaller table's legs ending at the seam, the larger table undisturbed with its head chair, scuffs nowhere else (`drag-scuffs`, §5); the performer's hands one per table    | Union-find: join two sets; the root is the family head                                                                     | `union(a, b)` attaches one root under the other; `find` walks to the head chair (path compression: chairs dragged up the table) | Joining joy: brows soft, eyes open, closed-mouth smile, chin up, arms wide over the joined tables, one hand flat on each, weight centred                                                                                                                                                                         | → `minions`' table: the family table is two visibly different tables butted with a seam; the D&C table is one continuous table. → `shortest-rope`: its tables stand apart, tied by rope, never butted                                                                                              |
| **Shortest rope first** `shortest-rope` — the two nearest tables tied with the shortest rope on the floor; ropes of visibly different lengths laid out; one slack rope dropped because both its ends already sit at one table                                                                                                                                                                                                                                                                                                                                                                                                  | Minimum spanning tree (Kruskal): cheapest edge first; skip any edge that closes a loop                                     | sort edges by weight; `if find(u) != find(v): union and take` else skip                                                         | Appraising: one knee down, one eye narrowed to a slit with the cheek pushed up, head tilted toward the ropes, lips pressed, fingers pinching two ropes to compare, the dropped rope behind the heel                                                                                                              | → `family-table`: tables apart and tied, never butted; the dropped slack rope is the tell. → `re-link`: ropes lie on the floor between tables, never hang from a ceiling                                                                                                                           |
| **Re-link** `re-link` — welding two chains into one, or reversing a chain link by link, each link clipped to its next only — both ways only when the spec declares a doubly linked list (§5) — under the chain-workshop ceiling                                                                                                                                                                                                                                                                                                                                                                                                | Linked-list surgery: pointer rewiring                                                                                      | `prev, curr, nxt` — re-point one link at a time; merge by taking the smaller head                                               | Live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the live link, unhurried shoulders, weight even; at the merge instant (two chain heads held side by side, the smaller chosen) the _two-fronts comparison_ (§8a vocabulary) is the working face — spec notes "appraisal instant"   | → the reversal modifier: the modifier turns the data row about; `re-link` is the hands on the live link re-clipping it (a reversed list shows both: clips pointing the other way behind the hands). → `barrier`: a chain never crosses a branch mouth — chains hang from the workshop ceiling only |
| **Hotel booking board** `booking-board` — a plain wooden wall board of horizontal ledges (rows = rooms) with shallow vertical grooves (columns = days); bookings are smooth coloured wooden slats lying along a ledge, overlapping where they overlap; a vertical brass rod (the current-day divider) slides in the grooves; **each row ends in its own key hook at the board's edge — part of the board, one real brass key with a round blank tag per row, never a separate pegboard**; cast portraits ride the slats as small round pinned cards (§3.4 rule 5); **no writing, no numbers, no header anywhere on the board** | Sweep line, active intervals, overlap counting, room allocation; merging = overlapping bookings fused into one longer slat | sort by start; sweep a line across; count what crosses it (keys out = rooms in use); merge when `start <= current_end`          | Counting focus: brows level, lips slightly pursed, head tilted, eyes on the slats under the hands. **Sweep instant:** one finger on the divider, the other hand holding a key. **Merge instant:** both thumbs pressing two overlapping slats into one longer slat, the divider parked at the merged slat's start | → the key cabinet (§5 hash map): the board's keys hang from its own row ends; the entry-hall pegboard never appears in an intervals room. → `shuffled-deck`: portraits are face-up cards pinned to slats; the deck is face-down and in hand                                                        |

**Traversal family** — the solution walks the structure (owners Badger and Gigabyte,
§3.1, plus these).

| Beacon (`id`)                                                                                                                                                                                                                                                                                                  | Stable meaning                                                                                                                                                      | What the student infers                                                                                                                                                                                              | Working face & body recipe (performer)                                                                                                                                                                                                                                                     | Confusable with → the guard (binding)                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tile march** `tile-march` — a person marching tile by tile across the tiled floor applying the same rule — tiles behind flipped to the opposite checker shade (or turned face-down if the tiles carry marks), the boundary a crisp line at the trailing heel, tiles ahead untouched                          | Matrix simulation: the same rule applied cell by cell, in place — each tile changes by the board's _current_ state alone (neighbours' present values, a fixed rule) | nested loops over rows and columns; mutate in place (or into a copy); past and future visible — if a tile's new value is built from earlier _answered_ tiles in a retained solution table, use the bottom-up state of `big-head` on the tiled floor, not the march | Metronome determination: brows level, jaw set, eyes on the next tile only, mouth closed, arms swinging evenly, weight mid-stride                                                                                                                                                           | → bottom-up `big-head` on a grid: no waist-down 3:1 silhouette, no hand indicating a completed solved tile, no solution table — only the flipped/unflipped boundary at the heel. → the visited modifier: the flipped tiles are the march's own trail; no footprints       |
| **Looping footprints** `looping-footprints` — one walker's own footprints looping back under their feet — a closed ring of prints, **the fresh print landing inside an older one** (visited-modifier family, §3.3)                                                                                             | Cycle detection by a visited set: you have been here before                                                                                                         | `if node in seen: return True`; `seen.add(node)`                                                                                                                                                                     | Been here before: stopped mid-stride, head down at the old print under the boot, brows up, mouth slightly open, weight caught on the back foot                                                                                                                                             | → `two-walkers`: one walker, one stride length. → `sad-return`: a closed ring, not out-and-back. → the visited modifier: a body is stopped _on_ the ring                                                              |
| **Two walkers** `two-walkers` — two walkers on one looping path, the rear one taking strides twice as long (one print of his for every two of the other), about to land in the slow walker's print; performed by two humans (`performer:` names both, slow walker first); Buffer is never either walker (§3.5) | Cycle detection by fast and slow pointers (Floyd)                                                                                                                   | `slow = slow.next; fast = fast.next.next; if slow is fast: cycle`                                                                                                                                                    | Fast walker: long stride, eyes on the slow walker's back, arms pumping, mouth closed, weight on the front foot. Slow walker: the been-here-before recipe — stopped mid-stride, head down at the print about to be landed in, brows up, mouth slightly open, weight caught on the back foot | → `looping-footprints`: two walkers, two stride lengths, one ring. → `long-arms`: walkers on a path, never a figure spanning a row with stretched arms                                                                |
| **Lamp at the junction** `lamp-carrier` — a human carrying a lamp at the lantern corridor junction (§5), the lamp raised to shoulder height against negative space, stepping toward the next-brightest doorway (§3b bindings)                                                                                  | Shortest path on a weighted graph (Dijkstra family): settle the nearest unsettled node next                                                                         | a priority queue by distance; pop the nearest; relax its neighbours                                                                                                                                                  | Held-breath focus: brows level, lids wide, mouth closed, head turned to the next-brightest doorway, lamp raised to shoulder height, weight on the toes                                                                                                                                     | → `too-hot-too-cold`'s heat lamp: the carried lamp is in hand at the junction; the heat lamp is wall-mounted and never held. → the visited modifier's reached lamps: those are the junction's fixtures, never carried |

**Search & order family** — the solution finds or orders things.

| Beacon (`id`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Stable meaning                                                                                   | What the student infers                                                                                                                     | Working face & body recipe (performer)                                                                                                                                                                                                                                                                                                 | Confusable with → the guard (binding)                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **One real sliding window** `sliding-window` — one **glassless rectangular wooden frame**, as tall as a letter tile and spanning 3–5 tiles, standing upright on the rail so the tiles inside it are fully visible; one hand flat on each upright; never a glazed or wall-mounted window                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sliding-window technique                                                                         | two indices; expand the right edge, shrink the left while the window is invalid                                                             | Leading-edge focus: brows level, eyes locked on the frame's leading edge, small closed-mouth smile, leaning in, a hand on each upright, weight forward                                                                                                                                                                                 | → `two-windows`: the one real window spans several tiles and always has a hand on each upright; two windows are two one-tile frames on parallel rails with no hand on either. → `long-arms`: a frame is furniture, arms are body — a long-arms room has no frame anywhere                                                                                                                                                                  |
| **Two real sliding windows** `two-windows` — two glassless frames, **each exactly one tile wide — a point, not a range — one on each of two parallel rails**, untouched tiles around them; static cue only, no visible motion required; a furniture beacon, `performer: none`                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Two-pointer technique — two independent indices over two sequences (selector below)              | `i` on one sequence, `j` on the other, each stepping forward on its own rule (merge two sorted arrays, compare version strings, interleave) | Furniture — no performer face. Any human in frame is a support performer of another fired beacon or the room's `witness:` (reaction aimed at the oddity); no human stands idle between the frames                                                                                                                                      | → `sliding-window`: two one-tile frames with no hand on either; the one real window spans several tiles, a hand on each upright. → `long-arms`: windows are furniture, arms are body — never both in one room                                                                                                                                                                                                                              |
| **Long reaching arms** `long-arms` — a human whose arms stretch to span a sequence or interval, one hand on each end. **Proportion spec:** arms at least three times canon length, straight (elbows locked), held horizontal at shoulder height, sleeves stretched to match; each hand flat on its end object; torso and legs canon; the span wider than the figure is tall                                                                                                                                                                                                                                                                                                                                                         | Two pointers spanning a sequence or interval                                                     | `l, r` on one sequence, moving one each step — converging from the ends, or the write hand trailing the read hand (selector below)          | Stretched concentration: brows raised, lips pressed, head and eyes turned to the hand about to move (the shorter side), the other hand still anchored, weight square                                                                                                                                                                   | → `two-windows`: arms are body, never furniture; a long-arms room has no window frame anywhere. → the chibi canon: only the performer has stretched arms — the prompt carries the limb contrast line (§12). → two Buffers (§3.5): on strings the tortoises span; long arms never do                                                                                                                                                        |
| **Too hot, too cold** `too-hot-too-cold` — a hot-and-cold shower, coffee, oven, lamp, or thermostat inside a narrowing place; the performer tests the midpoint. **Hosts, tightened:** the lamp is always a wall-mounted heat lamp, never held or carried; the thermostat a plain dial without numerals; on a bin run the host is a row of identical vessels (jars, mugs, bowls), odd in count (5 or 7), graded from frost-rimed at one end to steaming at the other. **Temperature tells are steam (thin rising wisps) and frost (white rime), never glow.** The tested thing sits at the **exact middle of what remains open**, and the closed-off part is **visibly half** of what was open (sliding partitions, stacked grooves) | Binary search: test the midpoint and discard the impossible half                                 | `lo, hi, mid`; compare at `mid`; move `lo` or `hi` past it                                                                                  | Comparison: testing hand ON the midpoint; head jerked back, brows up, mouth open (too hot) OR leaning in, brows knotted, lips pursed (too cold); the other hand already pushing the discarded half away (a partition, a lid); weight shifted off the rejected side                                                                     | → `lamp-carrier`: no lamp is ever in hand here. → `split-staircase`: partitions and vessels on one run, never flights. → `null-doorway`: the midpoint hand stays ON the tested thing, mouth open, steam or frost on it; invalidity withdraws the hand holding the piece, mouth tight                                                                                                                                                       |
| **Split staircase** `split-staircase` — a staircase that splits at every landing (at most three landings visible — §3a's ≤3-deep rule, mirrored); a comparison at the landing rejects one flight and continues down the other — **the rejected flight visibly discarded: dark, roped, or folded**; the target value rides on a tag at the performer's chest or on the open palm, never in a third hand                                                                                                                                                                                                                                                                                                                              | Binary-search-tree lookup: compare at the node, discard one subtree, descend into the other      | `if target < node.val: go left else go right`, one landing per level                                                                        | Squint-and-choose: one eye narrowed to a slit with the cheek pushed up, chin tucked, head tilted from the landing's value to the chosen flight, **the performer at full height on the landing facing DOWN the well, one boot already on the chosen flight, the free hand a flat palm held toward the discarded flight**                | → the depth-scale body (§5 Tree): the depth-scale body stands still on a landing facing UP the well, palm on that landing's rail, a flight above and below; the BST performer faces DOWN, one boot on the chosen flight, palm to the discarded one — and in a split-staircase room the performer at full height on the landing _is_ the depth-scale body. → runtime danger (§7a): room-wide fire spread is ambient, while the actual staircase remains the data structure and lookup action |
| **Taller arrival** `taller-arrival` — a canonical human arriving at the exposed end of a height-ordered canonical lineup causes each shorter lineup member there to step aside. **The performer's height is the arriving value:** choose distinct canonical humans whose established frames make the required comparison legible; Tya, Dex and Ness are the default lineup and H the default arrival when all exposed values pop. The lineup recedes in depth from its exposed near end; yielding members step a half-pace sideways out of line so the gap reads at thumbnail; no identity repeats and every face, hair, costume and palette remains canonical                                                                                                                                 | Monotonic stack: pop until order is restored                                                     | `while stack and stack[-1] < x: stack.pop()`, then push `x`; each popped one is answered by the arrival                                     | Arrival — brows up, mouth closed with the corners up, chin up, chest forward, mid-stride. The yielding lineup members — resigned step-aside: brows soft, lids down, mouth flat, shoulders down, a half-turn away, weight on the outside foot                                                                                           | → `shelf-rank`: the monotonic stack is people on the floor; the heap is objects on a shelf — never people on a shelf, never objects stepping aside. → `height-lineup` alone: no additional arrival stands at its exposed end and no lineup member is mid-step-aside. → generic people: forbidden; every visible person is canonical                                                                                                                                       |
| **Shorter arrival** `shorter-arrival` — the inverse histogram-stack cue: a shorter canonical human arrives at the exposed right end of a height-ordered canonical lineup; taller people to the left yield a half-step while the newcomer stays grounded. Preserve each canonical identity and the rightmost-shortest screen direction. | Monotonic increasing stack: pop taller histogram bars when a shorter height arrives | `while stack and height[stack[-1]] > x: stack.pop()`, then push the current index; the popped bar gets its right boundary | Arrival — brows up, mouth closed, chin up, one foot entering; yielding taller people keep resigned half-turn and hands down | Use only when the actual pop condition is greater-than on a shorter arrival, especially largest rectangle in a histogram. `taller-arrival` remains the less-than pop and must never be substituted for this inverse. |
| **Shelf rank** `shelf-rank` — the trophy shelf (§5) whose slots are a visible size order with the watched extreme in the top slot; the performer's one instant is a **re-ranking** — bounded (exactly k slots): the newcomer lifted into its graded slot, the loser tipping into the bin below; unbounded: the top trophy lifted off onto the output row while the next-best slides up one slot                                                                                                                                                                                                                                                                                                                                     | Heap push/pop loop (size-k heap, k-th largest, top-k, merge-k, a priority queue popped in order) | `heappush` / `heappop`; `if len(heap) > k: heappop`; `while heap: pop the best`                                                             | Gatekeeper's appraisal (keeping only the top): brows drawn down, chin tucked, lips pursed, eyes on the watched top slot only, **one hand lifting the newcomer to its slot, the other already nudging the loser over the edge — or lifting the top trophy off onto the output row** — push and pop in one body, weight on the back foot | → `greedy-grab`: a vertical shelf in size order with a bin or output row and no gap (the slot refills); greedy is a horizontal row with a gap and no bin. → the plain stack (§5): a heap shows size order and a re-ranking; a stack shows a plain tower and no order, and no human lifts its plates. → `taller-arrival`: objects on a shelf, never people                                                                                  |
| **Shuffled deck** `shuffled-deck` — a shuffled face-down deck of cards, **as big as a loaf of bread and fanned in an arc so every back shows** (§9 scale-up); one card drawn blind and held high. **Three frozen instants:** _pivot_ — the drawn card standing at a partition divider; _reservoir_ — the deck growing one card per item passed, the drawn card held high; _shuffle_ — the drawn card being swapped into the bin the walker stands at, bins already passed turned face-down (the visited modifier), **no divider**                                                                                                                                                                                                   | Random choice or randomized selection (a quickselect pivot, a reservoir keep, a shuffle)         | `random.randrange`; a random pivot; keep the k-th with probability `1/k`                                                                    | Blind draw: head turned fully away from the deck, eyes shut, brows high, mouth a small round "o", the drawn card held high at full arm's length, the deck fanned in the other hand, weight back                                                                                                                                        | → `booking-board` portraits: the deck is face-down and in hand; portraits are face-up cards pinned to slats. → the partitioning modifier: the divider stands only in the pivot instant; a shuffle room has none                                                                                                                                                                                                                            |

**Data cue** — the user's one lexicon row that is not a technique. It is listed here so the
lexicon is complete, but it is **staging** (§6): it never anchors, never sits on the §4
ladder, and costs one DATA group, not a character.

| Beacon (`id`)                                                                                                                                                                                                                                                                  | Stable meaning                                                     | What the student infers                      | Face & body (canonical people-as-data)                                                                                                                                                                                    | Confusable with → the guard (binding)                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Height lineup** `height-lineup` — a height-ordered lineup of 2–3 distinct canonical humans chosen from Tya, Dex, Ness and H (people as data, §6), exact face, hair, costume and palette, one grounded row; **screen direction is binding: the rightmost person is shortest and every person is taller moving left, so right-to-left reads small → large** | Greater value — a data cue, not a technique: it stages comparisons and makes Sorting rooms inferable without numerals | the values themselves; heights are the array | Unyielded lineup members hold the waiting-in-order posture (brows level, hands at the sides, weight even); members at the exposed end hold the step-aside (§8a); identity and costume remain unchanged and carry no algorithm meaning | → `taller-arrival`: the bare lineup has no additional arrival at its exposed end. → generic people: forbidden; no anonymous avatar, grey coverall figure or mannequin. → the trophy shelf: people remain grounded on the floor, never objects on a shelf. → the frequency piles: piles are goods, never people |

**Substrate & structure-star** — the solution is arithmetic, bits, or the structure
itself.

| Beacon (`id`)                                                                                                                                                                                                                                                                                                                                                                                                                                 | Stable meaning                                                              | What the student infers                                                                     | Working face & body recipe (performer)                                                                                                                             | Confusable with → the guard (binding)                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Chalk pair** `chalk-pair` — a chalked transformation pair on a board at chest height: object A, chalk arrow, visibly changed object A′ (3 coins → 9 coins), the objects and the arrow spanning a table top (§9 scale-up); the chalk arrow is math's alone — the chalk X is Badger's dead end only, and there are no chalk ticks (§3.3)                                                                                                      | Math / cipher: a closed-form mapping                                        | the formula or mapping applied directly — no search, no table                               | Transformation wonder: eyes and mouth round, brows high, arms lifted, chalk mid-air, weight on the toes                                                            | → Badger's chalk X: the pair is A, arrow, A′ on a board at chest height; the X sits at a tunnel mouth only                                                                                                                                                   |
| **Byte switches** `byte-switches` — **exactly eight identical toggles in one horizontal row** at shoulder height on a plain wall — hand-sized levers on a board as wide as the performer's arm span (§9 scale-up), never tiered or stacked, no panel door, no hierarchy — some on, some off, one being flipped                                                                                                                                | Bit manipulation                                                            | masks, AND, OR, XOR, shifts — the answer lives in the bits                                  | Methodical: brows level, lips pressed, index finger on one switch, the arm along the row, eyes on that switch, head still                                          | → the breaker panel (§5 segment tree): a hinged metal panel of tiered switches in three sizes, each upper switch visibly spanning the ones beneath, mounted with its top above head height — never a single flat row of eight                                |
| **Magnifying glass** `magnifying-glass` — a **dinner-plate-sized** magnifying glass held over the furniture's telling detail, brush in the other hand; **the telling detail under the lens is always the structure's operation frozen** — a tag hanging on the one hook that matches it, the top plate alone lifted, the front of the rope-line being served — never an idle piece of furniture                                               | The data structure itself is the idea (structure-star rooms, §4.3)          | pick the structure: a hash map's `O(1)` hook, a stack's top-only plate, a queue's rope-line | Detail fascination: leaning in past comfort, lens an inch from the detail, head craned over it, lids wide, mouth slightly open, brush paused, weight over the toes | → `shelf-rank` / the plain stack: under the glass the top plate is lifted a hand's width by no human — a human lifting from a shelf is the heap. → every performed beacon: the glass never appears beside another beacon's props (structure-star rooms only) |
| **Open machine** `open-machine` — both hands inside the open-panel machine on the workshop bench (§5; the design course, §4.4); the machine's internals are **miniature data-structure furniture (hooks, a plate tower, a rope-line, bins, a miniature chain for a cache's list) — never gears**; its front carries one control per public method — a feed slot, one lever or crank, a delivery lip — at most three (§5 implementation props) | Designing the object: its API is the room, its internals are the structures | the class and the structures it holds (the LRU's map + list, the rate limiter's queue)      | Absorbed: lids lowered, mouth slightly open, head tilted as if listening to the mechanism, wrists deep in the panel, weight on the elbows                          | → `gear-nest`: the design machine sits on a bench, has hands inside it and no gear; the gear nest is never on a bench, never touched, hosts no other furniture                                                                                               |

**Validity marker** — the owner Mr. Null, listed here so the lexicon is complete.

| Beacon (`id`)                                                                                                                                   | Stable meaning                      | What the student infers                                            | Working face & body recipe                                                                                                                                                                                                                                                                                                                                      | Confusable with → the guard (binding)                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mr. Null through a doorway** `null-doorway` — Mr. Null visible through a row, column, or diagonal doorway from the candidate placement (§3.1) | That placement or choice is invalid | the constraint check fails here — `if not valid(choice): continue` | Mr. Null: none — blank white eyes, no mouth, perfectly still. The human at the candidate (a support performer of `null-doorway` when the anchor is the sad return, §3.5): **invalidity recoil — brows up, lids wide, mouth pulled tight, head pulled back, the piece held back against the chest in the withdrawn hand, weight back and away from the doorway** | → `barrier` / the trap door: Mr. Null stands in an _open_ doorway on the attack line, never barred, never boarded. → `sad-return`: the recoil body stands at the candidate; the returner walks a different row back — one body never does both (§3.5). → `too-hot-too-cold`: the recoiling hand here is withdrawn holding the piece, mouth tight; the midpoint hand stays on the tested thing, mouth open |

**Two-pointer selector (binding).** Converging pointers, or two pointers on ONE
sequence (`l, r` inward; read/write; a same-array partition) → `long-arms`, always. Two
independent forward indices over TWO sequences (merge two sorted arrays, compare version
strings, interleave) → `two-windows`, one one-tile frame on each of two parallel rails,
`performer: none`. Fast and slow pointers on a linked list → `two-walkers`. Two strings,
or the two ends of one string, compared character by character → **two Buffers** (§3.5),
and neither `long-arms` nor `two-windows` fires. A room never contains both a long-arms
performer and a window frame; the spec notes name which clause fired.

**Thumbnail classes (binding).** Every beacon states how it reads at ~200 px, and the
prompt's `[BEACON]` line repeats that tell (§12, §13 thumbnail test):

| Class | Reads by                                                   | Beacons                                                                                                                                                                                                                                                                                | Rule                                                                          |
| ----- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **S** | body or furniture silhouette alone                         | `big-head`, `rolled-sheet`, `long-arms`, `minions`, `minion-basket`, `taller-arrival`, `sad-return`, `two-walkers`, `split-staircase`, `sliding-window`, `two-windows`, `gear-nest`, `booking-board`, `family-table`, `tile-march`                                                     | the silhouette carries its proportion spec and contrast line where one exists |
| **P** | a prop held above the shoulder line against negative space | `shuffled-deck` (card high), `shelf-rank` (trophy lifted), `lamp-carrier` (lamp raised), `chalk-pair` (arms up at the board), `byte-switches` (arm along the row)                                                                                                                      | the prop is scaled up (§9) and held above the shoulder line                   |
| **D** | its setting                                                | `magnifying-glass` (at the cabinet), `re-link` (under the chains), `shortest-rope` (on the floor between tables), `looping-footprints`, `barrier`, `greedy-grab`, `too-hot-too-cold` (in the narrowing place), `open-machine` (at the bench), `null-doorway` (the doorway on the line) | anchors only in a setting whose silhouette names the family                   |

### 3.3 Natural Implementation Modifiers — helper steps, subordinate by design

Modifiers name the small implementation moves. They are binding in meaning and **remain
subordinate** when they support a larger algorithm: drawn into the data, the floor, or the
performer's hands — never as a second focal action, never with a performer of their own,
never outshining the anchor. They cost no character. A modifier anchors only when it is the
whole solution (a pure sort, a pure count) — then it is performed like a beacon, by any
human.

| Modifier                                 | Natural cue                                                                                                                                                                                                                                                                | What the student infers                                                  | How it rides under the anchor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Confusable with → the guard (binding)                                                                                            |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| **Sorting** | Outside the Sorting collection, a sorting modifier can be the already ordered DATA itself: numbered jars or objects arranged by size, length, time, or another legible rule. In the Sorting collection, every room includes a grounded `height-lineup` of 2–3 distinct canonical people, shortest at screen-right and rising strictly right-to-left; their silhouettes show the performed sort without numerals | Sorted input enables an ordered scan; a Sorting-collection lineup indicates `sort()` or a sorting algorithm | The canonical lineup is one DATA/output group in the room, never an anonymous grey row and never a second human performing the sort; active algorithm objects or an in-progress swap may remain beside it. A sorting modifier outside the Sorting collection may ride directly on its naturally ordered DATA when adding a second group would obscure the anchor | → `greedy-grab`: the ordered people or objects have no gap or held item; the greedy row leaves a visible gap |
| **Frequency counting**                   | Repeated real goods grouped by value in distinct trays or piles; the number of copies means frequency (pile height when stacked)                                                                                                                                                                                                | a counter map (`Counter`, `freq[x] += 1`)                                | The counted groups are the staged DATA; the anchor reads the largest group; on the compositor's bench the piles live in a flat wooden type case — a shallow tray of identical compartments in a fixed grid, identical tiles stacked per compartment (taller = more), most compartments visibly empty, every compartment present whether filled or not: a fixed array `cnt[26]`, not a map (`string-type-case`, §5)                                                                                                                                               | → `height-lineup`: counted groups are goods, never people                                                                                 |
| **Visited or seen**                      | Footprints, opened doors, reached lamps, lit or flipped tiles, hung tags, or completed plots that naturally belong to the activity — **never chalk** (the chalk X is Badger's dead end, the chalk arrow is math)                                                           | a visited set / marked cells — never revisit                             | On the floor behind the traverser; Gigabyte's settled rings and Badger's trench are visited marks; on the pantry run, bins behind the performer have their hinged lids flipped up and bins ahead stay lidded, the boundary at the performer's hip (`open-lids-behind`, §5 implementation props — the early-return and `continue` stagings ride on it); on the corkboard, reached photos are turned face-to-the-board on their pins, blank backs out, strings still attached, the one being visited half-turned under the hand (`corkboard-photo-flip`) | → `sad-return` / `looping-footprints`: visited marks have no body walking them back and no closed ring with a body stopped on it |
| **Partitioning**                         | A real divider separates meaningful groups such as ripe/unripe fruit, clean/dirty laundry, or accepted/rejected parcels                                                                                                                                                    | partition around a pivot or predicate; two regions with an index between | A physical divider across the DATA; the drawn pivot card (`shuffled-deck`, pivot instant) may stand at it                                                                                                                                                                                                                                                                                                                                                                                                                                              | → `shuffled-deck`: the drawn card stands at the divider only in the pivot instant; a shuffle room has no divider                 |
| **Reversal**                             | A procession, row of carts, or letter tiles with their **whole order reversed end to end** — first becomes last while each symbol stays upright and readable; the row stands still, with no footprints or lone walker (one figure walking back is the sad return, §3.2) | reverse in place (swap from both ends) or walk the list backwards        | The DATA row itself is reversed in place behind the anchor's hands; for a linked list, the chain's clips now point the other way (`re-link`). A backwards iteration (`for i in range(n-1, -1, -1)`) is this modifier's turned-about row — never a performer working from the deep end back toward the door (depth is phase order, §2)                                                                                                                                                                                                                  | → `sad-return`: a row, standing still, no prints — never one walker                                                              |
| **Running total or prefix accumulation** | Measuring cup, graduated tank, or receipt — a transparent or tallying vessel whose fill level is visible — containing everything gathered earlier                                                                                                                          | a prefix sum / running total carried forward; `total += x`               | The vessel in the performer's free hand, filling along the run. **One vessel family, three stagings** (§5 implementation props): in hand = the running total; one identical vessel at each END of the run with mirrored fills = two passes from opposite ends (`two-end-vessels`: prefix and suffix); a shelf of prefix jars including an empty base jar above the run, fills never decreasing door → light for nonnegative input, no big head in frame = the stored prefix array (`prefix-vessel-row`). **Never a basket** — the basket is the `minion-basket` return value (§3.2)              | → `minion-basket`: a basket in frame is always a returned or collected result, never an accumulator                              |
| **Duplicate detection**                  | Two unmistakably identical shoes, keys, parcels, or household objects among otherwise distinct items                                                                                                                                                                       | a seen-set hit; `if x in seen`                                           | The twin sits inside the DATA group; the anchor's action meets it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | → the oddity (§8): the twin is the modifier's own cue, never the room's oddity                                                   |

**Sorting state distinction.** An already ordered run shows the completed
prerequisite; a hand actively moving one item into its size-correct position
shows the helper step under way. Neither is a greedy commitment. A greedy grab
requires the locally best feasible item taken for the answer, with its old slot
left empty. Keep those three moments visually distinct in art and quiz questions.

**Comparator / custom ordering** is the sorting modifier **keyed by a visible rule** — a
tray re-graded by soonest-ending, cheapest-per-weight, or another rule the eye can check,
the old arrangement swept aside behind it. It is not a separate owner or beacon: the visible
rule says what "best" means, and the re-graded collection rides under the anchor like any
sorted DATA (a human performs the ordering only when the ordering is the whole solution).

**Cycle detection** is the `looping-footprints` beacon (a visited-set hit) or the
`two-walkers` beacon (Floyd), §3.2 — the visited family's two members that anchor on
their own.

**Two-pass accumulation exception.** `prefix-suffix-pass` is a performed modifier
anchor only when the reference solution consists of a left prefix pass followed by a
right suffix pass. Its complete visual signature is the `two-end-vessels` prop: one
graduated vessel filling in the performer's hand, its identical finished counterpart
at the far end, and an output row receiving the combined values. The two vessels are
one accumulation idea and one focal action, not two pointer walkers or two simultaneous
jobs. When another technique anchors, stage `two-end-vessels` as subordinate furniture
and do not label it a beacon. The current pass, stored earlier pass, and output must each
be distinguishable at thumbnail size.

**Chalk is reserved.** A chalk X is Badger's dead end only (§3.1); a chalk arrow-pair is
math only (`chalk-pair`); chalk is never a visited mark.

### 3.4 The Free Human Repertory — casting by emotion, never by technique

Nine humans, canonical identities frozen, owning nothing. The sole age transformation is
the identity-preserving `aged-wait` comparison (§3.7); every other inference keeps the
canonical age. Only the explicitly prescribed `big-head`, `rolled-sheet`, `long-arms`
and matching-minion beacons alter proportions, exactly as their contracts require. Each has an **emotional home range**
(the states they carry most legibly) and a **physical fit** — body facts that make some
beacons read faster on them. This grammar sanctions exactly two default humans: Prof.
Quest for `magnifying-glass` and `open-machine` (personality) and H for the depth-scale
body (height) — defaults, never ties (below). Everything else is fit, not default: the
spec names the performer, and any human may perform any beacon. Signature face recipes
are in §8a(c); **a home-range word with no recipe in §8a(c) is not a casting reason.**
The verbatim paste blocks for the prompt are in §3.6.

**Array-dimension character copies (Arrays and Dynamic Programming only).** Inspect the
designated Go solution, including its input arrays and retained or rolling state. A real
2-D array or matrix requires the original human performer and **one full-size identical
twin**: two copies total, placed at its two index directions (row/column, item/field,
or bucket/entry, as the solution actually uses them). A real 3-D array
requires the original performer and **three full-size identical clones**: four copies
total, placed at the origin and along its three axes. Each copy has the same canonical
face, hair, costume, body scale and technique-bearing proportions; their distinct
positions and hand actions show which dimension each attends to. Keep the data and
answer unobscured. These are full-size dimension cues, never `minions`, recursion,
duplicate input values or extra independent workers. Two separate 1-D arrays, a map
keyed by an index tuple, and a queue of fixed-size state tuples do not trigger this
rule. Record the array rank, human and distinct positions in `dimensionClones`; count
all copies in the density ledger. Remove optional witnesses before crowding the
frame; the four-person minimum for 3-D is a narrow dimension-cue exception.

| Human              | Canonical look (verbatim canon)                                                                      | Emotional home range                                          | Physical & personality fit — never a technique                                                                                                                                                              | Costume & exclusion notes                                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PROF. QUEST** 🎒 | White-haired explorer, goggles, giant backpack                                                       | scholarly delight (curiosity), fluster; the weary explorer    | **Default by personality** for `magnifying-glass` (structure-star) and `open-machine` (design course); a natural expedition leader for minions; the weary trudge reads at thumbnail                         | The backpack-as-parts-bin is his prop only when he is cast at the open machine; the magnifying glass is any human's                                                                                                                                                                                                                                                           |
| **H** 🕵️           | **The tallest human in the cast** — tall dad, navy shirt, gold star badge on chain                   | appraisal, dry skepticism, patience                           | **Fastest read by height** for the depth-scale body in tree and trie rooms (§5) — first choice only when variety allows (any adult-frame human serves); a big frame — arrivals and recoils read fast on him | His height is the room's measuring stick wherever he stands                                                                                                                                                                                                                                                                                                                   |
| **NESS** 🧶        | Teen detective, long dark curls, black jacket, gold badge                                            | suspicion, hunting intent, wry skepticism; sadness reads well | Lean teen frame: hunts, crouches, and the empty-handed trudge read in silhouette                                                                                                                            | Her thread and shears are retired; the chalk X on a dead end is Badger's alone (§3.3)                                                                                                                                                                                                                                                                                         |
| **TYA** 👧         | Small girl, high ponytail, pink hoodie, "T" tee                                                      | crisp focus, eagerness, quick shock                           | **Smallest frame** — either DP-direction proportion or long arms reads at once on her; shock reads at thumbnail                                                                                             | —                                                                                                                                                                                                                                                                                                                                                                             |
| **LEO** 🥾         | 8-year-old, huge round glasses, olive jacket, oversized boots                                        | recognition, pondering, shy wonder, dejection                 | Small frame, huge glasses: calm recognition and small dejection read in profile                                                                                                                             | —                                                                                                                                                                                                                                                                                                                                                                             |
| **BEN** 🍩         | Big kid, navy hoodie with badge, warm grin, pink donut in hand (canon)                               | decisive joy, appetite, wide-eyed surprise                    | **Big frame** — a taller arrival, a decisive grab, a wide recoil read fast on him                                                                                                                           | **Never the sad return** — his donut is canon in hand, so he is never empty-handed; the donut is a personal treat, never data. **One hand always holds the donut:** cast him only on one-handed beacons (`greedy-grab`, `taller-arrival`, `chalk-pair`, `byte-switches`) or as witness — never on two-handed beacons |
| **LINK** ⛓️        | Boy with goggles, green jacket, chains clipped at his belt (in both hands only in linked-list rooms) | craft calm, wince, relief                                     | Steady hands: careful, finished-work calm and the wince read in profile                                                                                                                                     | Chains come off the belt into his hands only when he performs `re-link`; chains in hand elsewhere would read as a list cue                                                                                                                                                                                                                                                    |
| **BRUNO** 💪       | Bald muscular man, beard, black "UNO" tee                                                            | warmth, protectiveness, strength, steadiness                  | **Biggest frame** — carries heavy DATA, plants wide stances, a natural main human for strongman minions                                                                                                     | —                                                                                                                                                                                                                                                                                                                                                                             |
| **DEX** 🧙         | Boy wizard, wild purple hair, rune-covered coat                                                      | wonder, mischief, chance, sheepishness                        | Wild hair silhouettes at thumbnail; wonder and mischief read in profile                                                                                                                                     | His chalkboard and shaker jar are retired as _his_: the chalk pair is anyone's beacon, the jar is replaced by the deck                                                                                                                                                                                                                                                        |

**Defaults are not a tie-break.** Variety (rule 1) outranks a default whenever the hallway
neighbor already stars that human — a Quest-led structure-star room next to another
Quest-led room recasts the second.

**Casting rules** (binding, in priority order; the spec records the outcome in `cast:`,
`performer:`, and `witness:`):

1. **Cast for variety first — and it is binding.** Adjacent rooms on a hallway do not star
   the same human (§5b neighbor contract) — casting is a locus-distinctness tool, not a
   habit; **a hallway of Quests is a hallway of one room.** Owners repeat by necessity;
   humans need not. **Spread law:** for a beacon used in N rooms, a human may perform it in at most
   `max(1, floor(0.4 × N))` rooms (the one-room allowance makes small samples possible), never in two of any three consecutive hallway
   rooms that use it, and never more than three times per wing; the encoder checks the
   beacon → performer history before casting (tracked per beacon in the spec validator,
   §14 registry). The depth-scale body (§5 Tree row) counts as starring for this rule.
2. **Cast for physical fit.** Depth needs an adult frame (H, Bruno, Quest, or Ness against
   a stairwell or drawer wall); either directional `big-head` state or long arms is drawn
   on whoever is cast, canonical costume intact, proportions changed — **the top-heavy or
   waist-down 3:1 silhouette reads fastest on a small
   frame; a `taller-arrival` needs the height its value needs** (§3.2); minions are
   **smaller copies of the chosen main human**, same costume, same hair, half the height,
   at most 3; Ben only on one-handed beacons (table above).
3. **Cast for emotion.** The beacon's recipe is performed by whoever is cast; a home range
   makes it land faster — a recoil lands fast on a wide-eyed Ben or a shocked Tya, a
   held-breath hunt on Ness — but a home range is **never a reason to repeat a pairing**,
   and a signature recipe (§8a(c)) that equals a beacon's working face is NOT a reason to
   cast that human for that beacon. The state is written as a recipe either way.
4. **A human certifies nothing.** Leo in a room does not mean DP; only the big head does.
   Specs, captions, and narration never say "the Leo room" for a technique — they say the
   beacon. If a reviewer can name the technique only because they know who is standing
   there, the room fails the §13 inference test.
5. **Cameos are free but constrained.** Cast portraits may cameo on the hotel booking
   board's slats — thumbnail-small round pinned cards, at most four, silhouette-level
   likeness, closed-mouth calm (the §8a neutral-face ban is waived only for these), never
   the starring human of this room or of either hallway neighbor, never in the first-read
   path — a way to put a human on the wall without spending a character.
   **Age-comparison exception (§3.7):** one unframed photograph of this room's performer
   at their canonical younger age is evidence, not a cameo. It depicts the same costume,
   face structure, hair silhouette and identifying accessory, uses the same rendered
   character style, has no writing or strings, and costs one salient element. It never
   supplies a second live copy, graph node, second performer or additional face reaction.
6. **The witness may be beacon-free.** When the anchor must keep a working or state face,
   cast one human purely to carry the reaction — smaller, body and gaze aimed at the
   oddity, recorded as `witness:` (and in `cast:`). **Placement:** a witness stands one to
   two paces inside the room on a side wall at the plate's near edge, or mid-depth beside
   the data — never "at the door" (the entry wall is the wall the camera never shows, §8b,
   §9). A beacon-free human who is _not_ reacting is an idle mascot and fails §9, except
   a named §3.7 participant whose body supplies that cue's required evidence. Record that
   participant under `inferences` and in `cast`; their one working/state face cannot
   also carry a reaction, and they cost a character.

### 3.5 Combos, Pairs & Bans

**Binding combos** (the pair is the cue):

- **Badger + maze** = DFS with recursive backtracking.
- **Gigabyte + maze** = BFS. **GIGABYTE ⇒ BFS. BADGER ⇒ DFS.** The owners never appear
  for anything else.
- **Two Buffers** = compare two strings; **two Buffers at opposite ends** of one rail =
  palindrome check (they count as co-anchors, §4). **This combo IS the two-pointer cue for
  string comparison:** when two strings, or the two ends of one string, are compared
  character by character, two Buffers anchor and neither `long-arms` nor `two-windows`
  fires (one beacon per technique, §3; the §3.2 selector). `long-arms` / `two-windows`
  are for pointers over non-string sequences and intervals.

**Pairs with chemistry** (an owner or beacon with another, one shared action or one
hand-off): **Badger + the sad return** (the human trudging back is the backtrack Badger's
tunnel implies — anchor plus support, §4) · **Gigabyte + the bicycle** (Kahn's layers,
§5a) · **Badger + the bicycle** (DFS post-order, §5a) · **Buffer + one real sliding
window** (a window over tiles) · **the sorting modifier + any search beacon**, staged as
depth stations (§2) · **minions + laughing minion with a basket** (the D&C call and its
return). Any human may pair with any other — there are no human pairs to protect.

**Owner bans & marker rules** (binding):

- **Buffer** is never the slow pointer and never either of the `two-walkers` (his presence
  must stay a reliable "strings" certificate) and never the room's reaction witness (§8a)
  — his non-reaction is a gag, usable only beside another character's true reaction.
- **Badger's** old prefix-sum mode is retired — prefix accumulation is a modifier (§3.3);
  **Gigabyte's** old heap mode is retired — the heap is furniture (§5) worked by the
  `shelf-rank` beacon (§3.2).
- **Mr. Null** is a marker, never an anchor: at most one per room; costs one salient
  element but no character slot; never wears an emotion (blank eyes, never reacts, never
  the witness); never touches the anchor or any character; **the human at the candidate
  carries the invalidity recoil** (§8a) — a support performer of `null-doorway` when the
  anchor is something else; he is the only static-textured thing in the room (§9); absent
  unless invalidity is part of the idea. **Null and the sad return never share a
  sightline:** when both appear, the doorway is on the line from the _candidate_ tile a
  human has just recoiled from (the recoil body, §8a), and the sad return walks a
  _different_ row back — invalidity is a recoil at the tile, backtracking is the walk away
  from an exhausted row; one body never does both.

**Prop reservations** (binding — one object, one meaning across the corpus; these join the
reservations stated in §3.2–§3.3, §5, §8b and §9, and the implementation props of §5 ride
on them):

- **Bin lids** (hinged, on the pantry run) and **drawer fronts**: open = done, closed = not
  yet; exactly one closed between opened ones behind the performer = `continue`. **A
  plate-sized lid** seating on the top plate = a matched pair (stack). Jar lids carry no
  meaning.
- **The sliding peg** on a wall post or door-jamb = best-so-far; **a single data item on a
  plain stool or saucer** = the best object so far; nothing else rides a peg, and a stool
  seats a witness or holds that one item, never a second slot or a bin.
- **Hooks and rings:** ordinary chains hang straight from plain ceiling hooks; an oversized
  blank ring of a different dull metal between hook and first link = a dummy head; a bare
  hook among hung ones = a miss (`if k not in d`); a tag alone = set, a pouch or fob on a
  cord beneath the tag = map value, identical tags stacked on one hook = counter.
- **The wrist-cord snap-hook** on the link ahead of the live link = saved `next`; never in a
  doubly-clipped chain room.
- **Cord:** a short slack cord lashing two unlike objects off a hook = a tuple; knotted
  tag-to-tag is Two Sum's oddity (§11) and nothing else.
- **Rope** carries three meanings, kept apart by setting: the queue's rope-line (ticket
  hallway), Kruskal's floor ropes (`shortest-rope`), the roped-off flight
  (`split-staircase`); never a fourth.
- **Paper arrowheads** live on strings only (corkboard, bike stand) and mean edge
  direction; never on a lintel, a tile or the floor — no parent-pointer arrows; the
  lantern junction carries none (light alone speaks there, §3b).
- **A small closed box on a drawer floor** = end-of-word; **no ribbons anywhere** — a
  ribbon carries no meaning and is cut.
- **A checker-patterned chip** = a stored grid cell; **a wooden skirting strip** = the
  grid's bounds; a blocked cell is a maze panel rising from its tile — never a crate,
  never a missing or drained tile (Mr. Null's sightline).
- **Emptiness** is always the bare slot (§6 emptiness law) — never static, dark, roped,
  boarded or glowing; no sentinel object stands at a run's end.
- **Surfaces:** a flat tray of set tiles is the string output; a second surface holding
  items in arrival order is the result list; a single piece on the design machine's
  delivery lip is a returned value; a basket is only ever a returned subproblem value
  (`minion-basket`, Badger's tunnel ends).
- **Vessels:** the graduated vessel is the running-total family only — in hand, one at
  each end of the run, or a row of one jar per bin (§3.3); jars within a DP-direction
  performer's reach are the memo or tabulation table (§6).
- **Inference kits (§3.7):** the carrier dog's fitted tray holds completed keyed answers,
  never a basket, jar, accumulator or minion's returned result. Two integral grips on one
  continuous soft object show aliasing; a retained fitted mold shows a restoration
  checkpoint. Their relationship, not a tray, grip or mold alone, supplies meaning.

### 3.6 Paste Blocks — verbatim render text

§12 pastes these unedited: (a) one block per owner, (b) one per human, (c) one per beacon.
Each is render text only — look, props, body shape; no verb, no technique, no face — and
begins its `[OWNER]` / `[CAST]` / `[BEACON]` block (§13 Canon law). Where the model accepts
reference images, the character sheet (front + profile) accompanies the block (§12).
Costume text here is costume, never caption (§1.3). Proportions are "stop-motion puppet chibi" unless a
beacon's proportion spec overrides them for its performer alone.

**(a) Owners** (≤45 words each):

- **BADGER:** Badger the miner — stocky badger, black-and-white striped face, yellow hard
  hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws,
  big flat feet; stop-motion puppet chibi proportions; no other light on him.
- **GIGABYTE:** Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green
  glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft
  self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi
  proportions.
- **BUFFER:** Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…",
  patterned shell, deliberate hands; stop-motion puppet chibi proportions.
- **MR. NULL:** Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing
  upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast
  black-and-white TV static; two small blank white square eyes; no mouth, no hand detail,
  no shadow of his own; a plain pale wall behind him.

**(b) Humans** (≤30 words each; look only):

- **PROF. QUEST:** Prof. Quest — white-haired explorer, goggles on the forehead, giant
  backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi
  proportions.
- **H:** H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on
  a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.
- **NESS:** Ness — teen detective, long dark curls, black jacket, gold badge on the lapel;
  lean frame; stop-motion puppet chibi proportions.
- **TYA:** Tya — small girl, high ponytail, pink hoodie open over a tee printed with a
  single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.
- **LEO:** Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots;
  small frame; stop-motion puppet chibi proportions.
- **BEN:** Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in
  one hand; broad frame; stop-motion puppet chibi proportions.
- **LINK:** Link — boy with goggles up on his hair, green jacket, short lengths of chain
  clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.
- **BRUNO:** Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest
  frame; stop-motion puppet chibi proportions.
- **DEX:** Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi
  proportions.

**(c) Beacons** (≤30 words each; exclusive props and body shape only — the `[BEACON]` block
adds one action clause and one face tell, §12):

| `id`                 | Paste block                                                                                                                                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `big-head`           | choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet                           |
| `rolled-sheet`       | bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table                                                        |
| `greedy-grab`        | a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched                                                                                   |
| `minions`            | the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping                                          |
| `minion-basket`      | a shrunk copy of the main human, a basket held out in both hands at arm's length, chin up, mid-stride toward the main human                                                                                                          |
| `sad-return`         | a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down                                                                                                            |
| `barrier`            | a striped bar or sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond                                                                                            |
| `gear-nest`          | inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench                            |
| `family-table`       | two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table                                                                     |
| `shortest-rope`      | separate tables, ropes of visibly different lengths on the floor between them, the shortest tied taut, one slack rope dropped; one knee down, fingers pinching two ropes                                                             |
| `re-link`            | chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them                                                                                          |
| `booking-board`      | a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere |
| `tile-march`         | a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride                                                                       |
| `looping-footprints` | a closed ring of one walker's footprints on the floor, the walker stopped on it, the fresh print landing inside an older one                                                                                                         |
| `two-walkers`        | two walkers on one looping path, the rear one's prints twice as far apart as the front one's, about to land in the front walker's print                                                                                              |
| `lamp-carrier`       | a lamp held up at shoulder height against open space at a junction of corridors of different lengths, each with its own lamp                                                                                                         |
| `sliding-window`     | a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright                                                                        |
| `two-windows`        | two glassless one-tile-wide wooden frames, one standing on each of two parallel tile rails, untouched tiles around them, no hand on either                                                                                           |
| `long-arms`          | arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall                         |
| `too-hot-too-cold`   | a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it                                             |
| `split-staircase`    | a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it                                 |
| `taller-arrival`     | canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity |
| `shelf-rank`         | a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next                                     |
| `shuffled-deck`      | a face-down deck as big as a loaf of bread, fanned in an arc so every back shows, in one hand; one card held high at full arm's length, head turned fully away                                                                       |
| `height-lineup`      | 2–3 distinct canonical humans chosen from Tya, Dex, Ness and H, exact face, hair, costume and palette, in one straight row by height, shortest at screen-right and increasing toward screen-left, also receding toward the light; no anonymous avatar, grey coverall figure, mannequin or repeated identity |
| `chalk-pair`         | a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand                                                                                                                |
| `byte-switches`      | exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one                                                                                     |
| `magnifying-glass`   | a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand                                                                       |
| `open-machine`       | a workshop bench with a machine on it, panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside; both wrists deep in the opening; no gears                                                          |
| `null-doorway`       | an open door frame standing on one straight line of drained, patternless tiles from the candidate tile; Mr. Null (block (a)) filling it; no other static anywhere                                                                    |

---

### 3.7 Inference cues — a visible cause, one useful consequence

An inference cue makes the learner complete a short thought: **what I see → what must
have happened → what the code does**. Use at most two inference steps and one consequence.
The joke comes from a recognizable situation made absurdly clear, such as waiting so long
that the same detective has aged, or a dog producing the answer before anyone repeats the
work. No pun, species stereotype, costume label, subtle eye movement or cultural gesture
may supply a missing step.

**Scope.** These 26 contracts are independent of the cast and image provider. Their ids
and field values below are canonical; the cipher, quizzes, prompts and asset manifest are
derived from them. A named performer is a concrete example, never the meaning. Every new
cue must include every field in its table, a render asset, an evidence-based contrast
question and an integration check before it is offered to learners. The `prompt` field
creates a **standalone 4:3 rule-study card**, not a problem room: it isolates the
relationship and does not invent a catalog problem, rug, runtime danger, route or impossible
turn. Problem-room plates retain §9's 16:9 format and every ordinary room requirement.
In a rule-card quiz the isolated cue image is the question stimulus; the explanation and
correct consequence stay hidden until the learner attempts an answer. This does not
change §15's full-room recall rule, where the complete room plate is the reveal.
An event-specific visible effect (§1.8) is the resulting state of an action already
pictured in the room, not an extra optional §3.7 inference cue or a second code
consequence. It must agree with the reference trace and does not require a human pair.

**Field responsibilities.** `observation` describes visible evidence without revealing
the quiz answer; `inference` names its one/two-step consequence. `guard` is a compact
visual collision check of at most 25 words for the room prompt. The full technical
limits stay in `when` and `code`, and the contrastive explanation stays in `nearMiss`
and `nearMissRequires`; shortening the render guard never relaxes those requirements.
The complete room block still obeys its 80-word cap, including any additional canonical
participant and face. Author a concise complete proof; never truncate it to fit.

**Quiz curation.** One question should test one distinct rule or code consequence.
Alternate art for the same rule is supporting evidence, not an automatic second question.
State and tone illustrations support the main cue; they earn a separate quiz
question only when they teach a distinct code consequence. A bespoke quiz scene
may carry the beacon or setting rule without duplicating its cipher crop.
Place easily confused rules together on a two-question spread when both are taught:
for example, the two opposite monotonic-stack pop conditions, finished order versus
active sorting, or shortest path from a source versus cheapest edge in a network.
Each prompt, accessible description and explanation must describe evidence actually
visible in the displayed crop. If an asset shows a different cast, direction, object,
or action, repair the art or narrow the claim; an explanation cannot invent missing
evidence. Preserve published question ids when regrouping so saved answers remain valid.

**Room composition.** An inference cue is optional, recorded in `inferences`, and limited
to one per room. It supports the already-selected anchor; all fired owners and beacons
remain complete. The relationship must be visible beside the anchor's existing action,
never a second scene or a simultaneous extra task. If a cue restates a modifier without
adding its named relationship, omit it. If its evidence exceeds the room's density or
attention budget, leave it for the standalone rule-study card and recall explanation;
never hide half its proof or drop a required owner. These cues do not enter §4's anchor
ladder and cannot trigger its fourth-character overflow.

**Inference has a body.** When a §3.7 relationship fires in a full room, show its
cause and consequence in physical contact, changed position, or shared object state.
The participant's gaze, head angle, shoulders, hands and weight must direct attention
to that evidence. Choose one context-supported face state (joy, worry, sadness,
surprise, frustration or calm focus) per visible body. A happy face alone cannot mean
reuse, and a sad face alone cannot mean failure; the objects prove the inference and
the face makes its consequence memorable. The room's one oddity reaction remains
distinct from working/state faces (§8a). Environmental danger may alter stance
slightly, but it cannot steal the reaction from the algorithm's oddity.

**Counting and identity.** Each live human participant counts as a character and element,
including an inference-only participant. An inference may involve at most three live
humans, and the whole room's owner-plus-human character cap still applies; cache-carrier
allows at most two humans plus its dog, while aged-wait has exactly one live human.
Record every proof prop and participant in a named density ledger, charge new furniture
and separate DATA groups explicitly, and never hide added objects in a vague "scene"
count. Record all humans in `cast`; each has one
working/state recipe or the room's one reaction. The uncostumed carrier dog counts as one
character and element including its fitted tray; the completed contents cost one DATA
element, making two elements before the requester. A separate request group still counts
separately. It is a helper animal, **not a fifth
technique owner**, never a replacement for Badger, Gigabyte or Buffer, and never appears
without the complete `cache-carrier` relationship. No other new animal is authorized by
this exception. The `aged-wait` photograph is one extra element, no live character, no
string, no frame, no graph-node flip. It may depict the starring human because the
same-person comparison is the evidence. The live body's face structure, hairstyle,
costume, accessories, height and beacon proportions remain recognizable; only explicit
age cues change. No age variation applies to owners, minions or people-as-data, and Ben
always keeps his donut. The photograph is an exception to the `big-head` row's
ban on a second copy: no second live body is allowed for age comparison. The scoped
array-dimension copies in §3.4 are the other exception. Likewise a human in a
`two-windows` room may be an explicitly recorded inference participant, never idle.

**Proof and humor.** The observation must carry the implication without its caption.
`nearMiss` is the tempting wrong explanation; `nearMissRequires` names the visible proof
that would make that explanation valid and is missing here. Cover names and text, use
grayscale, swap the free human, and mirror the scene: the inference must survive. Test the
relationship at card size; if it needs facial wrinkles, tiny labels or an unseen animation
frame, enlarge the evidence or reject it. Humor sharpens the consequence, not the person's
age, body, intelligence or worth. Aging represents an exaggerated interval, never a claim
about a real person's age or ability.

#### Aged wait

| Field | Value |
| --- | --- |
| id | aged-wait |
| name | Aged wait |
| meaning | a large elapsed interval during the pictured work or wait |
| observation | A silver-curled detective rests her chin on her hand beside an unfinished wooden toy horse with two legs attached and the remaining legs on the bench. One large unframed print shows the same detective with younger dark curls, the same black jacket and gold badge, the same pose and the same unfinished horse. |
| inference | the photograph and person are the same worker at two moments; a long interval has passed while this task remains unfinished. |
| hops | 2 |
| code | Read an elapsed-work or waiting interval from the reference trace; elapsed = finished_at - started_at only when those measurements are supplied. |
| when | Elapsed work or waiting is part of the explanation and the reference scenario supplies a start and later state; use the age gap as qualitative exaggeration. Authoring limits: Age alone encodes nothing. Match the same person and task at both moments; never infer seconds, biological age, difficulty, space use, or a Big-O class. The room danger remains the sole asymptotic channel. The photograph is unframed and unstrung, never a graph node, cameo, minion or second live copy. |
| guard | Match the same person, pose and unfinished task at both ages; an unframed photo proves elapsed time, never Big-O. |
| budget | One existing human plus one photograph element; the unfinished task uses the existing DATA group. The comparison cannot replace the room danger or expand the seven-element cap. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop, one soft light. Ness the teen detective has long dark curls, a black jacket and a gold lapel badge. Show one visibly older version of that same Ness with silver curls, wrinkles and the identical recognizable face, hairstyle silhouette and costume. She rests her chin on her hand with an amused patient closed smile beside an unfinished wooden toy horse: two legs attached, the remaining legs on the bench. One large unframed upright photo shows younger dark-haired Ness in the SAME pose with the SAME unfinished horse. The absurdly unchanged work makes the long delay funny. No text, numerals, clocks, diagrams, extra live characters or extra pictures. |
| question | What does the matching younger photograph add to the unfinished scene? |
| hint | Match the face, curls, badge and task in both places, then compare what changed. |
| nearMiss | The algorithm's Big-O complexity |
| nearMissRequires | evidence of how work grows across different input sizes; one person's before-and-after interval contains no such comparison |

#### Cache carrier

| Field | Value |
| --- | --- |
| id | cache-carrier |
| name | Cache carrier |
| meaning | retrieval of a completed saved answer for the same request instead of computing it again |
| observation | An uncostumed floppy-eared golden dog carries a shallow fitted tray with several completed clay pieces in differently shaped recesses. Ness holds an empty scalloped mold toward it; the dog's nose is already under the one finished scalloped piece that fits, while the unused lump and shaping tool stay untouched beside her. |
| inference | this exact request matches a finished answer already carried; retrieve that answer and skip the work. |
| hops | 2 |
| code | if key in cache: return cache[key]; otherwise compute, save cache[key] = result, then return result. |
| when | The reference solution reuses a completed result keyed by the same input or state. Top-down DP still requires its big-head beacon; general caching does not become DP. Authoring limits: Show the matching request, completed answer and untouched recomputation together. Carrying arbitrary goods proves transport only. No basket, graduated vessel, owner costume, human minion or unfinished job; the fitted tray is not a DP table by itself. Cache expiry, eviction and cache-miss behavior require their own evidence. |
| guard | Show an exact matching request, a finished saved answer and untouched recomputation; a generic load proves only transport. |
| budget | The helper dog costs one character and one element including its fitted tray; its completed answers cost one DATA element, total two before the requester. Reuse an existing requester; a separate request group counts if not part of the existing work. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, holds an empty scalloped clay mold in one hand. An uncostumed floppy-eared golden dog presents a shallow fitted back tray with three finished clay shapes in separate matching recesses. Its nose nudges the exact scalloped piece toward her matching mold. Untouched clay and an unused shaping tool sit beside her. Her knowing closed smile and the dog's eager whole-body lean make the ready answer funny. No basket, jars, labels, text, numbers, arrows, extra animals or extra pictures. |
| question | Why can the detective leave the clay and tool untouched? |
| hint | Compare her empty shape with the finished pieces already on the dog's tray. |
| nearMiss | Transport of unrelated objects |
| nearMissRequires | a load unrelated to the request; here the exact request-to-answer match and untouched recomputation show why this particular saved piece is returned |

#### Shared result

| Field | Value |
| --- | --- |
| id | shared-result |
| name | Shared result |
| meaning | coalescing matching simultaneous requests into one in-progress computation |
| observation | Tya and Ben offer two identical empty scalloped molds at the same bench. Both molds point toward one half-shaped scalloped clay piece beneath one lowered press. A second unused press position is completely bare; both people lean expectantly toward the same unfinished piece, and Ben's other hand still holds his donut. |
| inference | two matching requests are waiting on one unfinished job; they share its eventual result instead of starting the job twice. |
| hops | 2 |
| code | if key in pending: await pending[key]; otherwise register exactly one task with the reference's concurrency-safe mechanism, let matching callers await it, and remove that same entry in guaranteed cleanup after success or failure. |
| when | The reference design deduplicates overlapping work by key, such as an in-flight request or promise registry. Authoring limits: Both matching requests and exactly one visibly unfinished job must be present. A finished stored answer is cache-carrier; two people touching one object is shared-handle. No claim of result copying, caching after completion, cancellation safety or cross-process coordination without reference-code evidence. |
| guard | Two matching requests converge on exactly one unfinished job; a completed spare answer would mean cache retrieval instead. |
| budget | Two canonical human participants count as two characters and elements; the molds and their one matching workpiece form one DATA group. The bench or press must belong to the existing setting. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, friendly clay workshop, one soft light. Canonical Tya, small girl with high ponytail and pink hoodie over a T tee, and canonical Ben, broad kid in navy hoodie with badge and pink donut always in one hand, each offer one identical empty scalloped mold. Both molds converge on ONE half-shaped scalloped clay piece beneath ONE plain press, visibly unfinished. An adjacent unused work position is bare. Their eager forward leans and nearly touching noses make the shared anticipation funny; Ben keeps his donut in his other hand. No completed spare answer, duplicate job, gears, arrows, labels or readable text beyond canonical costume text. |
| question | Why are both people watching the same unfinished piece? |
| hint | Count the matching molds first, then count the jobs actually underway. |
| nearMiss | Retrieval of an already completed cached answer |
| nearMissRequires | a finished saved answer already available; this piece is still visibly unfinished and both callers are waiting |

#### Lazy work

| Field | Value |
| --- | --- |
| id | lazy-work |
| name | Lazy work |
| meaning | computation begun only when its value is first requested |
| observation | Ben rests at a clean clay bench with untouched lumps and unused molds. Tya's outstretched hand brings one empty star-shaped mold into his free hand; only the matching lump beneath that hand is newly pressed, while every unrequested lump remains smooth. His other hand still holds his donut. |
| inference | the arriving request is what starts this work; the unrequested work has not been done. |
| hops | 1 |
| code | Store a thunk or uninitialized slot; on first demand, evaluate the requested value. Retain it only if the reference also specifies caching. |
| when | The reference uses lazy evaluation, a generator's next demand, or initialization on first use. Authoring limits: The request must physically initiate the first operation beside untouched work. Sleepiness or a person waiting alone proves nothing. This is not automatic memoization, a queued job already underway, or segment-tree lazy propagation; that existing technique keeps lazy-switch. |
| guard | The arriving request initiates the first physical change beside untouched work; waiting alone or an already-running job cannot prove this. |
| budget | Ben and the requester count as two characters and elements; request mold and untouched work are one DATA group. Reuse an existing bench and tool; no separate waiting tableau. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Ben, broad kid in navy hoodie with badge, keeps a pink donut in one hand at a clean bench of untouched smooth clay lumps. Canonical Tya, high ponytail, pink hoodie over T tee, has just placed one empty star mold into his free hand. Freeze the contact that starts the FIRST press into the one matching lump; every other lump remains smooth and every unused tool pristine. Ben's relaxed half-lidded closed smile and Tya's eager forward lean make his last-moment start funny. No finished stock, sleeping worker, gears, clocks, labels or text beyond canonical costume text. |
| question | What finally starts the work on this one piece? |
| hint | Follow the arriving hand to the first changed lump and compare the untouched neighbors. |
| nearMiss | A job already running before anyone asked |
| nearMissRequires | progress predating the request; here the request makes the first contact with an otherwise untouched setup |

#### Shared handle

| Field | Value |
| --- | --- |
| id | shared-handle |
| name | Shared handle |
| meaning | two references aliasing one mutable object, so a mutation is visible through both |
| observation | Tya and Ben each grip a different broad handle molded into one continuous squishy clay ring. Tya's pull stretches the same ring all the way to Ben's handle; the unbroken material and one distinctive scalloped dent are visible between them. Ben keeps his donut safely in his other hand and leans back from the stretch. |
| inference | both handles belong to the same object; changing it through one handle changes what the other holder sees. |
| hops | 2 |
| code | b = a; mutate a; b observes the same mutation because a and b refer to one object. |
| when | Object identity, references, shared mutable state or a shallow-copy pitfall is part of the reference explanation. Authoring limits: Show one continuous object with two attachment points, not two lookalike copies or a cord tying different objects. Handles are physical grips, never pointer arrows. No claim about threads, locks, ownership transfer, returned promises or deep-copy semantics beyond the shared object actually shown. |
| guard | Both handles belong to one continuous mutable body; two separate lookalikes or a connecting rope do not prove aliasing. |
| budget | Two existing human participants cost two characters and elements; the single object and its integral handles are one DATA group. No duplicate bodies or additional prop vocabulary. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, bright human-scale workshop, one soft light. Canonical Tya with high ponytail and pink hoodie over T tee grips one broad handle of ONE continuous squishy clay ring. Canonical Ben, broad kid in navy hoodie with badge, grips its other integral handle with his free hand and keeps his pink donut in the other. Tya's one pull comically stretches the same visible unbroken ring into Ben's grip; one scalloped dent stays visible on the shared material. Tya looks intent; Ben leans back, mouth open toward the stretching ring. No second ring, ropes, arrows, gears, labels or text beyond canonical costume text. |
| question | Why does the pull reach the other person's grip immediately? |
| hint | Trace the material between the two handles without lifting your eyes from it. |
| nearMiss | Two independent copies |
| nearMissRequires | two separate objects with no shared material; this scene shows a single continuous body joining both grips |

#### Undo checkpoint

| Field | Value |
| --- | --- |
| id | undo-checkpoint |
| name | Undo checkpoint |
| meaning | restoration of the recorded state that existed before a trial change |
| observation | Ness presses one bent clay star back into a retained fitted mold with a matching scalloped point. A broad thumb-sized dent identifies the same altered star. A discarded bending jig beside it follows the star's trial bend; the reseated part has recovered its earlier contour, and the remaining bent point is next. |
| inference | the fitted mold preserves the earlier state; reseating the same altered piece restores that checkpoint after the trial. |
| hops | 2 |
| code | before = snapshot(state); try the change; on rollback restore state from before, including every field the trial changed. |
| when | The reference saves and restores state around an attempted change, such as rollback or a backtracking checkpoint. Authoring limits: The unchanged mold must visibly preserve the distinctive prior shape and the same altered piece must return to it. General repair or a new lookalike piece is not rollback. Existing sad-return still names a failed branch; this cue adds the recorded state needed to restore it, never another set of footprints. Do not imply that returning an object to its location restores hidden data. |
| guard | The same distinctive altered piece re-enters its unchanged prior-state mold; a new replacement or merely returning to a location fails. |
| budget | One existing human plus the altered piece as DATA; a separate retained mold costs one element if not already part of the setting. The trial jig belongs to the same staged DATA group. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, presses ONE bent soft clay star back into its unchanged fitted mold. Show a large scalloped point matching the mold's contour and a broad thumb-sized dent identifying the same altered star. One reseated side has regained the mold's original contour; the final bent point is still outside. A discarded bending jig beside them visibly matches the attempted bend. Ness holds a closed relieved smile, shoulders relaxing as the stubborn point comically resists. No second star, new replacement, footprints, gears, labels, text or arrows. |
| question | What lets the detective recover the shape from before the bend? |
| hint | Compare the unchanged recess, its distinctive scalloped point, and the part being reseated. |
| nearMiss | Replacement with a newly made lookalike |
| nearMissRequires | a second newly made piece while the altered original stays separate; here the same distinctive bent piece is reseated in its unchanged prior-state mold |

#### Stale answer

| Field | Value |
| --- | --- |
| id | stale-answer |
| name | Stale answer |
| meaning | a previously saved answer invalidated by a changed dependency or request state |
| observation | Ness holds a finished clay star above a now-widened hinged mold. The removed inner collar still fits that star exactly; its open catches and the larger exposed recess show the mold's change. The saved star leaves a broad visible gap in the new recess. |
| inference | the saved star fitted the previous mold; after the mold changed, that answer no longer satisfies the current request. |
| hops | 2 |
| code | Associate the cached result with its dependency revision; reuse it only when that revision still matches, otherwise invalidate it and recompute for the current state. |
| when | The reference changes data on which a cached result depends, or explicitly versions a request whose earlier answer is no longer valid. Authoring limits: Show former compatibility and present mismatch together. A random wrong piece is not a stale answer; age or dust alone is not expiry. Unlike cache-carrier the stored result cannot satisfy this request. A changed dependency invalidates only the results that depend on it; do not imply that every edit clears every cache. |
| guard | Show the saved piece fitting the removed old contour but mismatching the changed request; age alone proves no invalidation. |
| budget | One existing human; the changed mold, removed fitted collar and saved star form one relationship DATA group. The bench is existing setting furniture. No second live copy or photograph. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale clay workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, holds a finished clay star over a much larger star recess in a hinged mold. A removed inner collar beside it fits the small saved star EXACTLY; its open catches and the exposed outer recess make the expansion unmistakable. A broad empty gap surrounds the old star above the new mold. Ness has raised brows, a flattened closed mouth, shoulders drawn back and weight on her rear foot, staring at the absurdly undersized answer. Keep all three contours large and unobscured. No text, numerals, arrows, clocks, extra people or diagrams. |
| question | Why can this saved star no longer answer the current request? |
| hint | Compare the star first with the removed inner collar, then with the expanded recess. |
| nearMiss | A valid cached answer ready to reuse |
| nearMissRequires | a stored result that still fits the current request; this star fits only the removed earlier contour |

#### Circular wait

| Field | Value |
| --- | --- |
| id | circular-wait |
| name | Circular wait |
| meaning | deadlock caused by each blocked worker holding a resource that the other needs |
| observation | Ness grips the only wooden mallet while her cloth-cutting task needs Bruno's shears. Bruno grips those shears while his raised peg needs Ness's mallet. Each free hand reaches for the other's still-clenched tool; both unfinished tasks remain within reach on their shared bench. |
| inference | each worker keeps the resource needed by the other and waits for the other's resource; neither task can advance while both keep holding. |
| hops | 2 |
| code | Worker A holds resource X and waits for Y while worker B holds Y and waits for X; with exclusive resources and no release or preemption, both remain blocked. |
| when | The reference trace actually contains exclusive resource ownership and a closed wait cycle, rather than ordinary contention or a merely slow task. Authoring limits: Both held resources, both pending needs and both refused releases must be visible. One busy tool with one waiter is exclusive-access, not deadlock. This cue identifies a blocking cycle; it does not choose an unshown remedy, prove general deadlock freedom, or encode Floyd cycle detection. No circular footprints, chains or pointer arrows. |
| guard | Show both exclusive tools held, both opposite tools needed, both tasks unfinished, and neither grip releasing; one holder plus a waiter is insufficient. |
| budget | Exactly two necessary human participants cost two characters and elements; their two tools and visibly unfinished tasks form one relationship DATA group on existing furniture. A third existing participant is permitted only with a defined evidence role. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm workshop, one soft light. Canonical Ness, dark curls, black jacket, gold badge, firmly grips the ONLY wooden mallet; directly before her is cloth with one broad unfinished cut. Canonical Bruno, bald muscular man with beard and black UNO tee, firmly grips the ONLY blunt shears; directly before him is a wooden peg visibly protruding from its hole. Ness's free open hand reaches toward his shears while Bruno's free open hand reaches toward her mallet. Both tool-holding fists stay stubbornly closed and far apart, neither tool touches a task. Both lean forward with pinched brows and closed flat mouths, eyes on the unavailable tool. Show both tasks clearly. No chains, clocks, footprints, arrows, extra tools or text beyond canonical costume text. |
| question | Why can neither worker finish even though both necessary tools are here? |
| hint | Follow what each fist holds, then what that person's other hand is waiting for. |
| nearMiss | Ordinary waiting for one shared tool |
| nearMissRequires | one holder able to finish and release the resource; here each holder also waits on the other, completing the blocking cycle |

#### Producer backpressure

| Field | Value |
| --- | --- |
| id | producer-backpressure |
| name | Producer backpressure |
| meaning | a producer pauses when bounded capacity is full until a consumer frees space |
| observation | Tya braces with one parcel held outside a shallow rack whose three fitted delivery spaces are all occupied. Bruno grips an existing parcel to remove it, but it still occupies its space; no parcel lies discarded and no extra space is available. |
| inference | there is no room to accept the next parcel; the producer must wait for the consumer to free capacity. |
| hops | 2 |
| code | When the bounded buffer is full, await available capacity before accepting the next item; resume after a consumer removes one. |
| when | The reference uses a bounded queue, stream demand or another explicit flow-control mechanism that slows production when downstream capacity is exhausted. Authoring limits: Show full finite capacity, the retained next item and a consumer able to release a slot. Mere slowness is aged-wait, mutual waiting is circular-wait, and overflowing or discarding items is a different policy. This cue does not assert FIFO, fairness, durability or zero total upstream allocation. No barred branch mouth or boarded door. |
| guard | All finite slots remain occupied, the next item stays held, and a consumer can free a slot; no discarding or mutual wait. |
| budget | Two existing humans are required; the parcels are one DATA group and the shallow rack must reuse the room's existing capacity-bearing furniture or cost one added element. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, small warm parcel workshop, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, holds the NEXT plain parcel firmly outside a shallow wooden rack with exactly three snug spaces, ALL three occupied. Canonical Bruno, bald bearded muscular man in black UNO tee, grips one occupied parcel from the other side to remove it; freeze before it clears its space. Tya leans backward under her held parcel, brows pinched and mouth closed, eyes on the full rack; Bruno plants his feet and looks at the parcel he is pulling with level brows and closed lips. All four parcels remain supported, no spills or discarded parcels. Make finite capacity obvious. No arrows, timers, gears or readable text beyond canonical costume text. |
| question | What must happen before the waiting parcel can be accepted? |
| hint | Count the usable spaces and see whether any of them is actually empty. |
| nearMiss | Dropping excess work when the buffer fills |
| nearMissRequires | an item being rejected or discarded; the producer instead retains the next parcel and waits for a consumer to free space |

#### Idempotent press

| Field | Value |
| --- | --- |
| id | idempotent-press |
| name | Idempotent press |
| meaning | repeating the same operation leaves the state unchanged after its first successful application |
| observation | Bruno presses a broad star stamp back into its already complete hardened star impression. The stamp fits the visible finished contour exactly and its flat shoulders rest against the slab; the slab neither gains another mark nor moves deeper. |
| inference | the requested shape is already fully established; applying the same press again preserves that result. |
| hops | 2 |
| code | For the same operation and relevant state, applying f twice has the same effect as applying it once: f(f(state)) = f(state). |
| when | The reference specifies a state-setting operation or deduplicated request whose repetition has the same observable effect under its stated conditions. Authoring limits: Show an already complete matching result, a repeated operation and no accumulating change. Do not equate idempotence with purity, exactly-once execution, an unchanged return value, or immunity to different requests and external side effects. A fixed capacity limit alone is saturated-bound; here the completed result matches this exact operation. |
| guard | The same stamp fits one already-complete impression without deepening or adding marks; a generic hard limit alone is insufficient. |
| budget | One existing human and one DATA group containing the stamped slab and its matching stamp; no duplicate person or before-and-after picture. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm craft workshop, one soft light. Canonical Bruno, bald muscular man, beard, black UNO tee, comically leans his weight onto a plain hand stamp whose broad star die is seated in an ALREADY complete hardened star impression. Show the finished star contour all around the matching die, perfectly aligned, with the stamp's wide flat shoulders resting on the slab so the die cannot deepen it. The slab stays whole with exactly one crisp star impression and no new mark, crack or loose material. Bruno has level brows, half-lowered lids, a small closed smile and shoulders settled over both hands, gaze on the unchanged fit. No second impression, extra people, gears, arrows or text beyond canonical costume text. |
| question | What does pressing this exact finished impression again change? |
| hint | Look for any new mark, extra depth or changed contour after the same stamp fits again. |
| nearMiss | An operation that accumulates a new change on every repeat |
| nearMissRequires | another mark or additional deformation after the repeat; the same completed impression and fixed seating leave the result unchanged |

#### Independent copy

| Field | Value |
| --- | --- |
| id | independent-copy |
| name | Independent copy |
| meaning | changing one independently stored object leaves its separate copy unchanged |
| observation | Tya stretches one soft clay star by a point while a separate matching star stands intact beside it. A wide clear gap separates their material, and the untouched star retains the same distinctive scalloped point as the original shape. |
| inference | these are separate objects; the visible mutation affects only the one being held. |
| hops | 2 |
| code | Make a separate copy of the state shown; mutating the original does not mutate that copied state. |
| when | The reference contrasts separate object storage with aliasing, or deliberately copies the pictured mutable value before changing it. Authoring limits: The air gap, matching starting form and unchanged copy must be visible. shared-handle has one continuous mutable object. This scene proves independence only for the displayed state; it cannot prove that a shallow copy's nested references are independent or that every possible descendant was deeply copied. |
| guard | Show two separate matching objects with a clear air gap; only the held object changes, unlike one continuous shared body. |
| budget | One existing human; both clay objects form one comparison DATA group. Their separation must remain visible without another workstation or participant. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Tya, small girl with high ponytail and pink hoodie over T tee, uses both hands to stretch ONE soft clay star by its scalloped point. Beside it, a SECOND matching clay star with the same distinctive scalloped point remains perfectly intact on the bench. Keep a wide, plainly visible air gap between the two objects; no material or handles join them. Tya's brows lift, her closed mouth curves slightly, head tilts toward the stubbornly unchanged second star, shoulders rotate toward it while hands hold only the first. The stretched and untouched silhouettes must read immediately. No cords, minions, third star, arrows or text beyond canonical costume text. |
| question | Why does the neighboring star keep its shape when the first is stretched? |
| hint | Trace whether any shared material connects the changed object to its neighbor. |
| nearMiss | Two references to the same mutable object |
| nearMissRequires | one shared body connecting both views or grips; here two distinct objects remain separated by open air |

#### Consumed token

| Field | Value |
| --- | --- |
| id | consumed-token |
| name | Consumed token |
| meaning | a permission that becomes unusable after one successful redemption |
| observation | Ness holds the two matching torn halves of a stiff wooden admission tab at a whole-tab-shaped entrance slot. The delivered clay prize already rests in the outlet below; neither separate half spans the slot's two widely spaced contact catches. |
| inference | the completed redemption consumed the tab's usable whole form; its remnants cannot authorize another redemption. |
| hops | 2 |
| code | Accept a token only while it is unspent, then consume it as part of successful redemption; later attempts with that token fail the unspent check. Use the reference's atomic mechanism when concurrent redemption is possible. |
| when | The reference implements a one-use capability, redemption code, nonce or permission whose spent state is checked on every attempt. Authoring limits: Show completed redemption, matching spent remnants and the unmet whole-token requirement. An ordinary reusable key or merely broken object is insufficient. This depicts the one-use contract, not the atomic mechanism, authentication strength, expiry or resistance to copied physical credentials. The tab is no hash-map numbered tag or booking-board brass key. |
| guard | Show a completed redemption, matching spent halves and a whole-token slot neither half can satisfy; an ordinary reusable key is insufficient. |
| budget | One existing human; the two token halves and delivered result form one relationship DATA group. The whole-tab slot and outlet belong to existing setting furniture or cost one mechanism element. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop, one soft light. Canonical Ness, long dark curls, black jacket, gold lapel badge, holds two visibly matching jagged halves of ONE thick plain wooden tab, one half in each hand. In front of her, a whole-tab-shaped admission slot has two broad catches at opposite ends; neither separated half can bridge them. One completed clay prize already rests in the outlet below, showing the tab was redeemed. Ness's brows lift, mouth stays flat and closed, shoulders sink and gaze follows the useless halves toward the too-wide slot. Show the break and required whole shape large. No printed ticket, numbers, keys, arrows, coins, extra people or text. |
| question | Why can these pieces no longer authorize another prize? |
| hint | Match the torn edges, then compare either piece with the whole shape required by the slot. |
| nearMiss | A reusable permission that stays valid after use |
| nearMissRequires | an intact credential still satisfying the acceptance condition after redemption; these spent halves no longer meet it |

#### Pigeonhole overflow

| Field | Value |
| --- | --- |
| id | pigeonhole-overflow |
| name | Pigeonhole overflow |
| meaning | more items than exclusive slots make a one-item-per-slot placement impossible |
| observation | Ness and Bruno each fill one of exactly two narrow single-person chairs. Tya hovers in a half-squat between them, trying to sit, but there is no third chair or spare seat width. All three people and both occupied seats remain visible. |
| inference | three people need three exclusive seats but only two exist; at least one must remain unseated or share a slot. |
| hops | 2 |
| code | With n items and m slots, n > m rules out an injective assignment. If all n items are assigned anyway, at least one slot contains more than one item. |
| when | The reference uses a counting argument about finite slots, duplicate values, collisions or impossibility of distinct placement. Authoring limits: Count every item and every usable slot. This does not identify which pair collides or claim failure when sharing is allowed. The chairs are slots and these are three ordinary cast participants, not a height-sorted people-as-data lineup. No impossible fourth human may be added to accommodate an anchor or witness. |
| guard | Exactly three people face two occupied single-person chairs; every item and exclusive slot must be visible, with no hidden spare capacity. |
| budget | Exactly three distinct canonical humans use all three character slots and three elements; the two chairs are one capacity DATA group. This cue normally belongs on its standalone card; omit it from any room requiring another character. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm small sitting room, one soft light. Exactly THREE canonical humans and exactly TWO narrow single-person wooden chairs. Ness with dark curls, black jacket and gold badge completely occupies one chair; Bruno, bald bearded muscular man in black UNO tee, completely occupies the other. Tya, high ponytail and pink hoodie over T tee, hovers in an awkward half-squat in the small gap between the chairs, feet planted, arms braced outward without touching either person. Tya has raised brows and a small open mouth aimed at the absent seat; Ness and Bruno hold level brows and closed mouths, gazes on their fully occupied seats. Keep both chair silhouettes and every body unobscured. No extra seats, bench, height lineup, numerals, arrows or text beyond canonical costume text. |
| question | Can all three people each have their own seat here? |
| hint | Count people and count single-person seats, including whether either seat has spare capacity. |
| nearMiss | A distinct slot available for every item |
| nearMissRequires | at least three usable single-person slots or fewer people; this scene has three people and only two exclusive seats |

#### Signature collision

| Field | Value |
| --- | --- |
| id | signature-collision |
| name | Signature collision |
| meaning | equal lookup signatures do not establish equality of the underlying keys |
| observation | Leo opens two parcels with identical thick wrapping and the same large pressed scallop seal. One contains a banana and the other a small dumbbell; both same-looking exteriors remain unfolded beside their visibly different contents. |
| inference | the outside signatures match while the underlying objects differ; matching signatures alone cannot prove equality. |
| hops | 2 |
| code | When hash(a) = hash(b), still compare the actual keys with the reference equality rule before treating a and b as the same key. |
| when | The reference handles hash collisions or uses a non-unique fingerprint as a filter before exact equality checking. Authoring limits: Both identical signatures and genuinely different underlying keys must be visible. Different values stored under the same legitimate key are not a hash collision; here the revealed objects represent the keys being compared. No claim about cryptographic security, randomness or collision probability follows from this example. Duplicate twins alone encode the duplicate modifier, not this failed equivalence. |
| guard | Equal outer signatures reveal different underlying keys; unlike duplicate twins, the actual objects differ despite their matching wrappers. |
| budget | One existing human and one comparison DATA group containing the two wrappers and their revealed contents; no independent signature board or label. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm worktable, one soft light. Canonical Leo, eight-year-old with huge round glasses, olive jacket and oversized boots, has opened two plainly identical thick paper parcels. Each wrapper carries the SAME large embossed scalloped seal and stays spread around its contents. One reveals a banana and the other a small dumbbell, unmistakably different shapes; both wrappers and seals remain visible together. Leo holds one wrapper edge in each hand, head tilted between the mismatched contents, brows high, mouth flattened closed, shoulders pulled back and weight on his heels. Make the identical exteriors and unlike interiors equally prominent. No written addresses, numbers, arrows, extra parcels or people. |
| question | Why do these matching outer signatures still need a closer comparison? |
| hint | Compare the two seals, then compare the objects hidden beneath them. |
| nearMiss | Matching signatures guarantee equal keys |
| nearMissRequires | equality of the underlying keys under the actual comparison rule; their matching outer marks hide visibly different objects |

#### Local recompute

| Field | Value |
| --- | --- |
| id | local-recompute |
| name | Local recompute |
| meaning | recomputing the affected part while preserving unaffected valid results |
| observation | Ness replaces one charred muffin in a shallow serving tray with one fresh muffin. The removed burnt muffin sits directly beside its uniquely empty recess, while the other finished muffins remain untouched in their fitted places. |
| inference | only this result became unusable; replacing its affected part preserves the still-valid neighboring results. |
| hops | 2 |
| code | Mark the affected result and its dependency closure dirty, recompute those results, and retain unaffected results whose dependencies remain valid. |
| when | The reference explicitly tracks dependencies, patches a changed subresult, or performs incremental recomputation with known unaffected work. Authoring limits: Show one damaged result, its exact replacement site and preserved good results. A generic choice from a row is greedy-grab, and a total rebuild is not local recomputation. The picture does not prove that arbitrary neighbors are independent: the reference must justify the affected dependency closure. Never promise every update touches only one cell. |
| guard | One damaged result and its exact replacement site appear beside untouched valid neighbors; replacing everything or simply choosing a best item fails. |
| budget | One existing human and one DATA group containing the tray's results and the removed/replacement pair; the tray is not a retained DP table unless the DP owner/beacon independently fires. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workbench, one soft light. Canonical Ness, long dark curls, black jacket, gold badge, lowers ONE fresh muffin into the only empty fitted recess of a shallow plain serving tray. Its one charred collapsed predecessor lies immediately beside that recess; three intact finished muffins remain untouched in their snug places. Her other hand stays clear of the good muffins. Ness has level brows, a small closed smile, shoulders relaxing, head and gaze lowered to the one precise replacement, weight leaning gently into that action. The blackened predecessor and fresh replacement make a comic pair. No oven glow, whole new batch, discarded good food, arrows, numbers or text. |
| question | Why are the good muffins left in place while just this one is replaced? |
| hint | Find the damaged result, its empty site, and the neighboring results that remain usable. |
| nearMiss | Rebuilding every result after any local change |
| nearMissRequires | valid neighboring results also being discarded or remade; these remain intact and untouched while only the affected site changes |

#### Dangling handle

| Field | Value |
| --- | --- |
| id | dangling-handle |
| name | Dangling handle |
| meaning | a surviving reference no longer identifies a live usable target |
| observation | H raises a detached suitcase handle whose broken mounting stubs match the torn holes in a collapsed suitcase below. His lifting hand holds only the handle while the ruined case and its contents remain on the floor. |
| inference | the handle survived the loss of its usable target; trying to use that handle cannot access the original intact object. |
| hops | 2 |
| code | After the referent's lifetime ends, do not dereference the retained handle; validate its lifetime or generation, clear it, or obtain a fresh valid reference as the reference design requires. |
| when | The reference explicitly discusses freed objects, expired resource handles or lifetime validation. Authoring limits: The detached handle and destroyed target connection must both be visible. A still-live but outdated result is stale-answer. Do not generalize manual-memory dangling pointers to strong references in garbage-collected systems, or claim every stale handle causes a crash. Broken transport alone is not an algorithm until its lifetime relation is supplied. |
| guard | The raised handle's broken attachments match the destroyed target below; a live but merely outdated result is a different relationship. |
| budget | One existing human; the detached handle, collapsed case and its contents are one relationship DATA group. No second character or replacement case. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale entry room, one soft light. Canonical H, the tallest dad in the cast, navy shirt and gold star badge on a chain, has confidently lifted only a detached suitcase handle. Its two broken mounting stubs visibly match torn openings in the collapsed unusable suitcase lying below; the case and its contents remain fully on the floor. Keep a broad air gap between the raised handle and ruined case. H's brows are raised, mouth closed and flat, head and chest turned down toward the fallen target, one hand paused high and weight shifted onto his heels. The useless handle is the whole joke. No intact second suitcase, magical floating contents, pointer arrows, labels or text. |
| question | Why does lifting this surviving handle no longer lift the intended object? |
| hint | Trace the handle's broken attachment points to the target that used to support them. |
| nearMiss | A valid reference to an intact usable object |
| nearMissRequires | a live target still connected through a valid attachment; this handle remains while that target's usable connection is gone |

#### Saturated bound

| Field | Value |
| --- | --- |
| id | saturated-bound |
| name | Saturated bound |
| meaning | a result stays at a defined bound when further input would exceed it |
| observation | Bruno pushes a flat dough press onto two solid spacer blocks. Both edges of the plate already rest on the spacers, leaving a fixed visible thickness of dough below; his extra force cannot move the plate past them. |
| inference | the physical stop has been reached; further pressure leaves the output at that limit. |
| hops | 2 |
| code | Clamp a value with result = min(upper, max(lower, value)); once value is beyond a bound, further movement in that direction leaves result at that bound. |
| when | The reference explicitly clamps, saturates, caps or floors a computed value under fixed bounds. Authoring limits: Both a reached bound and attempted further change must be visible. This is not overflow wraparound, rejection, input truncation or a proof that every repeated operation is idempotent. Unlike idempotent-press, the limit constrains a range of increasing inputs rather than matching one completed shape. No gears or numbered ruler. |
| guard | Both plate edges already touch solid stops while further force is applied; the output stays at the bound instead of wrapping around. |
| budget | One existing human; dough, press plate and its integral stop blocks form one setting mechanism plus one DATA group. Charge a new mechanism as an element if it is not existing furniture. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm baking workshop, one soft light. Canonical Bruno, bald muscular man with beard and black UNO tee, pushes both palms hard on a simple flat hand-press plate above dough. Two thick solid wooden spacer blocks flank the dough; BOTH plate edges already sit flush on those blocks, visibly fixing the remaining dough thickness. No gap exists between plate and stops and no plate part can pass them. Bruno's brows pinch, lips press closed, shoulders rise and knees bend under exaggerated useless effort, gaze fixed on the stopped plate. The solid stops stay straight and unbroken. No cracks, gears, scale markings, arrows, extra people or text beyond canonical costume text. |
| question | Why does more pressure stop making the dough any thinner? |
| hint | Follow the plate's edges to the solid surfaces that now support them. |
| nearMiss | Arithmetic wrapping around after exceeding a limit |
| nearMissRequires | a value reappearing at the other end of its range; this output remains fixed at the same reached bound |

#### Partial batch

| Field | Value |
| --- | --- |
| id | partial-batch |
| name | Partial batch |
| meaning | a nonempty remainder needs one additional capacity-limited group |
| observation | Tya packs three cupcakes into two identical boxes, each with exactly two fitted cupcake wells. One box is full with two cupcakes; the third cupcake occupies one well of the second box while its other well remains empty. |
| inference | one full box cannot hold the remaining cupcake; the partial remainder still consumes a second box. |
| hops | 2 |
| code | For n >= 0 items and integer capacity c > 0, groups = n // c + (1 if n % c != 0 else 0), equivalently ceil(n / c). Empty input needs zero groups. |
| when | The reference groups non-divisible work into pages, chunks, packages or fixed-size batches and counts the final partial group. Authoring limits: Every capacity well and all items must be countable. The unused final space proves rounding up, not wasted input or an off-by-one error. Do not use floor division for a positive remainder or add an extra group when n is exactly divisible. The boxes are data containers, never BFS baskets. |
| guard | All three items and both two-slot boxes remain countable; the last box has one occupied well and one empty well. |
| budget | One existing human; three items and the two visibly capacity-limited boxes form one DATA group on existing furniture. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen table, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, packs exactly THREE cupcakes into exactly TWO identical shallow boxes. Each box has exactly TWO large fitted circular wells. The first box is full with two cupcakes; Tya places the third cupcake into one well of the second box, whose other well is clearly empty. Keep every well visible from a three-quarter view; no lid hides capacity. Tya has lifted brows, a small closed smile, head tilted at the comically lonely last cupcake, shoulders relaxed and weight forward over the placement. No spare cupcakes, baskets, numeric labels, arrows or text beyond canonical costume text. |
| question | How many boxes are needed even though the last one is only half full? |
| hint | Count each box's capacity, then find the item left after the first full group. |
| nearMiss | Discarding the remainder and counting only full groups |
| nearMissRequires | permission to omit the leftover item; this third cupcake must be packed and therefore needs the partial second box |

#### Overlap correction

| Field | Value |
| --- | --- |
| id | overlap-correction |
| name | Overlap correction |
| meaning | subtracting the shared intersection once when combining two totals |
| observation | Leo lifts one edge of each of two translucent cloth rectangles over a plain tabletop. Their offset overlap forms a clearly doubled central patch, while each cloth has a separate single-layer end and all four outer edges remain visible. |
| inference | the shared middle belongs to both coverings and would enter both totals; remove one count of that overlap to count the union once. |
| hops | 2 |
| code | count(A union B) = count(A) + count(B) - count(A intersection B), for finite sets or a compatible additive measure. |
| when | The reference uses two-set inclusion-exclusion or removes double-counted overlap from compatible quantities. Authoring limits: The two separate extents and their shared part must be visible through real layered material, not color alone. This is not geometric area unless the reference counts area, nor the complete formula for three or more sets. Do not replace the booking-board interval beacon when that independently fires; this cue supports its arithmetic only when the actual code subtracts overlap. |
| guard | Both cloths' separate extents and crossing edges reveal a shared double-layer patch; two disjoint coverings require no correction. |
| budget | One existing human; the two overlapping cloths form one comparison DATA group on existing furniture. No separate Venn diagram, labels or counting board. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm worktable, one soft light. Canonical Leo, huge round glasses, olive jacket and oversized boots, holds up a near corner of each of TWO translucent woven cloth rectangles lying offset across one plain table. Show a broad central DOUBLE-LAYER patch with both physical fabric edges crossing it, plus a broad SINGLE-LAYER end on each side. Mesh and thickness make the overlap clear even without color; all outer boundaries stay visible. Leo bends toward the doubled patch, brows lifted, lips closed in a slight smile, shoulders forward, one cloth corner in each hand. No printed sets, diagram circles, numbers, arrows, extra cloths or people. |
| question | Which part would be counted twice if you simply added both cloth totals? |
| hint | Follow each separate cloth through the middle and compare the number of layers there. |
| nearMiss | Adding two disjoint groups without adjustment |
| nearMissRequires | no shared members or covered region; the central patch visibly belongs to both cloth extents |

#### Conserved transfer

| Field | Value |
| --- | --- |
| id | conserved-transfer |
| name | Conserved transfer |
| meaning | a transfer redistributes a quantity while preserving its total |
| observation | Tya moves one solid piece of clay from the belly of one simple clay figure into the other figure's belly. The donor's fresh cavity matches the transferred piece exactly, and every visible scrap stays on the closed work tray. |
| inference | the receiver gains the same clay the donor loses; distribution changes while the combined amount stays constant. |
| hops | 2 |
| code | Transfer delta with a' = a - delta and b' = b + delta, so a' + b' = a + b, under the reference's domain and no-loss assumptions. |
| when | The reference relies on a conserved sum, balanced exchange or redistribution within a closed modeled system. Authoring limits: Show equal loss and gain as the same transferred material, without hidden sources or discarded scraps. Do not infer that each individual value stays constant, or that floating-point arithmetic, real-world transfers and external fees conserve exactly without assumptions. These plain clay figurines are objects, never extra cast humans or minions. |
| guard | The donor's missing cavity exactly matches the single piece entering the receiver; no extra material or discarded scraps appear. |
| budget | One existing human; the two clay figures, matching cavity and transferred piece form one DATA group. A shallow work tray contains the transfer but is not an accumulation vessel. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, moves ONE chunky clay piece from the belly of one simple featureless clay figurine into the belly of another. The donor has a large fresh scalloped cavity that EXACTLY matches the piece still visible between Tya's hands and the receiver's new belly. Both figurines stand on the same shallow plain work tray; no scraps or outside clay exist. Tya's brows lift, eyes follow the transferred lump, lips form a small closed smile, shoulders turn with her hands and weight shifts toward the receiver. The paired hollow and bulge carry the joke. No scales, measuring marks, extra people, arrows or text beyond canonical costume text. |
| question | What stays unchanged while one belly shrinks and the other grows? |
| hint | Match the missing material to the very same piece entering the other figure. |
| nearMiss | Increasing the total amount by creating new material |
| nearMissRequires | a new external source or material appearing without a matching loss; this receiver gains the same piece missing from the donor |

#### All-results join

| Field | Value |
| --- | --- |
| id | all-results-join |
| name | All-results join |
| meaning | waiting for every required distinct task before consuming their combined results |
| observation | Ness steadies a serving tray with three distinctly shaped recesses: a bread plate and a fruit bowl fill two, while the third soup-bowl recess is empty. The matching soup bowl is visibly only half filled under a still-pouring pot beside the tray; the completed two dishes remain held back with the tray. |
| inference | the combined meal requires three different results; the two completed dishes must wait for the remaining soup task. |
| hops | 2 |
| code | Start the required distinct jobs, await all required completions, then build or consume their combined result. Failure and cancellation follow the reference API's explicit policy. |
| when | The reference uses a join, barrier or aggregate await across distinct required tasks whose results are needed together. Authoring limits: Show distinct outputs, the complete required set and one visibly unfinished member. shared-result has matching requests for one job; this has different jobs for one combined use. Do not infer atomic side effects, simultaneous start, all-or-nothing transactions, or that every await-all API waits after a failure. No second serving trip begins early. |
| guard | Two distinct finished dishes wait beside the missing third place and its still-unfinished dish; matching callers sharing one job is different. |
| budget | One existing human; the three result sites and outputs form one DATA group, with the unfinished vessel belonging to existing kitchen/workshop furniture or charged as one additional element. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workbench, one soft light. Canonical Ness, dark curls, black jacket, gold badge, holds a serving tray with THREE distinct fitted recesses. A finished bread plate fills one and a fruit bowl fills another; the clearly bowl-shaped third recess is empty. Directly beside it, the matching soup bowl is only HALF filled under a tilted pot whose thick stream is still pouring; the pot rests on a simple fixed cradle, no unseen hand. Ness waits with the whole tray, brows gently pinched, closed mouth, shoulders braced and gaze on the unfinished bowl. Keep bread, fruit and missing soup visibly different. No extra diners, duplicated dishes, moving finished food, gears, arrows or text. |
| question | Why is the ready bread and fruit still waiting on the tray? |
| hint | Compare the tray's complete set of places with the one distinct dish still being finished. |
| nearMiss | Matching callers sharing one unfinished computation |
| nearMissRequires | identical requests converging on the same output; this tray requires three different results and is missing one of them |

#### Exclusive access

| Field | Value |
| --- | --- |
| id | exclusive-access |
| name | Exclusive access |
| meaning | only one participant may use a protected shared resource at a time |
| observation | Ness operates the only work surface inside a small open-front workshop booth whose side entrance is latched from inside. Bruno waits outside with an unfinished piece that needs that same surface, while Ness remains free to finish her work and release the latch. |
| inference | the shared workspace is already in use by one holder; another participant must wait until that holder releases access. |
| hops | 2 |
| code | Acquire the mutex before the critical section and release it in guaranteed cleanup; only its holder may access the protected operation while it is locked. |
| when | The reference explicitly protects shared state with mutual exclusion or grants one exclusive resource lease at a time. Authoring limits: Show one actual holder working, the same needed resource and another blocked entrant. circular-wait additionally requires a closed resource dependency cycle, absent here. No fairness, FIFO admission, deadlock freedom, reentrancy or cross-process guarantee follows from a lone lock. The latch is not a striped pruning barrier, trap door or map key. |
| guard | One holder freely works inside the latched shared workspace while another waits outside; the holder needs no resource from that waiter. |
| budget | Two existing humans plus their work as one DATA group; the booth must be the room's existing structure furniture or cost one element. Its small latch is integral, not a second signature prop. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop, one soft light. A small open-front wooden workshop booth clearly reveals its ONE work surface. Canonical Ness, dark curls, black jacket and gold badge, is inside actively shaping one clay piece; the booth's side entrance is latched from inside by a plain short bolt. Canonical Bruno, bald bearded muscular man in black UNO tee, stands outside that side entrance holding an unfinished clay piece that needs the occupied surface. Ness has level brows, closed lips and shoulders forward over her free-moving hands; Bruno's lips are flat, brows lifted, shoulders lowered and gaze on the working holder. She needs no object from him to finish. No padlock keys, chains, boards, striped bars, second workstation or text beyond canonical costume text. |
| question | What must the waiting worker obtain before using this same workspace? |
| hint | Identify the current holder, the occupied resource, and who can release its entrance. |
| nearMiss | Deadlock between workers holding each other's needed resources |
| nearMissRequires | the current holder also waiting for a resource held by the outside worker; she can finish and release access without him |

#### Order matters

| Field | Value |
| --- | --- |
| id | order-matters |
| name | Order matters |
| meaning | exchanging the order of two operations can change the result |
| observation | Tya compares two matching cupcakes with matching candles. On one, icing has flowed around and over the already-inserted candle; on the other, a clean candle passes through a fresh puncture in an already-set smooth icing cap. |
| inference | icing after inserting the candle coats it, while inserting after icing leaves it clean; the reversed operation order gives different outcomes. |
| hops | 2 |
| code | For the pictured input, f(g(x)) != g(f(x)); preserve the reference's required operation order instead of assuming the operations commute. |
| when | The reference depends on sequencing two transformations, validates before mutating, or demonstrates noncommuting operations with an actual counterexample. Authoring limits: Both operation orders must leave visible physical evidence on otherwise matching inputs. Mere different outputs do not prove the order changed; input differences, tools and materials must be controlled. Do not infer which order is correct without the stated task. No left-to-right arrows: the evidence must survive mirroring. Candles remain unlit. |
| guard | Otherwise identical inputs show icing over one candle and a clean candle puncturing set icing; the physical traces must establish reversed order. |
| budget | One existing human; the two controlled outcomes form one comparison DATA group on existing furniture. No duplicated person, comic panels or temporal arrows. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm baking table, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, compares TWO otherwise identical cupcakes with identical UNLIT plain candles. On one cupcake, a thick poured icing layer visibly continues UP and OVER its already-inserted candle, coating the candle's sides. On the other, a clean candle has just been pushed through a crisp puncture in an already-set smooth icing cap; lifted crumbs of icing ring its clean shaft. Show both causal textures large. Tya's hands hover separately over the two results, brows raised, closed smile, head tilted between them and shoulders open. No flames, unequal ingredients, third cupcake, arrows, sequence numbers or text beyond canonical costume text. |
| question | Why did the same two ingredients produce different candle surfaces? |
| hint | Decide which operation must have happened last from the icing's physical edges. |
| nearMiss | Two operations whose order never changes the result |
| nearMissRequires | equal results for both orders on the same input; these controlled examples leave different final surfaces |

#### Fallback tool

| Field | Value |
| --- | --- |
| id | fallback-tool |
| name | Fallback tool |
| meaning | switching to an available alternative when the preferred operation fails |
| observation | Leo finishes mixing batter with a fork while a visibly broken whisk lies beside the same bowl. The whisk's detached wires cannot stir, while the fork is immersed in the batter and leaves the active mixing furrow. |
| inference | the preferred tool cannot complete the job; the working alternative continues the same required task. |
| hops | 2 |
| code | Attempt the primary operation; on the documented recoverable failure, run the compatible fallback. Propagate failures outside that fallback contract. |
| when | The reference explicitly provides an alternate implementation, resource or recovery path that still satisfies the task after a defined primary failure. Authoring limits: Show a failed primary and a functioning substitute on the same job. A retry uses the original operation; an unrelated second task is not fallback. No promise of equal speed, quality or side-effect safety follows unless the reference provides it; account for partial primary effects before retrying or switching. |
| guard | A visibly broken primary tool lies unused while a different working tool continues the same task; another attempt with the broken tool fails. |
| budget | One existing human; failed and active tools plus the bowl are one relationship DATA group on existing furniture. No extra helper human. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workshop, one soft light. Canonical Leo, eight-year-old with huge round glasses, olive jacket and oversized boots, uses an ordinary fork to stir thick batter in one bowl. A broken whisk lies immediately beside the SAME bowl: its detached bent wire head sits visibly separate from its useless handle. The working fork is immersed, pulling one clear mixing furrow through the batter. Leo has level brows, relaxed lids, a small closed smile, head lowered to the useful fork, shoulders unbunched and weight leaning steadily into the substitute tool. The tiny successful fork beside the grand failed whisk makes the joke. No second bowl, working replacement whisk, arrows, labels or extra people. |
| question | How can the job continue after the whisk breaks? |
| hint | Find the failed preferred tool and the different tool now doing its actual work. |
| nearMiss | Retrying the same failed primary operation unchanged |
| nearMissRequires | another attempt with the original tool; the broken whisk remains unused while a different functioning tool takes over |

#### Deadline stop

| Field | Value |
| --- | --- |
| id | deadline-stop |
| name | Deadline stop |
| meaning | unfinished work stops when its allotted deadline is reached |
| observation | Beside Bruno's unfinished clay press, a fixed hourglass-shaped sand reservoir has emptied into a separate lower receiving cup. That cup visibly weighs down a broad lever whose opposite end has stopped the press handle; a half-shaped piece remains under the arrested plate. |
| inference | the available interval has expired and triggers the physical stop; the remaining work is cancelled before completion. |
| hops | 2 |
| code | Set a deadline, detect its expiry, and have cooperative work or a cancellation-aware operation stop when that deadline is reached. Merely timing out the caller does not prove the underlying work stopped. |
| when | The reference both observes a timeout or deadline and actually cancels or halts the unfinished operation; a caller giving up alone is insufficient. Authoring limits: Show elapsed timer, causal stop and unfinished work together. aged-wait proves elapsed delay without cancellation; normal completion leaves no unfinished task. This cue does not imply instant interruption, rollback, reclaimed side effects or cancellation of every child task. The timer has no recursion gears or numeric duration. Its upper reservoir is fixed and its lower receiving cup moves independently: a sealed hourglass has constant total weight and cannot trigger this lever merely by redistributing its sand. |
| guard | An emptied fixed reservoir fills an independent cup that trips a visible stop against unfinished work; elapsed time without stopping is insufficient. |
| budget | One existing human and unfinished DATA group; the sand timer with independently supported receiving cup and directly linked stop costs one mechanism element unless already part of the setting. It never substitutes for environmental Big-O danger. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Bruno, bald bearded muscular man in black UNO tee, holds a plain lever press arrested above a visibly HALF-shaped clay star. Beside the handle, an hourglass-shaped timer has a fixed EMPTY upper sand reservoir with an open narrow neck, clearly separated from an independent lower receiving cup now FULL of sand. The cup sits on one end of a broad pivoted wooden lever; its gained sand weight lowers that end and raises the opposite stop into solid contact with the press handle. Show the fixed reservoir, air gap, independent cup and short linkage clearly, no hidden gearwork. Bruno has raised brows, closed flat mouth, shoulders pulled back, feet braced and eyes on the blocked handle while unfinished clay stays untouched. No clock numerals, fire, arrows, extra people or text beyond canonical costume text. |
| question | Why has the press stopped while the clay piece is still unfinished? |
| hint | Trace the emptied fixed reservoir, separate filled cup, and lever touching the stopped handle. |
| nearMiss | A long wait during which the task remains able to continue |
| nearMissRequires | ongoing work without a deadline-triggered stop; here the elapsed timer has physically arrested the unfinished operation |

#### Propagation lag

| Field | Value |
| --- | --- |
| id | propagation-lag |
| name | Propagation lag |
| meaning | asynchronous update delivery temporarily leaves another replica on an older state |
| observation | Ness's nearer workstation has a newly fitted star-shaped insert, while Tya's farther matching workstation still uses an old round insert. A second matching star insert travels between them on one plain transport tray, with the old removed round insert beside Ness's updated station. |
| inference | the new state has reached one station but its update is still in transit to the other; the other station temporarily exposes the old state. |
| hops | 2 |
| code | After one replica accepts revision r+1, another may still serve revision r until that update is delivered and applied; eventual convergence requires the reference's delivery and conflict-resolution assumptions. |
| when | The reference permits asynchronous replication, delayed synchronization or temporarily stale reads while an update propagates. Authoring limits: Show matched stations, the former state, one applied change and the same change in transit. Different unrelated tasks prove no lag. lazy-switch stores a deliberate deferred tree update, whereas this is delivery delay between replicas. Do not promise a time bound, read-your-writes, automatic conflict resolution or guaranteed convergence without its assumptions. No phantom message labels or invisible network links. |
| guard | Matched stations show one applied star update, one older round state and the same star update still in transit; unrelated jobs are insufficient. |
| budget | Two existing humans and one comparative DATA group; the two matched workstations must reuse the room's structure furniture. If their connection and update cannot remain legible within seven elements, keep this as a standalone study card. |
| prompt | handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop with two matching workstations in near-to-far depth, one soft light. Canonical Ness, dark curls, black jacket and gold badge, works at the nearer station with its newly installed STAR-shaped insert; the removed old ROUND insert lies right beside it. Canonical Tya, high ponytail and pink hoodie over T tee, still uses the identical ROUND insert at the farther matching station. A second STAR insert, exactly matching Ness's installed one, sits visibly midway between them on a single plain delivery tray sliding along their connecting bench. Ness keeps level brows, closed smile and hands at her updated station; Tya keeps level brows, closed lips and hands at the old station, gaze on her current work. No messenger, arrows, letters, clocks, third station or text beyond canonical costume text. |
| question | Why does the farther station still expose the old shape? |
| hint | Compare both current inserts, then find where the matching update has reached. |
| nearMiss | An update already applied everywhere at once |
| nearMissRequires | every replica displaying the new state; one station still uses the old round insert while its new star insert remains in transit |

---
