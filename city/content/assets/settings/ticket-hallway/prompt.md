# Ticket hallway — `ticket-hallway`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A hallway with a rope-line of posts running from the door to a serving counter at the far end, where whoever got in line first is served first.

## What it means in a room
- **Stable meaning:** "Queue — Ticket hallway: rope-line from door to counter, first in line served first; 2–3 distinct canonical humans in line carry the values, each retaining exact face, hair, costume and palette while wearing the waiting posture. A deque is the same rope-line with a serving counter at BOTH ends and the rope open at both ends."
- **What the student infers:** FIFO — `q.append(x)` at the open tail, `q.popleft()` at the counter; "`collections.deque`: `popleft` / `appendleft`, `pop` / `append`, all O(1)" when both ends serve (`queue-two-counters-deque`); "`while q: for _ in range(len(q)): …` — a chunk consumed per outer iteration" (`armful-batch`); the front of the rope-line being served is the structure-star detail under the `magnifying-glass`.
- **Reads at thumbnail by:** a straight corridor receding from the door to a counter, a single line of short posts joined by a sagging rope down its length, one side of the line open at the near (tail) end — the rope's repeating swags are the silhouette; a second counter at the near end makes the deque.

## Canonical look — the spec every render must match
- **Hallway:** a straight corridor 2.4 m wide, 6 m long (reference), cream plaster walls #EDE3D1, warm-oak floorboards #B07F4A laid lengthwise, plain pine skirting; the entry doorway at the near end, the counter across the far end where the light is.
- **Rope-line:** a single lane down the centre of the hallway: plain posts (stanchions) of dull brass #A8894F, 95 cm tall, round 30 cm weighted bases, a ball finial on top; posts 1.2 m apart, 5 posts per side (10 in all) on the reference sheet; natural twisted hemp rope #C9B48A, 3 cm thick, hung post to post in even swags sagging 15 cm at the middle; the rope runs on BOTH sides of the lane so the lane is a corridor of rope, closed down its length.
- **Tail (near end):** open — no rope across the lane at the door end; the last post stands free so people can join behind.
- **Head (far end):** the serving counter: a plain pine counter 1.2 m wide, 1 m high, 50 cm deep, set across the lane, a low open serving window in a plain partition above it (no glass, no grille, no sign, no bell); the rope lane ends 40 cm short of the counter front.
- **Canonical people-as-data:** when the queue has contents, show 2–3 distinct canonical humans chosen from Tya, Dex, Ness and H, each matching the supplied character sheet exactly, standing one behind another in the lane facing the counter, hands at their sides, weight even (waiting in order); the front person at the counter is served first. The reference sheet shows the rope-line empty and one strip panel with Tya, Dex and Ness.
- **Deque variant:** the same lane with a second identical counter across the near end and the rope open at both ends; figures face whichever counter serves them; only when the deque itself is the held structure.
- **Deliberately absent:** no ticket dispenser, no numbers on a board, no signage, no glass, no bell, no chairs, no second lane, no coloured velvet rope, no size order among people, no anonymous stand-in, grey mannequin or duplicate identity inside the line.

## States & variants
- **Empty rope-line** — default reference state; the lane and counter alone.
- **Queue with contents** — 2–3 distinct canonical humans in the lane, front one at the counter, tail open behind (`height-lineup` posture rules, waiting face).
- **Deque** — counters at both ends, rope open at both ends (`queue-two-counters-deque`).
- **Batch** — an armful of parcels or items lifted off the counter at once, the next armful massed behind with a gap (`armful-batch`).
- **Under the magnifying glass** — the lens an inch from the front of the rope-line being served (structure-star).
- **Miniature inside the design machine** — a miniature rope-line inside the `workshop-bench` machine's open panel.

## Never
- Never a sliding-window maximum or any monotonic deque here — that stays the `height-lineup` with `taller-arrival` (the stack row); here the canonical lineup is never height-ordered and never steps aside.
- Never the rope used as Kruskal's floor ropes (`shortest-rope`) or the roped-off flight (`split-staircase`) — rope carries three meanings kept apart by setting; here it is only the lane.
- Never a size-graded rack of objects for a deque (rejected); never a second lane.
- Never a generic or anonymous person, grey mannequin, repeated clone or noncanonical costume inside the line; canonical humans may wait as values, but their identity never carries algorithm meaning.
- Never a BFS level as an armful — a BFS level is always Gigabyte's ring.
- Never a bin, shelf, plate tower, hook, chain or tile rail in the lane; never a conveyor belt through the wall (`conveyor-slot` is the stream).
- Never a ticket number display, bell, glass pane or readable sign at the counter.
- Never a red velvet rope (strong red is budgeted for the `difficulty-rug`).

## Where it lives
- Setting for every **Queue** room (plain queue, circular deque, hit counter, level-by-level hand-offs when the queue itself is the held structure).
- Beacons that ride in it: `magnifying-glass` (front of the line), `height-lineup` as the waiting canonical people-as-data (posture only), `big-head` or `greedy-grab` at the counter, `shuffled-deck`; Gigabyte's rings may pass along the lane when BFS is the solution.
- Props that attach: `queue-two-counters-deque`, `armful-batch`, `lashed-pair` (paired items carried as one), `checker-chip-state` (a chip in a rope-line hand), `cross-empty-slot` (the empty lane).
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

[SUBJECT] Asset reference sheet, not a room: a straight rope-line lane — ten dull-brass stanchions with round weighted bases and ball finials, five per side, natural hemp rope hung in even sagging swags between them, the near end open, the far end stopping short of a plain pine serving counter with a low open serving window in a plain partition — on a plain neutral studio ground. Four views: three-quarter hero from the open tail, straight-on front from the tail toward the counter, side profile showing the swags, and a 200-px thumbnail crop. Below, a state strip: the lane empty; the lane holding exactly three distinct canonical humans facing the counter — Tya, Dex and Ness, each matching the supplied character sheet exactly; the deque form with a second counter at the near end and rope open at both ends.

[DETAIL] Stanchions 95 cm, brass #A8894F, 1.2 m apart; rope 3 cm hemp #C9B48A sagging 15 cm; counter 1.2 m wide, 1 m high, pine; Tya, Dex and Ness keep exact canonical face, hair, costume, accessories and palette, hands at sides, no height order; house key light from high left front.

[NEGATIVE] No text beyond canonical costume details, numbers, signs or tickets; no generic person, anonymous avatar, grey mannequin or duplicate identity; no room, rug or picture; no glass, grille or bell; no red velvet rope; no belt, bins, shelf or plates; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm ticket hallway seen from its doorway, a straight rope-line lane of dull-brass stanchions and sagging hemp rope running down the centre from the near end, open at the tail, to a plain pine serving counter with a low open window across the far end of the hallway; cream plaster walls, warm-oak floorboards laid lengthwise; a soft green rug with one border stripe partly under the first stanchion bases, one full edge clear; one small plain-framed landscape of a flat garden path with a single step on the side wall; the house key light from beside and above the doorway raking across the floor at 45°, each rope swag casting a short shadow; nothing else in the hallway.

[NEGATIVE] No people, no data figures, no tickets or numbers, no second counter, no glass, no glow.

## For the room author
- Reference as `setting: ticket-hallway`; `[SETTING]` sentence: "ticket hallway: a brass-and-hemp rope-line lane from the door to a plain serving counter at the far end, tail open". Canonical people-as-data in the lane are `[DATA]`: "2–3 distinct canonical humans chosen from Tya, Dex, Ness and H, exact face, hair, costume and palette, one straight row facing the counter, posture state only (waiting); no anonymous stand-ins". Attach props by id, e.g. `props: [queue-two-counters-deque]`, `props: [armful-batch]`. No §3.6 paste block exists for a setting.
