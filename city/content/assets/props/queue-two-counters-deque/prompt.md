# Two-counter rope-line (deque) — `queue-two-counters-deque`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The ticket hallway's rope-line with a serving counter at both ends and the rope open at both ends, so people can be served or join from either side.

## What it means in a room
- **Stable meaning:** a deque — serve or add at either end. The same rope-line with a serving counter at BOTH ends and the rope open at both ends, canonical cast members facing whichever counter serves them; a plain queue keeps one counter and one open tail rope. Only when the deque itself is the held structure (circular deque, hit counter); a monotonic deque / sliding-window maximum stays the height lineup + `taller-arrival`.
- **What the student infers:** `collections.deque`: `popleft` / `appendleft`, `pop` / `append`, all O(1)
- **Reads at thumbnail by:** one straight rope-line bracketed by two identical counter silhouettes, one at each end, the rope stopping short of both; a plain queue shows one counter and one loose rope end.

## Canonical look — the spec every render must match
- Two identical serving counters: the `ticket-hallway`'s own plain pine counters, 100 cm high, 120 cm wide, 50 cm deep, flat top, a low open serving window in a plain partition above each, no till, no bell, no sign, no glass. One at each end of the rope-line, both facing the line.
- The rope-line: the setting's own — dull-brass stanchions (#A8894F), 95 cm tall, round 30 cm weighted bases with a ball finial, 1.2 m apart, five per side; between them natural twisted hemp rope (#C9B48A), 3 cm thick, hung in even swags sagging 15 cm; the rope runs on BOTH sides of the lane, so the lane is a corridor of rope, closed down its length and open only at its two ends.
- Open at both ends: the rope stops 60 cm short of each counter at the last post of each side — no rope spans either counter mouth; neither end is tied off, hooked across, or chained.
- Length: the line is 4–6 m long, receding from the door toward the light; the two counters are equal in size, colour and light — neither is "the front".
- People, when present in a room: 2–4 distinct canonical cast members, faces, hair, costumes, and palettes intact, standing square in the lane; each faces the counter that serves them. The sheet uses Tya, H, Dex, and Ness in a deliberately non-height-sorted order so the rope architecture reads as FIFO waiting rather than `height-lineup`. Generic figures and mannequins are forbidden.
- Deliberately absent: no numbers, no ticket dispenser, no screens, no arrows on the floor, no size order among people, no rack, no second rope.

## States & variants
- `deque` — two counters, rope open at both ends (this asset).
- `plain-queue` — one counter, one open tail rope (the setting's default; shown on the sheet strip for contrast).
- `serve-front` / `serve-back` — room-only: the cast members' facing flips toward whichever counter is serving.

## Never
- Never for a monotonic deque or sliding-window maximum — that is the height lineup with `taller-arrival` (`height-lineup`), people graded by height, not a rope-line.
- Never a rack of size-graded objects for a deque (rejected on review).
- Never a third counter, never a rope across a counter mouth, never a rope tied off at an end.
- Never confused with `lazy-susan-ring-buffer` (the pantry's turntable = circular buffer) or `two-plate-towers-queue` (queue from two stacks, plate towers).
- Rope here is the queue's rope-line only — never Kruskal's floor ropes (`shortest-rope`), never the roped-off flight (`split-staircase`).
- Never a generic person or mannequin inside the line; only declared canonical cast members may wait there. Never a window frame (`sliding-window`) over it.

## Where it lives
- Setting: `ticket-hallway` — this is its deque variant; it replaces the single-counter line, never stands beside it.
- Rides under whatever anchors the room; in a structure-star room under `magnifying-glass` with the lens at the served end.
- Attaches with: `checker-chip-state` (a grid cell carried by a canonical cast member in line), `cross-empty-slot` (an empty lane between two counters = the deque empty).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a short rope-line bracketed by two identical serving counters on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile along the line, and a 200-px thumbnail crop. A state strip below shows the plain-queue form beside it — one counter, the far rope end hanging loose from its last post — plus Tya, H, Dex, and Ness waiting one behind another inside the lane in a deliberately non-height-sorted order.
[DETAIL] Counters plain pine, 100 cm high × 120 cm wide × 50 cm deep, a low open serving window above each, nothing on them. Dull-brass #A8894F stanchions, 95 cm, round weighted bases with ball finials, 1.2 m apart, five per side, carrying 3 cm hemp rope #C9B48A in even swags sagging 15 cm along BOTH sides of the lane; the rope stops 60 cm short of each counter — both ends open. Both counters equal in size and light.
[NEGATIVE] No text, no generic characters, no mannequins, no duplicate cast member, no room, no tickets, no bell, no screen, no floor arrows, no glow, no third counter, no rope across either end, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A ticket hallway: a long plain room with warm-neutral plaster walls and a wooden floor, the rope-line running from the door toward the far wall.
[SUBJECT] The lane runs between two rows of brass stanchions, roped down both sides, to a plain pine serving counter at the far end — and an identical counter stands at the near end by the door; the hemp rope stops short of both, open at both ends. Canonical Tya, H, Dex, and Ness wait in a non-height-sorted order inside the lane, each facing the serving counter. The raking door-side key light runs down the rope swags.
[DETAIL] Plain pine counters; brass stanchions #A8894F; hemp rope #C9B48A 3 cm on both sides. Calm: two counters, rope-line, floor, walls — at most seven salient elements.
[NEGATIVE] No generic people, no mannequins, no duplicate cast member, no tickets, no numbers, no arrows, no glow, no second rope, no rack.
```

## For the room author
- Reference: `setting: ticket-hallway` with `props: [queue-two-counters-deque: the rope-line with a counter at both ends, rope open both ends]`. In `[SETTING]`: "a ticket hallway whose rope-line has a serving counter at BOTH ends and the rope open at both ends". Use only when the deque itself is the held structure; state in the spec which end is being served.
- Density: free (setting variant).
- No §3.6 paste block (props carry none).
