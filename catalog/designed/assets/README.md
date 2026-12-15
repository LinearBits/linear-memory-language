# Asset library — the unified, recognisable objects of Big O City (v2.0)

Every folder holds one asset: a `prompt.md` (full art brief — shape, material, scale, colour,
Glossy studio-CGI house style, views, states, never-rules) and, once rendered, the images you drop in
(`sheet.png`, `hero.png`, `variants/*.png`). Rooms reference assets **by id**, so the same
pantry, the same staircase, the same thermostat appears in every room that needs it.

The separate [`music-signatures/`](./music-signatures/README.md) family holds original mnemonic
melody specifications and generation prompts for the 24 course patterns plus the directed-cycle
supplemental scene. Its future audio renders sit beside each signature; it is not part of the
image-sheet generation queue.

The machine index is [`asset-index.json`](./asset-index.json). Its `photos[]` field retains
the current reference picture and any unselected correction for each visual vocabulary asset.
The 25 music signatures have an empty `photos[]` field because they are audio definitions.

[`photo-catalog.json`](./photo-catalog.json) is the static 2D review map: 53 working shapes,
2 approach cues, 8 SQL operations, all 381 primary problem pictures, and 21 dedicated
alternate pictures, alongside the vocabulary. Each asset can hold multiple photos. A/B,
repair, and local Design options remain marked as candidates; only a `selected` photo
represents the current published choice. The private admin Memory Language review shows
the pictures with 795 source-linked method mappings for review, 733 distinct authored approaches, and
918 distinct declared type expressions. Run
`python3 scripts/check-memory-language-photo-catalog.py` from the repository root to check
the catalog and its private image copies. The import source is the local code and picture
audit supplied to `scripts/import-memory-language-photo-catalog.py --audit-root <audit-directory>`.

[`STYLE.md`](./STYLE.md) documents the retained v2 sheets. New static picture options
follow the [v3.1 Human Inference grammar](../../../web/docs/memory-room-grammar-v3-human-inference.md)
and keep earlier art available for comparison.

## Settings — the rooms (one per data structure)
- [`pantry-run`](./settings/pantry-run/prompt.md) — **Pantry / locker wall / shoe-cubby wall** · Array / list
- [`compositor-bench`](./settings/compositor-bench/prompt.md) — **Compositor's bench** · String
- [`key-cabinet`](./settings/key-cabinet/prompt.md) — **Entry-hall key cabinet** · Hash map / set
- [`plate-tower`](./settings/plate-tower/prompt.md) — **A plain tower of stacked plates or trays** · Stack
- [`ticket-hallway`](./settings/ticket-hallway/prompt.md) — **Ticket hallway** · Queue
- [`chain-workshop`](./settings/chain-workshop/prompt.md) — **Chain workshop** · Linked list
- [`stairwell-landing`](./settings/stairwell-landing/prompt.md) — **Stairwell landing** · Tree
- [`detective-corkboard`](./settings/detective-corkboard/prompt.md) — **Detective case room** · Graph
- [`partition-maze`](./settings/partition-maze/prompt.md) — **Partition maze** · Maze
- [`tiled-floor`](./settings/tiled-floor/prompt.md) — **Tiled floor room** · Grid / matrix
- [`trophy-shelf`](./settings/trophy-shelf/prompt.md) — **Trophy shelf** · Heap
- [`nesting-drawers`](./settings/nesting-drawers/prompt.md) — **Wall of tiny nesting drawers** · Trie
- [`hotel-booking-board`](./settings/hotel-booking-board/prompt.md) — **Hotel booking board** · Intervals / ranges
- [`conveyor-slot`](./settings/conveyor-slot/prompt.md) — **Conveyor — the parcel slot** · Stream
- [`gear-machine`](./settings/gear-machine/prompt.md) — **Gears inside a real functioning machine** · Recursion / call stack
- [`lantern-corridors`](./settings/lantern-corridors/prompt.md) — **Lantern corridor junction** · Weighted graph / shortest path
- [`breaker-panel`](./settings/breaker-panel/prompt.md) — **Breaker panel** · Range query / segment tree
- [`workshop-bench`](./settings/workshop-bench/prompt.md) — **Workshop bench** · Design / system
- [`bike-stand`](./settings/bike-stand/prompt.md) — **The bike assembly stand** · Topological sort (mandated analogy)

## Beacons — owner-free signs, one stable meaning each
- [`big-head`](./beacons/big-head/prompt.md) — **DP direction proportions** (Paradigm) · Enlarged mind/head means top-down memoization; enlarged waist-down lower body means bottom-up construction
- [`rolled-sheet`](./beacons/rolled-sheet/prompt.md) — **Rolled sheet** (Paradigm) · Rolled-state DP: the running best-so-far in O(1) space
- [`greedy-grab`](./beacons/greedy-grab/prompt.md) — **Greedy grab** (Paradigm) · Greedy choice: the locally best pick every step, never revisited
- [`minions`](./beacons/minions/prompt.md) — **Minions** (Paradigm) · Divide and conquer: subproblems return partial results
- [`minion-basket`](./beacons/minion-basket/prompt.md) — **Laughing minion with a basket** (Paradigm) · A subproblem has succeeded and is returning a value for combination
- [`sad-return`](./beacons/sad-return/prompt.md) — **Sad empty-handed return** (Paradigm) · A failed recursive branch: undo the latest choice and backtrack
- [`barrier`](./beacons/barrier/prompt.md) — **Barrier before the walk** (Paradigm) · Pruning / branch-and-bound: cut the branch before descending
- [`gear-nest`](./beacons/gear-nest/prompt.md) — **Gear nest** (Paradigm) · Pure recursion: smaller gears repeat the same job and the smallest gear is the base case
- [`family-table`](./beacons/family-table/prompt.md) — **Family table** (Structure-transform) · Union-find: join two sets; the root is the family head
- [`shortest-rope`](./beacons/shortest-rope/prompt.md) — **Shortest rope first** (Structure-transform) · Minimum spanning tree (Kruskal): cheapest edge first; skip any edge that closes a loop
- [`re-link`](./beacons/re-link/prompt.md) — **Re-link** (Structure-transform) · Linked-list surgery: pointer rewiring
- [`booking-board`](./beacons/booking-board/prompt.md) — **Hotel booking board** (Structure-transform) · Sweep line, active intervals, overlap counting, room allocation; merging = overlapping bookings fused into one longer slat
- [`tile-march`](./beacons/tile-march/prompt.md) — **Tile march** (Traversal) · Matrix simulation: the same rule applied cell by cell, in place — each tile changes by the board's current state alone (neighbours' present values, a fixed rule)
- [`looping-footprints`](./beacons/looping-footprints/prompt.md) — **Looping footprints** (Traversal) · Cycle detection by a visited set: you have been here before
- [`two-walkers`](./beacons/two-walkers/prompt.md) — **Two walkers** (Traversal) · Cycle detection by fast and slow pointers (Floyd)
- [`lamp-carrier`](./beacons/lamp-carrier/prompt.md) — **Lamp at the junction** (Traversal) · Shortest path on a weighted graph (Dijkstra family): settle the nearest unsettled node next
- [`sliding-window`](./beacons/sliding-window/prompt.md) — **One real sliding window** (Search & order) · Sliding-window technique
- [`two-windows`](./beacons/two-windows/prompt.md) — **Two real sliding windows** (Search & order) · Two-pointer technique — two independent indices over two sequences (selector below)
- [`long-arms`](./beacons/long-arms/prompt.md) — **Long reaching arms** (Search & order) · Two pointers spanning a sequence or interval
- [`too-hot-too-cold`](./beacons/too-hot-too-cold/prompt.md) — **Too hot, too cold** (Search & order) · Binary search: test the midpoint and discard the impossible half
- [`split-staircase`](./beacons/split-staircase/prompt.md) — **Split staircase** (Search & order) · Binary-search-tree lookup: compare at the node, discard one subtree, descend into the other
- [`taller-arrival`](./beacons/taller-arrival/prompt.md) — **Taller arrival** (Search & order) · Monotonic stack: pop until order is restored
- [`shorter-arrival`](./beacons/shorter-arrival/prompt.md) — **Shorter arrival** (Search & order) · Monotonic increasing histogram stack: a shorter height pops taller bars
- [`shelf-rank`](./beacons/shelf-rank/prompt.md) — **Shelf rank** (Search & order) · Heap push/pop loop (size-k heap, k-th largest, top-k, merge-k, a priority queue popped in order)
- [`shuffled-deck`](./beacons/shuffled-deck/prompt.md) — **Shuffled deck** (Search & order) · Random choice or randomized selection (a quickselect pivot, a reservoir keep, a shuffle)
- [`height-lineup`](./beacons/height-lineup/prompt.md) — **Height lineup** (Data cue) · Greater value — a data cue, not a technique: it stages comparisons
- [`chalk-pair`](./beacons/chalk-pair/prompt.md) — **Chalk pair** (Substrate & structure-star) · Math / cipher: a closed-form mapping
- [`byte-switches`](./beacons/byte-switches/prompt.md) — **Byte switches** (Substrate & structure-star) · Bit manipulation
- [`magnifying-glass`](./beacons/magnifying-glass/prompt.md) — **Magnifying glass** (Substrate & structure-star) · The data structure itself is the idea (structure-star rooms, §4.3)
- [`open-machine`](./beacons/open-machine/prompt.md) — **Open machine** (Substrate & structure-star) · Designing the object: its API is the room, its internals are the structures
- [`null-doorway`](./beacons/null-doorway/prompt.md) — **Mr. Null through a doorway** (Validity marker) · That placement or choice is invalid

## Implementation props — furniture that shows the code's shape
- [`map-bare-tag-vs-keyed-tag`](./props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare · _Entry-hall key cabinet (hash map / set), under the setting _
- [`bare-hook`](./props/bare-hook/prompt.md) — a map miss / a failed membership test · _Entry-hall key cabinet_
- [`queue-two-counters-deque`](./props/queue-two-counters-deque/prompt.md) — a deque — serve or add at either end · _Ticket hallway (queue)_
- [`dummy-ring`](./props/dummy-ring/prompt.md) — a dummy head node · _Chain workshop (linked list), under re-link_
- [`carabiner-saved-next`](./props/carabiner-saved-next/prompt.md) — save next before rewiring · _Chain workshop, under re-link (reversal)_
- [`list-link-size-sorted`](./props/list-link-size-sorted/prompt.md) — list values; sorted lists; merge by the smaller head · _Chain workshop_
- [`rail-end-cap`](./props/rail-end-cap/prompt.md) — null child / base case · _Stairwell landing (tree), under the depth-scale body or split-staircase_
- [`landing-niche-value`](./props/landing-niche-value/prompt.md) — node.val — the value compared at the node · _Stairwell landing_
- [`graph-clusters-components`](./props/graph-clusters-components/prompt.md) — connected components — the outer loop over unvisited nodes · _Detective case room (graph)_
- [`corkboard-photo-flip`](./props/corkboard-photo-flip/prompt.md) — visited set over graph nodes · _Detective case room_
- [`edge-list-on-the-desk`](./props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing · _Detective case room_
- [`skirting-bounds`](./props/skirting-bounds/prompt.md) — bounds check · _Tiled floor room (grid)_
- [`laid-over-tiles`](./props/laid-over-tiles/prompt.md) — simulate into a copy vs in place · _Tiled floor room, under tile-march_
- [`checker-chip-state`](./props/checker-chip-state/prompt.md) — a grid position stored as a value · _Tiled floor / maze, with any nested container_
- [`trie-closed-box-end-of-word`](./props/trie-closed-box-end-of-word/prompt.md) — end-of-word flag · _Wall of nesting drawers (trie)_
- [`board-loose-slat-tray`](./props/board-loose-slat-tray/prompt.md) — the unsorted input and intervals.sort(key=start) before the sweep · _Hotel booking board (intervals)_
- [`stream-k-trough`](./props/stream-k-trough/prompt.md) — a fixed-size window over a stream · _Conveyor _
- [`peek-flap`](./props/peek-flap/prompt.md) — peek() vs next() / hasNext() · _Conveyor _
- [`string-type-case`](./props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map · _Compositor's bench (string)_
- [`spacer-blanks`](./props/spacer-blanks/prompt.md) — delimiters · _Compositor's bench_
- [`lazy-switch`](./props/lazy-switch/prompt.md) — lazy propagation · _Breaker panel (segment tree) _
- [`drag-scuffs`](./props/drag-scuffs/prompt.md) — union by size / rank · _Union-find _
- [`plate-and-lid`](./props/plate-and-lid/prompt.md) — matching pairs on a stack · _Stack _
- [`bench-slot-lever-lip`](./props/bench-slot-lever-lip/prompt.md) — the public API as the machine's few controls; internals as structures · _Workshop bench (design), under open-machine_
- [`cross-empty-slot`](./props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing · _Every slot-bearing setting_
- [`high-water-peg`](./props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop · _Pantry / locker wall_
- [`under-arm-temp`](./props/under-arm-temp/prompt.md) — the temp variable of an in-place swap · _Pantry / locker wall_
- [`output-bench`](./props/output-bench/prompt.md) — a result collection built up, vs in-place editing · _Pantry_
- [`open-lids-behind`](./props/open-lids-behind/prompt.md) — the processed prefix of the array · _Pantry / locker wall (lidded bins)_
- [`lidded-run-ahead`](./props/lidded-run-ahead/prompt.md) — early return / break once found · _Pantry / locker wall_
- [`skipped-lid`](./props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop · _Pantry / locker wall_
- [`adjacent-hands`](./props/adjacent-hands/prompt.md) — adjacent-pair comparison · _Pantry_
- [`armful-batch`](./props/armful-batch/prompt.md) — batch / chunk processing vs one at a time · _Conveyor_
- [`lashed-pair`](./props/lashed-pair/prompt.md) — a pair / tuple carried as one value · _Trophy shelf (heap entries)_
- [`two-end-vessels`](./props/two-end-vessels/prompt.md) — two accumulating passes from opposite ends · _Pantry / array run_
- [`next-cells-plate-tower`](./props/next-cells-plate-tower/prompt.md) — an explicit stack for iterative DFS · _Partition maze over a grid or graph, with Badger_
- [`two-plate-towers-queue`](./props/two-plate-towers-queue/prompt.md) — a queue built from two stacks with the amortized pour · _Workshop bench (Implement Queue using Stacks) _
- [`lazy-susan-ring-buffer`](./props/lazy-susan-ring-buffer/prompt.md) — circular buffer / modulo indexing · _Pantry (array)_
- [`pigeonhole-bucket-rack`](./props/pigeonhole-bucket-rack/prompt.md) — index-by-value: bucket sort, counting sort, top-k by frequency buckets · _Pantry (array) _
- [`prefix-vessel-row`](./props/prefix-vessel-row/prompt.md) — a stored prefix-sum array (vs the single running vessel); range sum by difference · _Pantry (array)_
- [`memo-jars-on-the-works`](./props/memo-jars-on-the-works/prompt.md) — memo lookup before the recursive call; the table keyed by the call's argument · _Recursion _
- [`drawer-depth-matches-trench`](./props/drawer-depth-matches-trench/prompt.md) — DFS carrying a trie node; prune when the child is missing · _Partition maze (tiled floor) with the trie drawer wall nested on a side wall _
- [`two-mirrored-shelves-median`](./props/two-mirrored-shelves-median/prompt.md) — two heaps (max-heap lower half, min-heap upper half) kept balanced · _Trophy shelf (heap)_

## Channels — the fixed signals every room carries
- [`difficulty-rug`](./channels/difficulty-rug/prompt.md) — The rug — difficulty tint (3 variants: easy/medium/hard)
- [`climb-picture`](./channels/climb-picture/prompt.md) — The climb picture — complexity on the wall (7 variants)
- [`trap-door`](./channels/trap-door/prompt.md) — The trap door — the boarded wrong turn

## Characters
Character sheets live in [`../memory-language/characters/`](../memory-language/characters/README.md).
