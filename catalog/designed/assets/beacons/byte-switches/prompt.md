# Byte switches — `byte-switches`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Eight big identical flip switches in one straight row on a wall, some up and some down, with one finger flipping one of them.

## What it means in a room
- **Stable meaning:** Bit manipulation
- **What the student infers:** masks, AND, OR, XOR, shifts — the answer lives in the bits
- **Reads at thumbnail by:** a prop held above the shoulder line against negative space (class P) — one flat horizontal board of exactly eight lever silhouettes at shoulder height, an arm stretched along the row, one fingertip on one lever. Count and the up/down pattern are silhouette; it survives grayscale and profile because the levers stand proud of the wall.

## Canonical look — the spec every render must match
- **Exactly eight identical toggle levers in one horizontal row** on one flat board — never tiered, never stacked, never two rows, never seven, never nine.
- The board: plain, flat, no door, no hinge, no frame lip; pale birch plywood, matte (#D8C3A0); **as wide as the performer's arm span** — 120 cm × 22 cm × 3 cm (canon choice); mounted on a plain wall with its centre line at the performer's **shoulder height**.
- Each lever: **hand-sized** — a 12 cm black matte lever (#1E1E1E) with a round knob tip on a brass collar (#B8923E) 5 cm across; pitch 14 cm centre to centre; throws up or down through a clean vertical arc. **Up = on, down = off** (canon choice; up/down is mirror-safe).
- State: some up, some down — the sheet's canonical pattern is up-down-up-up-down-down-up-down (canon choice); **one lever is being flipped**, caught mid-arc at the horizontal, the performer's index finger on its knob.
- The performer: index finger on the one switch, the **arm stretched along the row** at shoulder height, eyes on that switch, head still, brows level, lips pressed. One-handed: the other hand hangs free (Ben may hold his donut).
- On the reference sheet and default in-situ plate, canonical Ben performs — big kid,
black hair, navy hoodie with badge, dark shorts, sneakers, pink donut in his free hand,
exact face and palette — carrying the beacon's full working face. Room renders may recast
to another eligible canonical human; the retired house stand-in is forbidden.
- Deliberately absent: no numerals above the levers, no indicator lamps, no glow, no dials, no wires, no cover door, no tiers, no screen.

## States & variants
- Pattern — any of 256 up/down patterns; the sheet shows up-down-up-up-down-down-up-down.
- One lever mid-flip (default) or all levers at rest.
- none further.

## Never
- Never a hinged metal panel of tiered switches in three sizes with its top above head height — that is the `breaker-panel` (segment tree); a `byte-switches` room never contains a breaker panel, and a breaker-panel room never contains a flat row of eight.
- Never seven, nine, or sixteen levers; never two rows; never levers of different sizes.
- Never lit indicators, LEDs, or a glow for "on" — the lever's position is the state.
- Never numerals, letters or marks on or above the board.
- Never a cover door, never a hinge, never a dial beside it.

## Where it lives
- Setting: owns no setting; mounted on a plain side wall of the room whose data feeds the bits (most often the `pantry-run`), mid-depth, clear of the rug and the `climb-picture`.
- Rides under: any human performer (one-handed — Ben allowed).
- Implementation props: none by id.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of byte switches on a plain neutral wall and ground: one pale
birch board as wide as an arm span with exactly eight identical black toggle levers in one
horizontal row, the fourth mid-flip. Canonical Ben stands with his working arm along the
row and index finger on that lever; his free hand holds his canonical pink donut. Panels
show hero, front, profile, thumbnail and board-only patterns.
[DETAIL] Board 120 × 22 × 3 cm, matte birch (#D8C3A0); levers 12 cm black matte
(#1E1E1E) on brass collars (#B8923E), 14 cm pitch; Ben's black hair, navy badge hoodie,
dark shorts, sneakers, donut, face and palette stay canonical; brows level, lips pressed,
eyes on the switch, head still.
[NEGATIVE] No text or numerals, indicator lamps, glow, generic people, anonymous children
or adults, grey mannequins, room, tiers, second row, hinged panel, dials, wires, or extra
props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry room with canonical Ben: one long run of identical unnumbered wooden
bins, warm-neutral plaster, plank floor, key light raking at 45°, deep focus. On the
opposite wall a birch board carries exactly eight black toggles in one row, one mid-flip.
Ben, exact black hair, navy badge hoodie, dark shorts, sneakers, donut, face and palette,
stands before it with working arm along the row, index finger on the lever, head still,
brows level, lips pressed. Nothing else.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no lamps, no glow.
[NEGATIVE] No named cast member, no text or numerals, no lamps or glow, no hinged panel or tiers, no second light, no extra props.
```

## For the room author
- Reference: `[BEACON:byte-switches performed by <HUMAN>]` · `setting:` the data's room (usually `pantry-run`) · state the up/down pattern in the spec only if the values must read.
- Paste block (verbatim, begins the `[BEACON]` block): `exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one`
- Then one mid-action clause (which lever is mid-flip) and the face tell: brows level, lips pressed, eyes on that switch, head still, the arm along the row.
