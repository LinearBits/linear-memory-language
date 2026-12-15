# Non-room asset batch 3 of 5

You are running a batch of 20 independent image-generation jobs.

Generate exactly 20 separate images, one image per numbered job, in the listed order. Never merge jobs into a collage, contact sheet, grid, room, or multi-asset scene. Each job already describes a single reference sheet and may contain multiple views of that one asset; keep those views together in that job's one image.

Output requirements for every job:
- 16:9 landscape, 2K, PNG.
- Preserve the supplied house style, subject, materials, proportions, states, and negative rules.
- Plain neutral studio ground only; these are asset reference sheets, not rooms.
- No title, filename, caption, view label, state label, legend, dimensions, measurement lines, UI, prompt text, border, or watermark.
- Do not invent text. Only intrinsic glyphs explicitly required by the job are allowed.
- Return each result as a separately downloadable image and use its requested DOWNLOAD NAME when supported.
- After each render, continue automatically to the next numbered job until the batch is complete.

If the interface stops early, resume from the first unfinished IMAGE number without repeating completed images.

---

## IMAGE 01/20 — beacons/two-windows

DOWNLOAD NAME: `beacons__two-windows.png`
DESTINATION: `assets/beacons/two-windows/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of two identical glassless one-tile wooden frames standing on two short parallel tile rails on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — offset (the frames at different positions along their rails); aligned (both at the same column); one rail exhausted (one frame standing on bare rail past its last tile). No hands anywhere.
[DETAIL] Each frame as tall as one tile, 15 cm, exactly one tile wide inside, 12 cm; stock 2 cm square, honey pine #D9A85C, matte, square corners, no glass, no hinges. Two flat pale rails 30 cm apart, each with its own row of numeral tiles 12 by 15 cm, cream faces, one numeral each, 1 cm apart. Each frame straddles exactly one tile; untouched tiles on both sides.
[NEGATIVE] No text beyond single numerals on tiles, no characters, no hands, no room, no wall, no glass, no wide frame, no third frame, no strings, no arrows, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 02/20 — props/adjacent-hands

DOWNLOAD NAME: `props__adjacent-hands.png`
DESTINATION: `assets/props/adjacent-hands/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the adjacent-hands staging on a plain neutral studio ground with a plain backing wall. The house stand-in performer — a generic chibi human, plain cream tee #f2efe6, blue trousers #3b5a8a, short brown hair #5a3a22, warm mid skin #d9a27e, full expressive face, no costume text; not a cast member, not a data-person, arms canon length, stands in for whichever human the room casts: (1) three-quarter hero — a run of seven identical honey-pine cube bins built into the wall at waist height, the first three lids open against the wall and full, lids five to seven hanging shut; the stand-in squared to the seam between bins three and four, both of those lids open, one hand flat on each bin's front rim, elbows bent, head tilted down between the hands; two pale-maple blocks of different heights visible in the pair; (2) front view; (3) profile view showing bent elbows and hands close together; (4) a 200-px thumbnail crop; (5) a strip of the three forms — the bin pair, two fingertips on two neighbouring single-letter tiles in a rail, the stand-in beside two neighbouring plain grey figures of different heights.
[DETAIL] Bins honey pine #C9A66B, 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the top edge of the mouth with one round knob, no metal fittings; blocks #E3CFA6; stand-in in a cream tee and blue trousers, brown hair, full expressive face, calm working attention — brows level, lips closed, eyes down between the hands; arms canon length, hands at most one bin-width apart.
[NEGATIVE] No text, no named cast member, no room, no stretched arms, no window frame, no gap or closed fist, no graded row, no glow as meaning, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 03/20 — props/armful-batch

DOWNLOAD NAME: `props__armful-batch.png`
DESTINATION: `assets/props/armful-batch/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the armful-batch staging on a plain neutral studio ground. The house stand-in performer — a generic chibi human, plain cream tee #f2efe6, blue trousers #3b5a8a, short brown hair #5a3a22, warm mid skin #d9a27e, full expressive face, no costume text; not a cast member, not a data-person, stands in for whichever human the room casts: (1) three-quarter hero — the stand-in at the end of a short plain counter, hugging four kraft parcels against the chest with both arms, elbows out, chin lifted clear of the bundle, brows level, lips closed, the bundle lifted a hand's width clear of the counter; behind its hands a second tight cluster of three parcels touching each other, and between the lifted group and the waiting group a bare stretch of counter at least one parcel wide; (2) front view; (3) profile view showing the bundle's depth against the chest and the gap on the counter; (4) a 200-px thumbnail crop; (5) a strip of states — armful lifted, and the one-at-a-time contrast: one parcel in one hand, five more in an unbroken touching line.
[DETAIL] Parcels kraft #C59A66, 25 cm cubes, closed, no tape, no string; counter plain pale wood #D9C1A0 at hip height; stand-in in a cream tee and blue trousers, brown hair, full expressive face, no costume text, not a cast member.
[NEGATIVE] No text, no labels or stamps, no named cast member, no room, no basket, tray or bag, no string on parcels, no graded row, no glow as meaning, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 04/20 — props/bare-hook

DOWNLOAD NAME: `props__bare-hook.png`
DESTINATION: `assets/props/bare-hook/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a short section of the cabinet's oak lattice carrying three hooks, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. The centre hook is BARE — nothing on it; the left and right hooks each hang one pale cream card tag with a single charcoal numeral on a twine loop. A small strip repeats the bare hook alone, larger, so its shape reads.
[DETAIL] Hooks dull brass #A8894F J-hooks, 4 cm tall, 18 cm apart on the oak lattice; tags 6 × 9 cm pale cream card #EFE6CF, numerals #2B2B2B 4 cm, twine loops 5 cm. The bare hook lit and finished exactly like its neighbours — same sheen, same shadow length.
[NEGATIVE] No text beyond the two numerals, no characters, no hands, no room, no static texture, no dark or glowing hook, no cap or cover on the hook, no tag on the ground, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 05/20 — props/bench-slot-lever-lip

DOWNLOAD NAME: `props__bench-slot-lever-lip.png`
DESTINATION: `assets/props/bench-slot-lever-lip/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the machine-front controls on a plain neutral studio ground: (1) three-quarter hero — a boxy cream-enamel bench-top machine, side panel off and leaning beside it, front face carrying one letterbox feed slot with a small brass lip high up, one upright black ball-ended lever at mid-height, one shallow brass delivery lip at the foot; inside the open panel a miniature hook row of exactly three hooks; (2) front view; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — two controls, three controls, lip bare, lip holding one small parcel, lever swapped for a crank.
[DETAIL] Cabinet 60 × 40 × 50 cm, cream enamel #E8DCC3, rounded corners, four rubber feet. Slot 12 × 2 cm with a brass #B08D3C lip, dark interior. Lever a 15 cm black #1E1E1E ball-ended handle on a chrome pivot. Delivery lip brass #B08D3C, 14 × 8 cm, 1 cm raised edge. Miniature hooks brass #B08D3C, internals pewter #8E8F93 and pale wood #D8C39A. Bench-top scale: machine top at a chibi's chest.
[NEGATIVE] No text, no dials, gauges, buttons or lights, no gears, no characters, no room, no basket, no full-size chain, no glow as meaning, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 06/20 — props/board-loose-slat-tray

DOWNLOAD NAME: `props__board-loose-slat-tray.png`
DESTINATION: `assets/props/board-loose-slat-tray/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a shallow rectangular pale-beech tray holding six smooth painted wooden slats of four colours and different lengths, crossed and jumbled at angles, one leaning on the rim, one slat-shaped empty place among them. Views: three-quarter hero, straight-on front from above the rim, low side profile showing rim height and slat thickness, a 200-px thumbnail crop, and a three-frame state strip: (a) jumbled full, (b) one place empty, (c) three slats left.
[DETAIL] Tray 60 × 40 cm, rim 4 cm, matte oiled beech #D8B98A, no handles; slats 3 cm tall × 2 cm deep, 12–72 cm long in 12 cm steps, matte teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C; no pins, no marks.
[NEGATIVE] No text, no numerals, no characters, no hands, no room, no keys, no brass rod, no pegboard, no basket, no tiles, no ordered or parallel slats, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 07/20 — props/carabiner-saved-next

DOWNLOAD NAME: `props__carabiner-saved-next.png`
DESTINATION: `assets/props/carabiner-saved-next/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a plain snap-hook on a short wrist cord, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, a 200-px thumbnail crop, and a state strip — (a) the clip with its gate closed on the cord loop; (b) gate open; (c) the clip fastened to one dull-iron oval link of a short hanging chain, the cord hanging slack to one side, the link ABOVE it having its own down-clip open so the tail hangs from the cord.
[DETAIL] Snap-clip 6 cm, dull iron #5A5A5A, spring gate, no markings — identical to the clips joining the links. Cord natural #C9B48A, 6 mm, 25 cm, knotted through the clip's eye. Links dull iron #5A5A5A, 8 × 5 cm ovals, 1 cm wire, each joined to its next by one 6 cm snap-clip.
[NEGATIVE] No text, no characters, no hand or wrist (cord loop shown empty), no room, no colour on the clip, no second clip, no board, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 08/20 — props/checker-chip-state

DOWNLOAD NAME: `props__checker-chip-state.png`
DESTINATION: `assets/props/checker-chip-state/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one palm-sized square ceramic chip on a plain neutral studio ground: its face a crisp 2×2 checker of bone and charcoal, one small round hole near one edge. Views: three-quarter hero, straight-on front (face), side profile showing 1 cm thickness, plain back, a 200-px thumbnail crop, and a four-frame state strip: (a) flat face up, (b) centred on a plain white plate, (c) hanging square from a short undyed jute cord on a single plain hook, (d) standing on edge in a clear glass jar.
[DETAIL] 9 cm × 9 cm × 1 cm, corners 3 mm radius; face quadrants bone #EDE6D6 and charcoal #3A3A3A, equal, matte glaze; back plain bone; edge charcoal; 5 mm hole 8 mm from one edge; cord 10 cm #C8B48A.
[NEGATIVE] No text, no numerals, no letters, no characters, no room or floor, no second colour, no glow, no chain, no key, no pouch, no ribbon, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 09/20 — props/corkboard-photo-flip

DOWNLOAD NAME: `props__corkboard-photo-flip.png`
DESTINATION: `assets/props/corkboard-photo-flip/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of corkboard photos in their three states, alone on a plain warm-grey studio ground: a small cork panel with three pinned photos joined by taut thin dark-red string — the left face-out showing its flat-grey anonymous figure, the middle half-turned edge-on on its pin, the right flipped fully round showing only its blank grey back, hanging from the same pin with the string still knotted to it; three-quarter view, straight-on front view, side profile showing the photos proud of the cork, and a 200-px thumbnail crop. A strip below: one flipped photo alone, large.
[DETAIL] Photos 9 × 9 cm, white border #F4F0E6, flat-grey anonymous figures; backs flat grey #BFB8AA, unmarked; brass map pins #A8894F at the top centre; string cotton #B23A2E, 2 mm, taut; cork #C7A27A.
[NEGATIVE] No text, no writing on the backs, no characters, no hand, no room, no chalk, no cut string, no glow, no curl, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 10/20 — props/cross-empty-slot

DOWNLOAD NAME: `props__cross-empty-slot.png`
DESTINATION: `assets/props/cross-empty-slot/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the empty slot as a state, on a plain neutral studio ground: (1) three-quarter hero — a short run of three identical honey-pine pantry bins with their top-hinged lids flipped up against a plain backing wall, the middle bin's interior bare wood, its neighbours each holding one plain wooden block; (2) front view of the same; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of the six canonical forms, each beside one full neighbour — bare brass hook among hung numbered tags, an open steel snap-clip at a chain's end, a handrail ending in a rounded cap on a short newel post, a small drawer open onto bare wood, a bare cork trivet on a table top.
[DETAIL] Every empty form lit and textured exactly like its full neighbour — same honey pine #C9A66B, same dull brass #A8894F, same cork #B8946A, no darkening, no dust, no vignette; vacancy reads by outline alone in grayscale. Bin 30 cm; hook finger-length; trivet 30 cm.
[NEGATIVE] No text, no characters, no hands, no room, no static texture, no boards or rope, no glow change, no sentinel object, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 11/20 — props/drag-scuffs

DOWNLOAD NAME: `props__drag-scuffs.png`
DESTINATION: `assets/props/drag-scuffs/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground with a patch of warm oak plank floor: two visibly different tables butted with a seam — a large dark walnut table with one larger chair at its head and a small pale ash table — each carrying one cluster of one kind of object (mugs on one, plates on the other); four short straight parallel scuff marks trail from the small table's legs away from the seam and end under each foot; the big table's floor clean. Views: three-quarter hero, straight-on front across the seam, low side profile along the scuffs, a 200-px thumbnail crop, and a two-frame strip: (a) scuffs 30 cm, (b) scuffs 40 cm.
[DETAIL] Large table 180 × 90 cm #5A3E2B; small 90 × 60 cm #D6C3A1; scuffs 30–40 cm × 3 cm, matte grey-brown #8B7A66 on oak #B98A4F, soft edges; no chair at the small table.
[NEGATIVE] No text, no numerals, no characters or hands, no room walls, no footprints, no rope, no chalk, no arrows, no scuffs under the large table, no curved marks, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 12/20 — props/drawer-depth-matches-trench

DOWNLOAD NAME: `props__drawer-depth-matches-trench.png`
DESTINATION: `assets/props/drawer-depth-matches-trench/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a telescoping open drawer stack on a plain neutral studio ground: (1) three-quarter hero — a section of wall faced with identical small square maple drawer fronts with brass knobs, one outer drawer pulled fully out, inside it a smaller drawer pulled out, inside that a smaller one again — three open, all others shut; a single off-white letter tile lies flat on each open drawer's floor, one per level; on the ground below, a strip of three charcoal-and-bone floor tiles with a hand-deep trench cut along them, one trenched tile per open drawer; (2) straight-on front view; (3) profile view showing the three depths stepping out; (4) a 200-px thumbnail crop; (5) a strip of states — depth one, depth two, pruned (the deepest drawer open onto bare wood), word found (a small closed cube beside the inner drawers).
[DETAIL] Fronts #E3C89A 12 cm, inner 5 cm, innermost 2.5 cm; knobs #B08D3C; floors #D4B27E; tiles 2 cm #F2EDE3 with one black letter; floor tiles 40 cm #3A3A3A / #EDE6D6; trench 10 cm deep.
[NEGATIVE] No words (single letters only), no characters, no room, no second open stack, no labels on fronts, no ribbons, no striped bar, no chalk, no boards, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 13/20 — props/dummy-ring

DOWNLOAD NAME: `props__dummy-ring.png`
DESTINATION: `assets/props/dummy-ring/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a dummy ring at the head of a short hanging chain, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. A plain iron hook on its drop rod holds one oversized round ring of pewter; four ordinary dull-iron oval links hang from the ring's bottom, each joined by one small snap-clip. A state strip shows the merge form: the same ring on its hook with only two links clipped on.
[DETAIL] Ring 14 cm outer diameter, 2 cm round stock, matte pewter #8C8C8C, perfectly plain. Links 8 × 5 cm ovals, 1 cm wire, dull iron #5A5A5A, each joined to the next by one 6 cm dull-iron snap-clip. Hook 6 cm dull iron #5A5A5A on a 1.5 cm iron drop rod. The ring is round where the links are oval and visibly wider.
[NEGATIVE] No text, no numerals, no tag or tile on the ring, no characters, no hands, no room, no cord, no second ring, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 14/20 — props/edge-list-on-the-desk

DOWNLOAD NAME: `props__edge-list-on-the-desk.png`
DESTINATION: `assets/props/edge-list-on-the-desk/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the edge-pair stack, alone on a plain warm-grey studio ground: a loose fanned pile of five photo pairs on a small section of pine desk top — each pair two small flat-grey figure prints overlapping by a third, face-up, held by one plain steel clip at the shared edge — three-quarter view, straight-on front view, side profile showing the pile's thickness, and a 200-px thumbnail crop. A strip: one clipped pair alone, large; and the pile beside an empty place on the desk where pairs have been taken.
[DETAIL] Prints 9 × 9 cm, white border #F4F0E6, flat-grey anonymous figures, never a cast face; clips plain steel #8A8D90, 3 cm, one per pair; pine desk #B98A5A, 150 × 70 cm. Pile loose, edges unsquared, top pair fully visible.
[NEGATIVE] No text, no written list, no characters, no hand, no room, no cord, no face-down cards, no slats, no tray, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 15/20 — props/graph-clusters-components

DOWNLOAD NAME: `props__graph-clusters-components.png`
DESTINATION: `assets/props/graph-clusters-components/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a detective corkboard with three separate photo clusters, alone on a plain warm-grey studio ground: straight-on front view large, three-quarter view, side profile of the board's thickness with pins and photos proud of the cork, and a 200-px thumbnail crop. Each cluster is four small flat-grey figure photos pinned and joined by taut thin dark-red string; between the clusters, wide bare cork with nothing on it. A state strip: the same board with two clusters; and the three-cluster board with one cluster's photos turned back-out, grey backs showing, strings still attached.
[DETAIL] Board 180 × 120 cm, cork #C7A27A, plain pine frame #B08D5A 4 cm; photos 9 × 9 cm, white border #F4F0E6, flat-grey anonymous figures, one brass map pin #A8894F each; string cotton #B23A2E, 2 mm, taut; gaps of untouched cork at least 24 cm wide; no string crosses a gap.
[NEGATIVE] No text, no faces in the photos, no characters, no room, no chalk, no labels, no coloured strings, no drawn boundaries, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 16/20 — props/high-water-peg

DOWNLOAD NAME: `props__high-water-peg.png`
DESTINATION: `assets/props/high-water-peg/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the high-water peg on a plain neutral studio ground: (1) three-quarter hero — a plain square pale-oak post 180 cm tall with a vertical through-slot, one walnut peg jutting from the slot at two-thirds height, beside the end of a short run of three honey-pine cube bins of which two hold wooden blocks of different heights, the peg level with the taller; (2) front view; (3) profile view showing the peg's 12 cm projection; (4) a 200-px thumbnail crop; (5) a strip of states — peg high (running max), peg low (running minimum), peg resting on the floor at the slot's bottom (-inf), and the object-best form: a plain pine three-legged stool with exactly one wooden block set on it, and a ceramic saucer with one letter tile.
[DETAIL] Post 10 × 10 cm oak #C9A876, slot 2.5 cm wide, at most 4 faint unlabelled notches. Peg walnut #5B3E2B, 2.5 × 12 cm, no cord. Stool pine #D9B98A, 30 cm seat, 35 cm tall. Saucer #F2EDE3, 16 cm.
[NEGATIVE] No text, no numerals, no tag on the peg, no hand, no characters, no room, no bin under the stool, no second slot, no graded row, no basket or vessel, no glow as meaning, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 17/20 — props/laid-over-tiles

DOWNLOAD NAME: `props__laid-over-tiles.png`
DESTINATION: `assets/props/laid-over-tiles/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a 4×4 patch of 40 cm matte ceramic checkerboard tiles; the near two rows carry fresh identical tiles laid squarely on top, each 1.2 cm proud so the old tile's side edge shows beneath, the far two rows bare; a loose stack of three fresh tiles lies flat beside the patch. Views: three-quarter hero, straight-on front, low side profile showing the one-tile step between laid and bare rows, a 200-px thumbnail crop, and a two-frame strip: (a) laid-over (copy), (b) flipped flush (in place, for contrast).
[DETAIL] Tiles 40 cm square, 1.2 cm thick, square edges; shades bone #EDE6D6 and charcoal #3A3A3A, 4 mm grey grout #8C877E; fresh tiles cleaner and brighter than the worn floor, no third colour; boundary a crisp straight line; laid tiles aligned, never offset.
[NEGATIVE] No text, no numerals, no characters, no room, no rug, no mortar or tools, no missing or drained tiles, no glow, no chips or plates, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 18/20 — props/landing-niche-value

DOWNLOAD NAME: `props__landing-niche-value.png`
DESTINATION: `assets/props/landing-niche-value/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a landing wall niche, alone on a plain warm-grey studio ground: a section of warm-neutral plaster wall with one rectangular recess at chest height, three smooth grey pebbles clustered on its sill — three-quarter view, straight-on front view, side profile showing the recess depth, and a 200-px thumbnail crop. A state strip: the same niche with one, two, three, four pebbles, and a final niche holding one square maple tile with a single dark numeral standing against its back.
[DETAIL] Recess 25 × 25 × 15 cm, sill at 120 cm, softened square edges, plaster #EDE3D1, no frame. Pebbles river-smooth, 4 cm, #8C8C88. Tile 10 cm square, maple #D8B98A, numeral #2F3A44. Door-side key light raking across the recess so the sill casts a short shadow.
[NEGATIVE] No text beyond the one numeral, no characters, no room, no lamp or candle, no glass, no jar, no basket, no glow, no second group, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 19/20 — props/lashed-pair

DOWNLOAD NAME: `props__lashed-pair.png`
DESTINATION: `assets/props/lashed-pair/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a lashed pair on a plain neutral studio ground: (1) three-quarter hero — a two-handled gold trophy cup on a dark walnut base, 22 cm tall, with a small pale cream card tag bearing one charcoal numeral hanging at its side, the two joined by one short slack loop of jute cord tied in a single reef knot round the cup's handle and the tag's twine loop, the cord sagging 2 cm; (2) straight-on front view; (3) profile view showing the tag beside the cup and the cord's sag; (4) a 200-px thumbnail crop; (5) a strip of three placements — the pair in one open oak shelf slot, lifted by the cup with the tag swinging below, standing on a plain beech bench.
[DETAIL] Cord undyed jute #C8B48A, 4 mm, loop 14 cm pulled out, one reef knot with 2 cm tails; cup Trophy Gold #D9A83C, base Walnut #4B3422; tag 6 × 9 cm card #EFE6CF, numeral #2B2B2B 4 cm; payload at most half the cup's height; the pair one slot wide.
[NEGATIVE] No words, no characters, no room, no hook under the pair, no board, no second cord, no taut line, no ribbon or bow, no two identical objects, no tag tied to tag, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```

---

## IMAGE 20/20 — props/lazy-susan-ring-buffer

DOWNLOAD NAME: `props__lazy-susan-ring-buffer.png`
DESTINATION: `assets/props/lazy-susan-ring-buffer/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a wooden Lazy Susan of bins on a plain neutral studio ground: (1) three-quarter hero — a round honey-pine turntable on a round pine table, eight identical small open-topped pine bins standing in a ring on the disc with their mouths facing out, a few holding a pale-maple block and some bare, the rim smooth and toothless, one small pine block bolted to the table edge touching the rim with one bin squarely under it; (2) straight-on front view; (3) profile view at table height showing the stop block against the rim; (4) a 200-px thumbnail crop; (5) a strip of states — head stop only, head stop plus a second darker walnut stop further round, and every bin full.
[DETAIL] Disc 90 cm × 3 cm pine #C9A66B, rim rounded; bins 18 × 18 × 15 cm pine, 4 cm gaps; blocks #E3CFA6; head stop 8 × 4 × 6 cm pine; tail stop same size walnut #4B3422; table 110 cm round, top 75 cm.
[NEGATIVE] No words, no characters, no room, no teeth, no crank, no hand on the rim, no lids, no numerals, no straight bin run, no glow, no extra props.

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
```
