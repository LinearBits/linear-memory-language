# Trophy shelf — `trophy-shelf`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A staircase-shaped shelf of open slots where trophies sit in size order, with the one being watched always in the top slot and a bin on the floor under its edge.

## What it means in a room
- **Stable meaning:** Heap — "slots in a visible size order, the _watched_ item in the top slot — best OR worst, whichever the solution tracks; a size-bounded heap is a shelf with exactly k slots, overflow ejected into a bin below; an unbounded one has an output row beside it."
- **What the student infers:** `heappush` / `heappop`; `if len(heap) > k: heappop`; `while heap: pop the best` — a heap push/pop loop (size-k heap, k-th largest, top-k, merge-k, a priority queue popped in order). The top slot is `heap[0]`.
- **Reads at thumbnail by:** a stepped staircase silhouette of open slots climbing to one tall-end slot, the trophies inside forming a monotonic size ramp, a squat bin on the floor under the tall end. Shape and count carry it; no colour needed.

## Canonical look — the spec every render must match
- **Overall shape:** a free-standing staircase shelf — a run of open-fronted slots, each one step higher than the last, climbing to a single top slot at the tall end (canon choice: a staircase, not a pyramid, so the top slot overhangs open floor). The silhouette is a flight of steps with a trophy on every tread.
- **Slots:** exactly k slots for a bounded heap (k ≤ 5); 5 slots for an unbounded heap. Each slot is an open cubby 30 cm wide × 30 cm deep × 26 cm tall, three-sided (back and two cheeks), open front and open top at the tread edge; step rise 22 cm, tread 30 cm. Slots are identical in size — the trophies, not the slots, carry the size ramp.
- **Height:** the lowest slot floor at 60 cm above the floor; the top slot floor at 60 + 22·(k−1) cm (k = 3 → 104 cm; 5 → 148 cm). The tall end stands on a single square post 8 × 8 cm, leaving clear floor under the overhanging top slot for the bin.
- **Material and colour:** solid honey oak, satin finish, rounded edges — Honey Oak **#C4884A**, end grain slightly darker **#A06A34**. No paint, no trim, no glass, no plaques, no lights.
- **Trophies:** plain two-handled gold cups on short round dark-walnut bases — cup Trophy Gold **#D9A83C**, base Walnut **#4B3422**; no plaques, no engraving, no ribbons, no figurines. Heights in a strict monotonic ramp along the steps: 12 / 17 / 22 / 27 / 32 cm (use the first k). The ramp may run either way — largest at the top slot (max-heap) or smallest at the top slot (min-heap) — but it is always monotonic and the top slot always holds the watched extreme.
- **Bin (bounded only):** a plain galvanised steel bin, 40 cm tall × 35 cm diameter, dull Galvanised Grey **#9A9FA3**, standing on the floor directly beneath the top slot's outer lip; earlier losers may lie inside it. Never under any other slot.
- **Output row (unbounded only):** a plain low oak table at the shelf's light-side end, 120 × 45 cm top at 75 cm, same oak, holding popped trophies in arrival order, visibly ungraded (this is `output-bench`); no bin in the room.
- **How it sits:** wall-standing or free-standing on the floor, its staircase running toward the room's light; a human can step up to it and reach every slot. No wheels, no wall brackets.
- **Deliberately absent in the ordinary shelf:** no text, no numerals on slots or trophies, no dials, no doors, no second shelf (unless `two-mirrored-shelves-median`), no gap in the run — a heap slot refills. The `heap-sort` teaching variant alone uses numbered blocks to preserve its published example.

## States & variants
- **bounded-k3 / k4 / k5:** exactly k slots, all full, bin below the top slot's lip; render k = 3 as the hero state.
- **unbounded:** 5 slots, output row beside, no bin.
- **max-top:** largest trophy in the top slot, ramp shrinking down the steps. **min-top:** smallest trophy in the top slot, ramp growing down the steps.
- **re-ranking instant (`shelf-rank`):** a newcomer trophy held just above its graded slot, the loser tipped over the top slot's lip toward the bin (or the top trophy lifted off toward the output row, the next-best half-slid up one step). Furniture state only — the hands belong to a human in the room.
- **two-mirrored-shelves-median (`two-mirrored-shelves-median`):** two staircase shelves back to back, tall ends butted at the centre so the two top slots sit side by side at the same height; the left shelf's trophies grow toward its top slot, the right shelf's shrink toward its top slot; equal counts or one more on one side.
- **lashed-pair (`lashed-pair`):** one slot holds a trophy lashed to one visibly different small object (a tag, a pebble pouch) with one short slack knotted cord shorter than a hand; the trophy sets the order.
- **In-place heap sort (`heap-sort` only):** a table-height, connected parent-child rack replaces the ordinary cup ramp so the array's binary heap is truthful. After the first extraction from six values, five numbered wooden blocks occupy a 1–2–2 heap rack and the sixth, fixed tail block remains attached on the same oak base behind one movable divider. Parent values must be at least their children; siblings and cousins need not be sorted. There is no overflow bin or separate output bench. A rear straight input rail may show the earlier state as a time record, not duplicate active storage. Other heap rooms retain the canonical trophy cups and staircase shelf.

## Never
- Never a horizontal row with a gap where a trophy was taken — that is `greedy-grab`; the heap is a vertical, stepped size order with a bin or output row and no gap.
- Never a plain tower with no size order and nothing lifting a plate — that is `plate-tower` (stack). Under a `magnifying-glass` the stack's top plate floats by itself; a human lifting from a shelf is the heap.
- Never people on the shelf — a height-ordered row of figures is `height-lineup` / `taller-arrival`.
- Never slots of different sizes, never a crowned or lit top slot, never engraved plaques, ribbons, medals or name cards; ordinary trophy shelves have no numerals, while the `heap-sort` teaching variant uses numbered blocks for its exact array state. Never a second kind of object in a slot except the `lashed-pair` cord-mate.
- Never a bin under a flat troughed belt (`stream-k-trough` has no bin) or under anything but the top slot's lip.
- Never a basket (a basket is a returned value, `minion-basket`). Never a pegboard, hooks or chains near it.
- No owner: Gigabyte's old heap mode is retired; no character is the heap.

## Where it lives
- Setting for every heap / priority-queue room (`setting: trophy-shelf`); the `shelf-rank` beacon performs on it (any human). The conveyor `conveyor-slot` nests in its wall when the input is a stream.
- Implementation props that attach: `output-bench` (its output row), `lashed-pair` (tuple entries), `two-mirrored-shelves-median`.
- Props that never touch it: `stream-k-trough`'s chute, `bare-hook`, `plate-and-lid`.
- Channels in every room: `difficulty-rug`, `climb-picture`, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SUBJECT] Asset reference sheet of the trophy shelf: a free-standing honey-oak staircase shelf of three identical open cubby slots, each one step higher than the last, a plain two-handled gold trophy on a dark walnut base in every slot, trophy heights in a strict ramp from small to large with the largest in the top slot, a plain galvanised steel bin on the floor directly under the top slot's overhanging lip. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view, side profile view, a 200-px thumbnail crop; a state strip — min-top ramp, five-slot unbounded shelf with a low output table beside it and no bin, two shelves back to back with top slots side by side.
[DETAIL] Oak #C4884A satin, rounded edges; slots 30×30×26 cm, rise 22 cm, tread 30 cm, lowest slot floor 60 cm up; tall end on one 8×8 cm post; trophies gold #D9A83C cups 12/17/22 cm on walnut #4B3422 bases (the first three of the 12/17/22/27/32 ramp); bin #9A9FA3 40 cm tall.
[NEGATIVE] No text, no numerals, no plaques, no ribbons, no characters, no hands, no room, no gap in the run, no crowned or glowing slot, no glow or beams, no second object type, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty heap room, no characters. A warm-neutral plaster room; against the side wall, the three-slot honey-oak staircase trophy shelf, three gold trophies in a size ramp climbing to the largest in the top slot, the galvanised bin on the floor under the top slot's lip with one small trophy already lying in it. The shelf's steps climb toward the far, lighter end of the room. On the floor a plain green rug with one border stripe, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across at 45°, deep focus, calm, at most six salient elements.
[NEGATIVE] No people, no text, no second shelf, no hooks, no chains, no extra furniture, no glowing objects.

## For the room author
- Spec: `setting: trophy-shelf` with `k:` stated (bounded) or `unbounded: true`; anchor `[BEACON:shelf-rank performed by <human>]`; `props: [lashed-pair]`, `props: [output-bench]`, `props: [two-mirrored-shelves-median]` as needed.
- `shelf-rank` paste block (verbatim): "a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next".
- In the `[SETTING]` line name the direction of the ramp (largest or smallest in the top slot) and the slot count.
