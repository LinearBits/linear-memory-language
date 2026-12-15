# Adjacent hands — `adjacent-hands`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A person with ordinary arms holding one hand on each of two bins that touch, comparing just those two neighbours.

## What it means in a room
- **Stable meaning:** adjacent-pair comparison — the performer with canon arms, one hand on each of two TOUCHING bins or tiles (or standing beside two neighbouring data-people), eyes on the pair; bins behind already handled (lids open), bins ahead closed; spec notes state "adjacent pair, not two pointers" — never `long-arms` (a span), never a frame.
- **What the student infers:** `for i in range(n - 1): if a[i] > a[i + 1]: …` — a sliding pair, not a span.
- **Reads at thumbnail by:** a canon-proportioned figure squared to the run with both hands down on two neighbouring bin rims, elbows bent, the open-lid comb behind and the flat closed lids ahead.

## Canonical look — the spec every render must match
- **The pair:** two bins that TOUCH edge to edge in the `open-lids-behind` run (the `pantry-run` canon: honey pine `#C9A66B`, 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob, no metal fittings) — **both bins of the pair are open and full**; the boundary, the first lid still hanging shut, is the bin immediately after the pair; on `compositor-bench` two neighbouring letter tiles in the rail; in a `height-lineup` room the performer may touch two neighboring numbered tiles on a swap board while the canonical people remain a separate grounded data cue, or stand beside two neighboring data-people when people carry the values.
- **The hands:** one hand flat on each bin's front rim (or one fingertip on each of two neighbouring tiles), arms at CANON length, elbows bent, shoulders square to the run, the hands at most one bin-width apart; the performer's body centred on the seam between the two bins.
- **The eyes:** on the pair — head tilted down between the two hands, eyes moving between their contents; comparison face: lips pressed, brows level, one eye slightly narrowed.
- **The run around it:** lids open against the wall behind (already handled), lids shut ahead; the pair is the last two open bins, so the boundary falls immediately after the farther of the two — never between them.
- **Contents:** the two bins' items visible — pale-maple blocks `#E3CFA6` of different heights (or the two tiles) so the comparison has something to compare; no graded row overall.
- **No swap in progress:** both items in their bins — a swap instant adds `under-arm-temp` and must be declared.
- **Scale:** bin floors at 90 cm, mouths at the performer's hip line; the performer's two hands a forearm apart.

## States & variants
- `pantry-pair` — hands on two touching open bins at the boundary.
- `bench-pair` — fingertips on two neighbouring tiles on the rail.
- `board-pair` — fingertips on two neighboring numbered tiles while a separate grounded canonical lineup preserves the height cue.
- `lineup-pair` — Tya standing beside two neighbouring canonical cast members of different heights (H and Dex by default), a hand toward each; never generic data-people.
- Static: always the comparing instant, both items in place.

## Never
- Never `long-arms` — arms stay canon length; the moment the hands are more than one bin-width apart it is a two-pointer span.
- Never a window frame on the rail or the run (`sliding-window`, `two-windows`) — the pair is bare hands, never furniture.
- Never a gap between the two bins or an item in a closed fist (`greedy-grab`); never an item under the arm unless `under-arm-temp` is declared.
- Never eyes on the camera or on the run's far end — eyes on the pair.
- Never a graded row (the sorting modifier) — a comparison of neighbours needs unordered contents.
- Never a second performer at another pair; one pair per room.

## Where it lives
Settings `pantry-run`, `compositor-bench`, and the `height-lineup` data cue in any room; rides on `open-lids-behind` (pantry) under the room's anchor — typically the performer IS this staging's body while the anchor is an owner or `big-head`. Related props: `under-arm-temp` (the swap that follows a comparison), `open-lids-behind`, `skipped-lid`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the adjacent-hands staging on a plain neutral studio ground with a plain backing wall. Canonical Tya, matched exactly to the supplied Tya reference and using canon-length arms: (1) three-quarter hero — a run of seven identical honey-pine cube bins built into the wall at waist height, the first three lids open against the wall and full, lids five to seven hanging shut; Tya squared to the seam between bins three and four, both of those lids open, one hand flat on each bin's front rim, elbows bent, head tilted down between the hands; two pale-maple blocks of different heights visible in the pair; (2) front view; (3) profile view showing bent elbows and hands close together; (4) a 200-px thumbnail crop; (5) a strip of the three forms — the bin pair, two fingertips on two neighbouring single-letter tiles in a rail, and Tya comparing neighbouring canonical H and Dex by height.
[DETAIL] Bins honey pine #C9A66B, 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the top edge of the mouth with one round knob, no metal fittings; blocks #E3CFA6; Tya remains on-model with calm working attention — brows level, lips closed, eyes down between the hands; arms canon length, hands at most one bin-width apart.
[NEGATIVE] No text, no generic character, no mannequin, no room, no stretched arms, no window frame, no gap or closed fist, no graded row, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run with canonical Tya, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height receding toward the light: the nearer three lids open against the wall and full, bins four and five both open and full as the pair, bins six to nine hanging shut — the boundary immediately after bin five. Tya stands squared to the seam between bins four and five, one hand flat on each rim, elbows bent, head down between the hands, brows level, lips closed, eyes on the two blocks; two pale-maple blocks of different heights sit in the pair. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob; blocks #E3CFA6; Tya remains on-model, arms canon length, hands one bin-width apart; the prop carries no beacon face — the room's fired beacon supplies the performer's expression.
[NEGATIVE] No generic character, no mannequin, no text, no stretched arms, no frame, no gap, no graded row, no second light.
```

## For the room author
- Spec: `props: [open-lids-behind, adjacent-hands: <performer>'s hands on bins <i> and <i+1>, both open, eyes on the pair]`; `notes:` must state "adjacent pair, not two pointers".
- Prompt `[MODIFIERS]` line: "adjacent-hands: canon arms, one hand flat on each of two touching open bins at the boundary, elbows bent, eyes on the pair; lids open behind, closed ahead — not long-arms, no frame".
- No beacon paste block; the performer keeps canon proportions (no limb contrast line).
- Density: free (part of the bin run).
