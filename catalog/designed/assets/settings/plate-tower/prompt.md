# Plain tower of stacked plates — `plate-tower`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A wobbly pile of plain plates on a table where only the top plate can be taken — and that top plate floats a hand's width above the pile on its own, ready to go.

## What it means in a room
- **Stable meaning:** "Stack — a plain tower of stacked plates or trays: only the top one is liftable — the pile teeters, the top plate sits proud and ready, lifted a hand's width by nothing (no ordering among plates, no bin, no output row). An empty stack is the bare trivet or table-top the tower stood on."
- **What the student infers:** push = a plate set on top, pop = the top plate taken, `stack[-1]` = the proud plate; "`if stack and match(stack[-1], c): stack.pop() else: stack.append(c)`; answer = stack empty at the end" (`plate-and-lid`); the stack's top-only plate is the structure-star detail under the `magnifying-glass`.
- **Reads at thumbnail by:** one narrow vertical column of equal discs on a small table, leaning slightly, with a visible gap between the top disc and the pile — the floating top plate is the silhouette; no size gradient, no shelf, no bin.

## Canonical look — the spec every render must match
- **Plates:** plain round stoneware dinner plates, 26 cm diameter, 2 cm rim, cream #EFE8DA with a matte glaze; every plate identical in size, colour and shape — no size order, no pattern, no chips; 6 plates on the reference sheet (canon choice), rooms use 3–7. The one exception is `plate-and-lid`: when that prop fires the tower carries three diameters (20 / 26 / 32 cm) in **no size order**, because the lid-fit is the read — mixed diameters never appear without it.
- **The pile:** stacked directly on one another with a slight lean (teetering 3–5° off vertical), rims not perfectly aligned, so it reads as precarious; no bin, no rack, no crate around it.
- **The lift (stack-as-setting only):** the top plate hovers exactly one hand's width (10 cm) above the plate beneath, level, held by nothing — no wire, no hand, no glow, no stand; the gap is clean air with the table visible through it from the side.
- **Base:** a round cork trivet, 30 cm diameter, 2 cm thick, #B8946A, on a plain square pine side table 60 × 60 cm, top 75 cm high (canon choice); the bare trivet or bare table-top is the empty stack.
- **Placement:** the table stands one pace inside the room near the door-side wall within the anchor's reach, the lifted plate at roughly chest height for an adult-frame chibi; room in warm neutrals — cream plaster #EDE3D1, warm-oak floor #B07F4A.
- **Lids (`plate-and-lid`, optional):** plain stoneware lids the same cream, each sized to seat on exactly one of the three permitted plate diameters, rim to rim; a seated lid sits on the top plate only; a finished tray — a plain flat pine tray 50 × 35 cm beside the table — receives plate-and-lid pairs; the tray is never a basket.
- **Deliberately absent:** no size gradient, no output row, no bin beneath, no shelf, no second tower (unless a nested design variant), no hand, no numerals on plates (dots only in the miniature two-tower variant), no ordering marks.

## States & variants
- **Top plate lifted** — the stack-as-setting (default); the one impossibility of the room.
- **Top plate seated** — the tower nested as furniture in another room (Badger's explicit stack `next-cells-plate-tower`, the two-tower queue `two-plate-towers-queue`): no lift, one impossibility per room.
- **Empty stack** — the bare cork trivet or bare table-top where the tower stood (`cross-empty-slot`).
- **Plate and lid** — a lid seated on the top plate, pairs moving to the finished tray, a misfit lid held back against a chest (`plate-and-lid`).
- **Under the magnifying glass** — the lens an inch from the lifted top plate (structure-star).
- **Miniature inside the design machine** — two towers side by side, plates rimmed with 1–4 countable dots, one plate mid-air between the in-tower and the out-tower (`two-plate-towers-queue`).
- **Chip-carrying plates** — each plate carrying one palm-sized checker chip at the mouth of Badger's tunnel, ≤4 plates, top plate seated (`next-cells-plate-tower`).

## Never
- Never a human lifting a plate — a human's hand re-ranking a shelf is the heap's `shelf-rank`; the lift is by nothing.
- Never plates in size order — the `plate-and-lid` tower's three diameters are deliberately unordered; never a top slot, never a bin below, never an output row beside it — those make it the `trophy-shelf`.
- Never saucers graded inside the tower; never plates of different sizes except the unordered three of `plate-and-lid`.
- Never a monotonic stack: that is people on the floor — the `height-lineup` with `taller-arrival` — never plates.
- Never the lift when the tower is nested furniture in another room.
- Never a basket as the finished tray; never lids on anything but the top plate; never a lid that glows.
- Never confused with `pantry-run` (a row, not a pile), `nesting-drawers`, `conveyor-slot` trays, or the `booking-board`'s slats; never stacked tags (that pile is the `key-cabinet` counter).
- Never numerals or text on plates; never a crate, rack or wire stand around the pile.

## Where it lives
- Setting for every **Stack** room (matched pairs, evaluation stacks, undo piles); nested as furniture in the `partition-maze` (iterative DFS) and inside the `workshop-bench` machine.
- Beacons that ride in it: `magnifying-glass` (structure-star, lens on the lifted plate), `big-head` beside it, `greedy-grab` does not (no graded row here).
- Props that attach: `plate-and-lid`, `cross-empty-slot`, `next-cells-plate-tower`, `two-plate-towers-queue`, `checker-chip-state` (a chip on a plate).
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

[SUBJECT] Asset reference sheet, not a room: a teetering pile of six identical plain cream stoneware dinner plates on a round cork trivet on a small square pine side table, the topmost plate hovering level one hand's width above the pile held by nothing, clean air in the gap; on a plain neutral studio ground. Four views: three-quarter hero, straight-on front, side profile showing the lean and the floating gap, and a 200-px thumbnail crop. Below, a state strip: the same tower with the top plate seated; the bare trivet on the table; the tower with a cream lid seated on the top plate and a flat pine tray beside it holding one plate-and-lid pair; a small four-plate tower whose plates each carry one palm-sized checker-patterned chip.

[DETAIL] Plates 26 cm, cream #EFE8DA matte glaze, identical, no size order, no pattern; lean 3–5°; gap 10 cm; trivet 30 cm cork #B8946A; table 60 cm square, top 75 cm, pine; tray plain pine; house key light from high left front casting the floating plate's shadow onto the pile.

[NEGATIVE] No text or numerals; no characters or hands; no room, rug or picture; no wire, stand or glow under the lifted plate; no shelf, bin, output row or size gradient; no basket; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a quiet pantry corner, a small square pine side table one pace inside the room near the side wall, a round cork trivet on it carrying a leaning pile of six identical cream stoneware plates, the top plate floating level one hand's width above the pile held by nothing, clean air in the gap; cream plaster walls, warm-oak floorboards; a soft green rug with one border stripe partly under the table, one full edge clear; one small plain-framed landscape of a flat garden path with a single step on a side wall; the house key light from beside and above the doorway raking across at 45°, the floating plate's shadow falling on the pile; nothing else.

[NEGATIVE] No people, no hand, no shelf, no bin, no size order, no lids, no glow.

## For the room author
- Reference as `setting: plate-tower`; `[SETTING]` sentence: "a plain tower of identical cream plates on a trivet, the top plate lifted a hand's width by nothing". Attach props by id, e.g. `props: [plate-and-lid]`; nested forms are `props: [next-cells-plate-tower]` (maze) or `props: [two-plate-towers-queue]` (design machine), both with the top plate seated. A structure-star room anchors `[BEACON:magnifying-glass performed by …]` with the lens on the lifted plate. No §3.6 paste block exists for a setting.
