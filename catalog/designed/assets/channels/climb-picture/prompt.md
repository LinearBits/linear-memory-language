# The climb picture — complexity on the wall — `climb-picture`
> Family: channels · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A small, plain framed picture of steps going up a hillside, hung on a side wall like ordinary hallway art, where the shape of the climb tells you how much slower the solution gets as the input grows.

## What it means in a room
- **Stable meaning:** "A reviewed legacy room may hang one small framed picture — a plain landscape of stairs climbing a hillside. The shape of the drawn climb is the reference solution's worst-case time complexity. The room itself stays a normal interior; the climb lives only inside the frame." New rooms follow the environmental runtime rule in the current grammar.
- **What the student infers:** the reference solution's worst-case time — `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`, `O(2ⁿ)` or `O(n!)` — "the same figure the catalog states. Not average, not amortized. Space complexity is not encoded."
- **Reads at thumbnail by:** shape alone — a small rectangle on a wall holding bold dark step-strokes on a pale ground, the strokes' path (flat / short zigzag / one straight diagonal / diagonal with zigzag breaks / square spiral / fan across a slope / a spray at every turn) nameable in grayscale and from a raking side view. "Shape, not color, is the channel — so it survives grayscale and color-vision deficiency by construction."

## Canonical look — the spec every render must match
- **Frame:** one plain rectangular wooden frame, flat-profile moulding 4 cm wide, matte dark walnut **#4A3526**, outer size **60 × 45 cm** landscape (canon choice — at least one-eighth of the 1672-px plate width at the side-wall distance, ≈200 px, and never narrower than the rug's stripe band). No ornament, no gilt, no carved corners, no glass glare (canon: unglazed, matte paper).
- **Mat:** a plain matte cream mat **#EDE3D1**, 5 cm wide on all sides, square window.
- **The picture:** a flat, calm painted landscape — a pale hillside **#DCCFB5** rising against a pale sky **#EAE4D6**, a thin pale horizon, no sun, no clouds with detail, no trees, no buildings beyond a plain gate post where named. The climb is drawn as **bold dark flights** — charcoal **#2B2B2B** strokes, each tread a short thick horizontal bar, treads stacked into flights — the dominant dark shape, so the path reads at any size. The reviewed `O(n)` room-picture exception below permits tiny walkers.
- **Outdoor always (canon choice):** every one of the seven climbs is drawn as garden steps cut into the open hillside under sky — no walls, no handrails, no newel posts, no indoor landings; where the grammar says "landing" the picture shows a flat turn of the path on the slope. This keeps the picture legal in a Tree room without a second version.
- **Hanging:** flat against a **side wall** (never the far focal wall, never the entry wall, never beside or above a stairwell), picture centre at **150 cm** from the floor, level, hung on one hidden hook; no wire, no picture lamp, no shelf beneath, no second frame anywhere.
- **Light:** lit only by the room's single key light like the wall around it; matte, unlit, no reflection, no glow, no beam; it casts nothing into the room and must never read as a window — no sky light spilling from it, no depth behind the mat.
- **Seven climbs (one per variant, the frame identical in all):**
  - `O(1)` — **no climb**: a flat garden path across the picture, one single step up to a plain gate at the end.
  - `O(log n)` — **a short switchback**: three or four zigzag flights, each visibly shorter than the last (canon: 4, 3, 2, 1 treads), arriving at the top almost immediately with open sky above.
  - `O(n)` — **one straight run**: a single diagonal flight of evenly spaced treads climbing from the lower corner and out of the top edge of the picture.
  - `O(n log n)` — **a straight run broken by switchback landings**: the long diagonal of `O(n)` with a small zigzag of two or three short flights repeating at every flat turn (canon: three turns visible), still leaving the top of the frame.
  - `O(n²)` — **a run that doubles back over itself**: a square spiral of flights seen from above the slope, every side as long as the whole first flight, turning inward four times (canon).
  - `O(2ⁿ)` — **an outdoor hillside of forking paths-and-steps**: one flight splitting into two, each into two again (canon: three forks deep, eight top ends), fanning across an open slope under sky; the fork is in the landscape, never in a stairwell.
  - `O(n!)` — **a stair that fans into many at every landing**: a flight splitting into four or five at the first turn, each of those into four or five again — an unclimbable spray, no single path readable, the top of the picture crowded with strokes.
- **Scale:** the frame is hallway-art scale — a chibi adult's forearm and hand span its width; never a mural, never a poster.
- **Deliberately absent:** no text, numerals, symbols or plaque; no signature; no second picture; no figure on the steps except the reviewed `O(n)` walkers below; no rails, walls or landings with posts; no light source inside the picture; no dial, scale or empty frame (those are goal objects, not this).

### Reviewed `O(n)` room-picture exception
When an individual legacy room's visual brief requests minions on the `O(n)` wall
picture, paint two or three tiny yellow overall-wearing walkers at distinct heights
on the single ascending flight. Keep every walker wholly inside the frame and visibly
headed uphill. They illustrate the climb's progress and never stand in the room; they
do not activate the room-scale `minions` divide-and-conquer beacon. The straight stair
shape, not the walkers' count or color, remains the runtime cue. The standalone asset
reference sheet and all other complexity variants retain their figure-free design.

## States & variants
- `variants/o-1.png` — flat path, one step to the gate.
- `variants/o-log-n.png` — short shrinking switchback.
- `variants/o-n.png` — one straight even run out of the top.
- `variants/o-n-log-n.png` — straight run with a small zigzag at every turn.
- `variants/o-n2.png` — square spiral, every side a full first-flight length.
- `variants/o-2n.png` — forking hillside, flights fanning two-by-two across an open slope.
- `variants/o-n-factorial.png` — a spray fanning into many at every turn, no path readable.
- The frame, mat, hillside and palette are identical across all seven; only the drawn climb changes. One frame per room; it never changes within a room.

Learn's separate study illustrations live in `web/public/assets/complexity-stairs/` and are mapped by `web/src/lib/memory/bigONotationArt.ts`. They appear when a learner opens a Climb cue, including Two Sum's `O(n)` cue. They are separate from framed room paintings; only the reviewed room-picture exception above permits figures inside one.

## Never
- Never a second framed image in the room — "One frame, one meaning." A target frame from the data staging (a dial, a scale, an empty frame awaiting the answer) is a goal object and must read as one; the `booking-board`'s cast portraits are pinned cards, not frames.
- Never glowing, backlit, glazed with glare, or the room's key light; never reads as a window — no sky spilling light, no depth, no curtain, no sill (`sliding-window` and `two-windows` own window frames; this is never one).
- Never focal, never on the far wall behind the anchor, never looked at, pointed at or touched by any character; nothing in the room refers to it.
- Never smaller than one-eighth of the plate width; never wider than hallway art.
- Never rails, newel posts, walls or indoor landings inside the picture — the room's own stairs are `stairwell-landing` / `split-staircase`, and the picture must never be mistaken for a view into them; in a Tree room it hangs on the wall facing away from the stairwell, clear of its sightline.
- Never the striped bar (`barrier`), boards (`trap-door`) or a rope across any drawn flight — a drawn flight is never discarded, dark, roped or folded (the discarded flight belongs to `split-staircase`).
- Never gears, chains, tiles, keys or any setting furniture drawn into the landscape; never a figure climbing outside the reviewed `O(n)` room-picture exception; never a chalk arrow (`chalk-pair`) or chalk X (Badger).
- Never colour as the channel — the climb is charcoal on pale ground in every variant; never tinted green/amber/red (the `difficulty-rug` owns those).
- Never average or amortized complexity; never space complexity.

## Where it lives
- Every setting, every room, on a side wall: `pantry-run`, `compositor-bench`, `key-cabinet`, `plate-tower`, `ticket-hallway`, `chain-workshop`, `stairwell-landing` (wall facing away from the stairwell, open landscape only), `detective-corkboard` (never on the corkboard wall), `partition-maze`, `tiled-floor`, `trophy-shelf`, `nesting-drawers`, `hotel-booking-board` (never on the board wall), `conveyor-slot`, `gear-machine`, `lantern-corridors`, `breaker-panel`, `workshop-bench`, `bike-stand`.
- Rides under every anchor and beacon; belongs to no owner and no technique.
- Implementation props: none attach. Sibling fixed channel: `difficulty-rug`; optional channel: `trap-door`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: one small plain-framed landscape picture, 60 by 45 cm, flat dark-walnut frame, cream mat, showing a pale hillside under a pale sky with one straight diagonal flight of bold dark garden steps, evenly spaced, climbing from the lower corner and out of the top of the picture — no rails, no walls, no figures. Shown propped upright on a plain neutral studio ground: three-quarter hero, straight-on front, side profile showing a thin flat unglazed frame, and a 200-px thumbnail crop. Below, a strip of the seven variants in identical frames: a flat path with one step to a gate; a short shrinking zigzag; the straight run; the straight run with a small zigzag at every turn; a square spiral; steps forking two-by-two across an open slope; steps fanning into many at every turn, an unreadable spray.

[DETAIL] Frame walnut #4A3526, 4 cm flat moulding; mat cream #EDE3D1, 5 cm; hillside #DCCFB5, sky #EAE4D6; steps charcoal #2B2B2B as short thick bars; matte, no glass, no glow; house key light from high front-left.

[NEGATIVE] No text, numerals, signatures or plaques; no characters or figures on the steps; no room or wall; no rails, newel posts, indoor landings or stairwell; no window, glare, backlight or beams; no second picture; no colour tint; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm pantry — one straight run of identical unnumbered honey-pine lidded bins running from the door end toward the far wall, warm-oak floorboards, cream plaster walls. On the right side wall, at eye height and level, one small plain dark-walnut-framed, cream-matted landscape picture of a single straight diagonal flight of bold dark garden steps on a pale hillside climbing out of the top of the picture; matte, unlit, hung flat like hallway art, at least an eighth of the plate wide, nothing near it or pointing at it. A soft green rug with one cream border stripe lies partly under the bin run, one edge clear. The house key light rakes from beside and above the doorway at 45°, the picture lit only as the wall is; nothing else in the room.

[NEGATIVE] No people, no second frame, no window, no glare or glow from the picture, no rails or landings in the drawing, no text.

## For the room author
- In a reviewed legacy room, reference the verified worst-case bound in the spec as `climb: O(1) | O(log n) | O(n) | O(n log n) | O(n²) | O(2ⁿ) | O(n!)`. The `[CLIMB]` block renders one modest, plain-framed, unlit side-wall picture of that bound's climb; it follows `[RUG]` and precedes `[TRAP]`. For a requested `O(n)` walker variant, say "two or three tiny painted minions ascending inside the frame." Nothing in the room refers to the picture, and it must not read as a window. In a Tree room add "open landscape, no rails, no landings". New rooms use the current grammar's `[DANGER]` channel. No §3.6 paste block exists for a channel.
