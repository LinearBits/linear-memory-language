## 4. Choosing the Anchor

Resolution is mechanical. Rules fire for **owners and beacons** (§3.1–3.2) — never for
humans, who fire nothing and certify nothing.

1. **Exactly one anchor-grade rule fires** (one owner's technique, or one technique
   beacon) → that owner or beacon anchors. Done. A performed beacon is then cast (§3.4).
2. **Several fire** → the **Big Idea test**: _"What one sentence would you whisper to a
   friend so they could solve it?"_ The technique in that sentence anchors. If still
   ambiguous, three tiebreaks in order:
   - **The loop beats the prep:** the technique driving the enumeration / decision loop
     outranks one used as precompute, pruning, or acceleration. (Palindrome Partitioning:
     over a choice space the backtracking-family beacon anchors — `sad-return` walking
     back from a cut that failed — and the palindrome table is a `big-head` support.)
   - **The walk beats the choice; the action beats the moment** — this is the one place
     state-beacon precedence is stated: on a grid, graph, or tree that is _walked_
     (adjacent cells, edges, children), **Badger** or **Gigabyte** anchors and the
     backtracking-family beacons are support; over a _choice space_ (placements, cuts,
     sums that can fail) the backtracking beacons anchor. **Enumeration over a choice
     space with no failing branch** (subsets, permutations, combinations) is a DFS over
     the decision tree: **Badger anchors in a branching tunnel (not a maze)**, a basket of
     the gathered items sitting unheld on the floor at each finished tunnel end (a
     collected result — `minion-basket` props are not used), the tunnel he is in still open
     ahead; the sad return appears only when a branch actually fails (a sum overshoot, an
     invalid placement). The **state beacons** (`sad-return`, `minion-basket`) are moments:
     they anchor only when no owner or action beacon drives the loop — whatever carries
     the verb anchors, and the moment is its support (the sad return anchors N-Queens
     because nothing else walks; Badger anchors Word Search and the sad return follows
     him). Mr. Null's doorway is a marker, never a candidate (§3.1, §3.5).
   - **The ladder**, by technique family, listing owners and beacons (never humans). The
     ladder ranks _families_; it does not override the tiebreak above — a state beacon
     listed on the paradigm rung still anchors only when nothing drives the loop:
     paradigm (`big-head`, `rolled-sheet`, `greedy-grab`, `minions` / `minion-basket`,
     `sad-return`, `barrier`, `gear-nest`) >
     structure-transform (`family-table`, `shortest-rope`, `re-link`, `booking-board`) >
     traversal (**Gigabyte**, **Badger**, `tile-march`, `looping-footprints`,
     `two-walkers`, `lamp-carrier`) >
     search & order (`sliding-window`, `two-windows`, `long-arms` (not on strings — see
     §3.5 two Buffers), `too-hot-too-cold`, `split-staircase`, `taller-arrival`,
     `shelf-rank`, `shuffled-deck`, **Buffer's pattern rail**) >
     substrate (**Buffer's tiles**, `chalk-pair`, `byte-switches`).
     Every displaced MUST owner or beacon stays in the scene as support — **a fired rule
     is never dropped**. If fired rules exceed the 3-character cap, the cap yields, not the
     cast: the room may hold 4, with substrate-rung figures small at the edge doing their
     verb. (`magnifying-glass` and `open-machine` are fallbacks, rules 3–4, not rungs;
     `height-lineup` is data; Mr. Null is a marker.)
3. **Zero technique rules fire** (pure data-structure problems — hash map, a plain stack or
   queue, a heap merely _held_): **the structure furniture is the star**, investigated by
   the **magnifying-glass beacon** — any human, Prof. Quest the natural default by
   personality, never by ownership — one investigative verb, glass on the furniture's
   telling detail: **the detail under the lens is always the structure's operation
   frozen** — a tag hanging on the one hook that matches it, the top plate alone lifted, the
   front of the rope-line being served — never an idle piece of furniture. Owners never
   appear off-technique; their presence is a certificate (Gigabyte ⇒ BFS must stay true).
   Note the boundary: a heap driven by a **push/pop loop** fires the `shelf-rank` beacon —
   that is a technique, not furniture, and it anchors. Tree and trie rooms are rarely zero-rule: a BST lookup fires
   `split-staircase`, a walk fires Badger or Gigabyte, a string trie fires Buffer; when one
   truly is (a structure built and merely held), the magnifying glass investigates the
   stairwell or drawer wall and the depth-scale human (§5) stands in frame — they may be
   the same person.
4. **Design-course problems** (the whole design course — LRU cache, rate limiter, the
   rest): **the workshop bench and the `open-machine` beacon anchor** — any human, hands
   inside the open-panel machine (§5), Prof. Quest the default casting (his backpack's
   compartments emptied out as its parts only when he is the one cast). The machine's
   internals still encode the real structures as furniture, and any owner or beacon whose
   rule fires appears as support. This overrides rule 3 for the design course.

**Mr. Null never anchors** (§3.1): he marks the invalid choice while an owner or beacon
carries the verb.

**Co-anchors** are allowed only when two owners/beacons perform **one shared action** as a
single visual unit (two Buffers comparing the end tiles of one rail). They count as 2 of
the 3-character budget, leaving at most 1 support. Never two separate focal actions — an
owner tunneling while a human walks back from a dead branch is anchor plus support, not a
pair. The spec records a pair as `anchor: { pair: [...], action, faces }` (§10).

**Humans never fire.** If the encoder finds itself writing "H's rule" or "Leo's rule", the
spec is wrong: only the owner and beacon rows in §3.1–§3.2 fire, and the humans are cast
afterwards (§10 step 4).

---
