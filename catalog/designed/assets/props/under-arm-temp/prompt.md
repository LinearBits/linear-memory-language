# Under-arm temp — `under-arm-temp`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Swapping two things in a row: one is tucked under your arm while your hands move the other into its place.

## What it means in a room
- **Stable meaning:** "One item from the run tucked under the performer's arm (hands free of it) while the hands slide the other item into the first item's vacated slot — two bins disturbed, one empty, one mid-fill; no graded row; no item in a closed hand (one gap plus one held item is `greedy-grab`)."
- **What the student infers:** `tmp = a[i]; a[i] = a[j]; a[j] = tmp` — in place, no second array.
- **Reads at thumbnail by:** a figure with one item clamped flat under the upper arm against the ribs and both hands pushing a second item down into a bin, two open bins disturbed in an otherwise calm run.

## Canonical look — the spec every render must match
- **The tucked item:** one item of the run's data kind (a 20 cm birch block, a letter tile, a checker chip) clamped under the performer's upper arm against the ribs, elbow pressed in, the item visibly pinched by arm against body — NOT in a hand, NOT in a pocket, NOT on the floor. It came from bin `i`, now empty.
- **The moving item:** the second item held in BOTH hands, sliding down into bin `i`'s vacated slot — half-in, mid-fill, the hands open around it, never a closed fist.
- **The two disturbed bins:** bin `i` (vacated, interior bare, receiving the moving item) and bin `j` (just emptied, interior bare) are the only two touched bins; they need not be adjacent; every other bin holds its item undisturbed. On the compositor's bench the same with two tiles lifted from the rail; on the tiled floor, two checker chips.
- **Performer's body:** canon chibi proportions, canon costume, weight centred, eyes on the receiving bin; no second performer, no second hand setting anything down elsewhere.
- **The run:** unordered — no size gradient in the items; no second surface, no tray, no output row (in-place means the items stay in their bins).
- **Materials:** pantry bins honey pine `#C9A66B` (matching `pantry-run`: 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the top edge with one round knob, no metal fittings); items plain pale-maple blocks `#E3CFA6` or the room's own data kind.
- **Scale:** bin floors at 90 cm, the run's mouths at the performer's hip line; the tucked item roughly a chibi forearm long.

## States & variants
- `pantry` — block under the arm, second block sliding into the vacated bin.
- `bench` — letter tile under the arm, second tile sliding into the vacated rail socket.
- `floor` — checker chip under the arm, second chip lowered to the vacated tile.
- Static otherwise; the frozen instant is always mid-fill.

## Never
- Never an item in a closed hand with a gap left in a graded row — that silhouette is `greedy-grab`.
- Never a graded (size-ordered) row anywhere in frame (the sorting modifier's sorted run has no hand and no gap).
- Never a second surface, tray or table holding moved items — that is `output-bench` (a result list); in-place rooms have none.
- Never the item set down on a stool or saucer (`high-water-peg`'s object best) or in a basket (`minion-basket`).
- Never two performers, never `long-arms` spanning the two bins (the swap is a local move, not a two-pointer span), never the tucked item in a pocket, bag or on the floor.
- Never an empty bin with no matching item in the room — the vacated bin here is a gap mid-swap, not `cross-empty-slot`.

## Where it lives
Settings `pantry-run`, `compositor-bench`, `tiled-floor`. Rides under any anchor whose algorithm swaps in place — `long-arms` (converging swap from both ends), the partition modifier, the reversal modifier, `tile-march` — on the performer's own body. Related props: `open-lids-behind` (the processed prefix), `output-bench` (its opposite — a second array).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the under-arm-temp staging on a plain neutral studio ground. Canonical Link — exact goggles, green jacket, belt chains, face, costume and palette from his supplied character sheet, unchanged: (1) three-quarter hero — one birch block clamped flat under the upper arm against the ribs, elbow pressed in, both open hands sliding a second identical block half-way down into the bare interior of one open honey-pine bin, eyes on the descending block, brows level, lips closed, a second open bin beside it bare, three other open bins each holding one block undisturbed; (2) front view; (3) profile view — the tucked block reads as a bar under the arm; (4) a 200-px thumbnail crop; (5) a strip of the three settings — block and bin, letter tile and rail socket, checker chip and floor tile.
[DETAIL] Bins honey pine #C9A66B, 30 cm cubes, floors at 90 cm, top-hinged pine lids flipped up; blocks pale maple #E3CFA6, 20 cm, unordered; Link remains canonical and his belt chains remain clipped at his belt. Two disturbed bins only, one bare, one mid-fill.
[NEGATIVE] No text beyond canonical costume details, no generic person, anonymous avatar or grey mannequin, no room, no closed fist on an item, no graded row, no tray or second surface, no basket, no stool, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run with canonical Link as the only person, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height, lids flipped up against the wall, each holding one pale-maple block of unordered height. Link — exact goggles, green jacket, belt chains, face, costume and palette from his supplied character sheet — stands at the run with one block clamped under the upper arm and both open hands lowering a second block half-way into a bare bin, eyes on the descending block, brows level, lips closed; a second bin two places on stands bare; every other bin undisturbed. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob; blocks #E3CFA6; Link remains canonical and his belt chains stay clipped at his belt; the room's fired beacon supplies his expression; no second surface anywhere.
[NEGATIVE] No other character, generic person, anonymous avatar or grey mannequin, no text beyond canonical costume details, no graded row, no tray, no basket, no item in a closed fist, no second light.
```

## For the room author
- Spec: `props: [under-arm-temp: <item> from bin i tucked under <performer>'s arm, hands sliding bin j's <item> into bin i, bin j bare]`; note in `notes:` "in place — no second surface".
- Prompt `[MODIFIERS]` line: "under-arm-temp: one block clamped under the performer's upper arm, both hands sliding the other block into the vacated bin, two bins disturbed, one bare, one mid-fill".
- No beacon paste block — the performer's body carries it; canon proportions and costume unchanged.
- Density: free (the item is one of the run's own, carried on the performer's body).
