# Long reaching arms — `long-arms`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A person whose arms have stretched impossibly long holds them straight out sideways, one flat hand on each end of a long row of things, so the whole row fits between their hands.

## What it means in a room
- **Stable meaning:** Two pointers spanning a sequence or interval.
- **What the student infers:** `l, r` on one sequence, moving one each step — converging from the ends, or the write hand trailing the read hand (selector below).
- **Reads at thumbnail by:** body silhouette (S-class) — a canon-sized chibi torso and legs with a horizontal bar of arms far wider than the figure is tall, a flat hand at each end. Grayscale and profile: the proportion spec alone carries it; in profile the near arm reads as a long horizontal line to the end object.

## Canonical look — the spec every render must match
- **Proportion spec (binding).** Arms **at least three times canon length**, straight, **elbows locked**, held **horizontal at shoulder height**; sleeves stretched to match (the costume's own sleeve fabric, same colour, drawn long and smooth, no seams added); each hand flat, palm down, on its end object; **torso and legs canon**; the total span **wider than the figure is tall**.
- **Only the performer** has stretched arms; every other figure in frame keeps canon chibi proportions — the prompt carries the limb contrast line.
- **The span.** One sequence or interval: a pantry bin run (one hand on the first bin, one on the last), a row of objects, a row of tiles on the tiled floor, a stretch of bookings on the `booking-board`. Never a lineup of data-people: data-people stage values only, and the one cast human allowed at a lineup is the `taller-arrival` performer at its exposed end, so long arms never touch the end figures. The hands sit on the two current end objects; objects outside the hands are already discarded (lids open, or passed) and objects between are untouched.
- **Hands.** Both flat; the hand about to move is the one the head turns to. In the read/write variant one hand trails the other along the same run, both flat, never lifted.
- **The performer.** Any cast human, canon chibi otherwise. Face and body: stretched concentration — brows raised, lips pressed, head and eyes turned to the hand about to move (the shorter side), the other hand still anchored, weight square.
- **Deliberately absent.** No window frame anywhere in the room, no second stretched figure, no rope or pole extending the reach, no glow along the arms, no text.

## States & variants
- **converging** — hands on the two current ends, the gap between them narrower than the run; discarded items outside the hands.
- **read/write (trailing hand)** — both hands on one side of the run, one trailing the other by one or more items, the run ahead untouched.
- **partition** — hands on the two ends with a physical divider already standing between handled groups.
- **span widths** — the arms scale to the run: 3× canon minimum, longer when the run is longer; never shorter.

## Never
- Never a window frame in the same room — `sliding-window` and `two-windows` are furniture; a long-arms room has no frame anywhere.
- Never for two strings or the two ends of one string compared character by character — that is two Buffers; long arms never span strings.
- Never two figures with stretched arms; never a support figure with stretched arms (the limb contrast line names every other figure as canon).
- Never bent elbows, arms below or above shoulder height, or a reach aided by a stick, rope, or hook.
- Never `adjacent-hands` (canon arms on two touching bins) mistaken for this; long arms always span.
- Never a lamp, chain, or frame held in the stretched hands; never glow as meaning.

## Where it lives
- Setting: `pantry-run` (array), `hotel-booking-board` (an interval's two ends), `tiled-floor` (a row). Never the `height-lineup` — a cast human inside or at the ends of the lineup is `taller-arrival`'s alone.
- Performer: any cast human; Buffer never (strings are his, and two Buffers are the string pointer cue).
- Implementation props: `open-lids-behind` (discarded ends), `under-arm-temp` (in-place swap), `high-water-peg` (best span so far), `output-bench` (a written result), `adjacent-hands` is the contrast prop (canon arms, touching pair — never this beacon).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of canonical Dex on a plain neutral studio ground, in his wild
purple hair, huge round glasses, rune-covered purple coat, dark trousers and purple shoes,
arms stretched: three-quarter view, straight front view, side profile, a 200-px thumbnail
crop, and a strip of two states — converging (one flat hand on each end of a short row of
seven identical plain bins, the two outermost bins outside the hands with lids open);
read/write (both hands on the same side of the row, one trailing the other by two bins).
A small inset may show the same canonical Dex with normal arms for contrast.
[DETAIL] Arms at least three times canon length, elbows locked, horizontal at shoulder
height, rune-covered coat sleeves stretched long and smooth to match; hands flat, palms
down; torso, legs, head, face and palette canonical; span wider than Dex is tall. Only the
working Dex has stretched arms; any inset Dex is canonical in every limb. Face tell —
brows raised, lips pressed, head and eyes turned to the hand about to move, the other hand
still anchored, weight square.
[NEGATIVE] No text beyond canonical costume symbols, no generic people, anonymous children
or adults, grey mannequins, room, window frame, rope or pole, second stretched figure,
bent elbows, glow, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The pantry run with canonical Dex: one straight run of identical honey-pine
lidded bins running from the door end toward the far wall where it ends flush. One rug
underfoot. Nothing else salient: no frame, no peg, no text.
[BEACON:long-arms performed by Dex] Canonical Dex alone before the run, exact purple hair,
round glasses, rune-covered purple coat, dark trousers, shoes, face and palette: arms at
least three times canon length, elbows locked, horizontal at shoulder height, sleeves
stretched to match, one hand flat on each end object; torso and legs canon; span wider than
the figure is tall — the bins outside the hands with lids open, the bins between lidded,
brows raised, lips pressed, head and eyes turned to the hand about to move, weight square.
[TONE] Steady craft, warm neutral key light from the doorway raking across at 45°; at most seven salient elements. No text, no window frame, no peg, no glow.
```

## For the room author
- Reference: `[BEACON:long-arms performed by <Human>]` with `setting: pantry-run` (or the run the sequence names); the spec notes name the selector clause "converging" or "read/write"; the prompt MUST carry the limb contrast line: "only <Human> has stretched arms; every other figure keeps canon chibi proportions".
- Paste block (verbatim): **arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall**
