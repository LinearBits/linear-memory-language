## 14. Roster Notes, Open Slots & Owner Decisions

**The v2.0 roster (2026-08-19)** — the ownership inversion:

- **Owners (4, non-human):** **Badger** → DFS (Badger inside a maze = DFS with recursive
  backtracking; prefix-sum mode retired — prefix accumulation is a §3.3 modifier).
  **Gigabyte** → BFS (ground ripples; distance layers; multi-source wavefronts; BFS
  hand-offs; Gigabyte + maze = BFS; heap mode retired — the heap is furniture worked by
  `shelf-rank`). **Buffer** → strings (tiles; the pattern rail kept as his with the same
  meaning; two Buffers = compare two strings, opposite ends = palindrome; slow-pointer and
  witness bans kept). **Mr. Null** → invalidity (the doorway on the attack line; a marker,
  never an anchor).
- **Beacons (owner-free, §3.2):** fourteen of the user's fifteen rows — big head, long
  reaching arms, height lineup, taller arrival, minions, laughing minion with a basket, one
  real sliding window, two real sliding windows, too hot / too cold, split staircase, gear
  nest, shuffled deck, hotel booking board, sad empty-handed return — (the fifteenth, Mr.
  Null through a doorway, is the owner's marker, §3.1) plus the conversions of the
  remaining v1.x verbs, human and retired-character alike: greedy grab, rolled sheet,
  barrier, family table, shortest rope, re-link, tile march, looping footprints, two
  walkers, lamp at the junction, shelf rank, chalk pair, byte switches, magnifying glass,
  open machine. Each carries a confusable-with guard and a thumbnail class. The comparator
  is the sorting modifier keyed by a visible rule.
- **Modifiers (§3.3):** sorting, frequency counting, visited or seen, partitioning,
  reversal, running total or prefix accumulation, duplicate detection.
- **The free cast (9 humans, §3.4):** Prof. Quest, H, Ness, Tya, Leo, Ben, Link, Bruno,
  Dex — canonical looks frozen, emotional home ranges and physical fit recorded, no
  technique bound to any of them. Casting by emotion, physical fit, and variety; adjacent
  rooms never star the same human. Relics for classic named algorithms (Euclid: a pair of
  worn measuring rods, the shorter laid against the longer) stay a pedestal detail under
  the magnifying glass — owner-free, like the glass.

**Legacy mapping — how the old per-human verbs were converted**, so an author reading a
v1.x spec can map it: H's discard cloth (the halving shroud) → `too-hot-too-cold` (the
narrowing place) and `split-staircase`; H's height mode → the depth-scale staging rule (§5); Tya's window →
`sliding-window`; Tya's converging frame → `long-arms` / `two-windows`; Tya's ramp → the
sorting modifier; Leo's notebook → `big-head` with the table as DATA; Leo's clipboard →
`rolled-sheet`; Ben's graded tray → `greedy-grab`; Ben's re-graded tray → the sorting
modifier keyed by a rule; Ness's thread → Badger + maze and `sad-return`; Ness's shears →
`barrier`; Link's chains → `re-link`; Link's plumb line and the calendar wall →
`booking-board`; Bruno's tables → `family-table`; Bruno's ropes → `shortest-rope`; Dex's
chalk → `chalk-pair`; Dex's jar → `shuffled-deck`; Quest's magnifying glass →
`magnifying-glass`; Quest's torn map → `minions` / `minion-basket`; Quest's open machine →
`open-machine`; Badger's ore carts → the running-total modifier; Gigabyte's trophy-shelf
eating → `shelf-rank`; the v1.x cycle cue → `looping-footprints` (visited set) and
`two-walkers` (Floyd).

**Retired bindings (history; never reintroduced):** every human "owns / anchors" line of
v1.0–v1.11 is converted above or replaced — the calendar wall by the hotel booking board,
the plumb line by the current-day divider, the discard cloth by the narrowing place, the
thread by the maze and the sad return, the torn map by the minions. The mode rule for
multi-owned characters is gone: one beacon per technique per room, props never mixed, a
fired owner/beacon never dropped. The four characters retired in v1.11 stay retired.

**Open slots — techniques with no owner or beacon of their own** (render under the stated
provisional binding):

- **Range queries / segment tree:** breaker panel (§5), structure-star under the
  magnifying glass with the depth-scale human in frame (it is a tree). A dedicated beacon
  is still an owner decision.
- **The explicit stack as load-bearing idea** (iterative DFS with a hand-held stack): the
  plain plate tower as furniture beside Badger (`next-cells-plate-tower`, §5 implementation
  props — checker chips on plates, the top plate seated) — Badger still anchors the walk.
- **Shortest path** is owner-free by design (lantern corridor junction + `lamp-carrier`);
  it is not an open slot.

**Production blocks & debts:**

- **v2.0 regeneration debt — the big one.** Every shipped room whose cue was a
  human-owned verb is now **legacy**: any plate where H's discard cloth, Tya's frame, Leo's
  notebook, Ben's tray, Ness's thread or shears, Link's plumb line, Bruno's tables or
  ropes, Dex's chalk or jar, or Quest's map or glass _carried the technique by identity_
  must be re-specified against §3.2 — the same human may be recast as the performer, but
  the spec must name the beacon, the props must match its exclusive signature, and
  captions, lesson copy, and narration must say the beacon, not the human. Also legacy:
  every heap-loop plate with Gigabyte in heap mode, every prefix-sum plate with Badger's
  carts, every calendar-wall interval room (now the booking board), every monotonic-stack
  plate tower (now the height lineup). Ordering: **owner-MUST violations first** (Gigabyte
  or Badger missing or off-technique; a string room without Buffer; an invalid-placement
  room without Mr. Null), then anchors that read a human as the cue, then settings, then
  faces.
- **Older debts fold in under the same ordering:** the Aug-09 pattern-room plates
  (prefix-sum→Ben, hash-map→Dex, DFS→Quest, binary-search→Leo); topological-sort rooms
  without the bike stand; "Digger" in copy; tree/trie rooms without a body against the
  structure — the **Tries topic scene and intro video cast on Badger**
  (`dataStructureTopicMedia.ts`) is still stale: a trie room anchors on Buffer's tiles in
  the drawers with a depth-scale human at the wall, and the video must be re-shot, not
  relabelled.

**Owner decisions still open** (each is a real fork; the grammar works either way):

1. **A signature sound per room** for the video and narration layer (the lantern's creak,
   the plate crash, the gear tick, the ripple's thud). Free encoding in motion, dead weight
   in stills.
2. **Range queries / segment tree** still has no beacon of its own (above).
3. **Mr. Null's reach beyond placements** — whether a failed constraint that is not
   positional (capacity exceeded, a budget overrun) may also be marked by his doorway, or
   stays with the human's recoil alone. Provisionally, and as §3.1 states: doorway for
   positional checks only (row, column, diagonal, adjacency).
4. **A beacon id registry** in code (`beacon:` values as an enum in the spec validator,
   `performer:` always present, `witness:` optional, the beacon → performer history for
   the §3.4 spread law, `variant:` and `distinct_from:` for the §13 route and two-cue
   tests) — recommended, not yet built.

**Owner assignments — history (v1.3–v1.11):** Digger renamed Badger (v1.3);
heap-as-technique to Gigabyte (v1.3 — retired in v2.0); string matching to Buffer (v1.6 —
kept); the climb picture (v1.7, v1.10 — historical, superseded by §7a in v2.4); four
characters retired (v1.11 — kept).
Every human assignment (v1.5–v1.8) is converted to beacons above.

---
