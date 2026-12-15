# Conveyor — the parcel slot — `conveyor-slot`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A rubber-flapped opening in the wall with a short conveyor belt poking into the room, and plain cardboard parcels arriving through it one after another, forever.

## What it means in a room
- **Stable meaning:** Stream — "parcels arriving endlessly through a wall slot (usually nested — the kept structure is the setting). Say _parcel slot_ in copy, never _window_ — that word is the `sliding-window` frame's."
- **What the student infers:** `for x in stream:` / `next()` — items arrive one at a time and cannot be re-read; what the solution keeps lives in the room's real setting. `q.append(x); if len(q) > k: q.popleft()` is the k-trough; `peek()` is the propped flap; `hasNext()` false is an empty opening under the propped flap.
- **Reads at thumbnail by:** a dark rectangular wall opening with a hanging flap, a short flat belt jutting from it at waist height, a line of identical cube parcels on the belt with more crowding behind the flap. Opening + belt + cubes is the silhouette.

## Canonical look — the spec every render must match
- **Wall slot:** a rectangular opening cut straight through the wall, 50 cm wide × 40 cm tall, sill 80 cm above the floor; plain steel lining 3 cm, Dull Steel **#7A7F85**; no door, no shutter, no sign.
- **Flap:** one hanging strip of black rubber filling the opening, 50 × 40 cm, 8 mm thick, hinged along the top edge — Flap Black **#262626**, matte; it hangs straight when parcels are not passing, lifts when one pushes through, and can be propped open from the room side (`peek-flap`).
- **Belt:** a flat conveyor section running from the slot 120 cm into the room at sill height (80 cm), 45 cm wide; belt Rubber Black **#2B2B2B** on a rolled-steel frame **#7A7F85** with two end rollers and plain box legs; the drive is housed — no exposed gears, no chain, no motor visible. The belt runs toward the room, toward the anchor's reach, and ends in a rounded nose; nothing beyond the nose — parcels are taken off by hand.
- **Parcels:** plain kraft cardboard cubes, 25 cm, Kraft **#C59A66**, edges softly rounded, closed, no tape cross, no labels, no stamps, no writing; every parcel identical unless the spec stages a value inside (then the lid is open and the value object visible).
- **Supply:** at least one parcel visible beyond the flap in the opening (the future), one at the belt's nose (the present); the stream is visibly endless — the opening is never shown empty except for `hasNext()` false.
- **Scale:** a human stands at the belt's nose and lifts a parcel with both hands; the belt is below chest height.
- **Deliberately absent:** no bin, no size order, no upright frame on the belt, no chute except in `stream-k-trough`, no numbers, no arrows painted on the belt.

## States & variants
- **arriving (hero):** one parcel on the nose, one pushing the flap up, one behind it in the opening.
- **k-trough (`stream-k-trough`):** the belt runs through a flat troughed section with exactly k parcel-sized depressions (k ≤ 4); the newest parcel just dropped into the near depression, the oldest tipping off the far end down a short floor chute; flat, no upright frame, no bin.
- **peek (`peek-flap`):** the flap propped up (by the anchor's fingertips in a room) so the next parcel is fully visible in the opening but still beyond the threshold; the parcel just taken lies at the nose.
- **hasNext false:** the flap propped, the opening empty behind it, bare steel lining lit like its surround.
- **armful (`armful-batch`):** parcels massed in groups of three to four on the belt with a visible gap between groups.
- **nested:** a smaller wall slot and belt section set into the wall of another setting (trophy shelf, key cabinet, pantry, workshop bench), the belt nosing toward the anchor's reach.
- **output (`output-bench`):** a plain second surface at the light end holding finished items in arrival order.

## Never
- Never called a window and never given an upright frame — a glassless wooden frame on a rail is `sliding-window`; the k-trough is a flat troughed belt with no frame.
- Never a bin below the belt — a bin under a shelf's lip is `trophy-shelf`'s; the trough's oldest parcel leaves down a floor chute.
- Never parcels in size order (`trophy-shelf`), never a rope-line beside it (`ticket-hallway`), never a turntable (`lazy-susan-ring-buffer` is the pantry's).
- Never exposed gears, chains or drive weights on the conveyor — gears are `gear-machine`, chains are `chain-workshop`.
- Never labels, barcodes, tape crosses, arrows or numerals on parcels, belt or wall.
- Never the setting when something is kept — if the solution keeps a structure, that structure is the setting and the slot nests in its wall.

## Where it lives
- Setting only for pure stream rooms (iterators, peek, endless processing); otherwise nested furniture in `trophy-shelf` (k-th largest in a stream), `key-cabinet`, `pantry-run`, `workshop-bench`, `ticket-hallway`.
- Any human anchors it; no beacon owns it. The `shelf-rank` performer lifts newcomers fresh off its nose.
- Implementation props that attach: `stream-k-trough`, `peek-flap`, `armful-batch`, `output-bench`, `lashed-pair` (two unlike objects lashed on the belt).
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
[SUBJECT] Asset reference sheet of the parcel slot: a section of plain plaster wall with a 50 by 40 cm steel-lined rectangular opening at waist height, a hanging black rubber flap across it, a short flat black conveyor belt on a grey steel frame jutting 120 cm into the room from the sill; three identical plain kraft cardboard cube parcels — one at the belt's rounded nose, one lifting the flap as it comes through, one visible behind it in the opening. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view facing the slot, side profile view showing belt height and flap hang, a 200-px thumbnail crop; a state strip — flat troughed belt section with three parcel depressions and the oldest parcel tipping down a short floor chute; flap propped open with the next parcel visible beyond the threshold; flap propped over an empty opening; parcels massed in two groups with a gap.
[DETAIL] Lining #7A7F85, flap #262626 matte 8 mm, belt #2B2B2B, frame #7A7F85, parcels #C59A66 25-cm cubes, belt 45 cm wide at 80 cm height, no exposed drive.
[NEGATIVE] No text, labels, tape or arrows, no characters, no hands, no room, no upright frame, no bin, no size order, no gears or chains, no glow, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty stream room, no characters. A warm-neutral sorting-room wall with the steel-lined parcel slot at waist height, its black rubber flap lifted by one kraft parcel pushing through, another parcel visible in the opening behind it, the short flat belt carrying one more parcel toward its nose in the room; the belt nosing toward the far, lighter end of the room. Bare floor, a plain green rug with one border stripe beneath the belt's nose, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across at 45°, deep focus, calm, at most five salient elements.
[NEGATIVE] No people, no text, no bin, no frame on the belt, no shelves, no gears or chains, no extra furniture, no glow.

## For the room author
- Spec: `setting: conveyor-slot` for pure stream rooms; otherwise `nested: conveyor-slot` inside the kept structure's setting. `props: [stream-k-trough]` with `k:`; `props: [peek-flap]`; `props: [armful-batch]`; `props: [output-bench]`.
- Copy rule: write "parcel slot", never "window".
- In the `[SETTING]` line name where the belt noses (toward the anchor's reach) and how many parcels are in view.
