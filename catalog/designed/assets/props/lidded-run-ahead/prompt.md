# Lidded run ahead — `lidded-run-ahead`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Someone has found the thing they were looking for, stepped away from the row holding it up, and left every bin after it still shut.

## What it means in a room
- **Stable meaning:** early return / `break` once found — the performer has stepped off the run line toward the room's light with the found item raised in one hand (success face), its bin open and empty behind; everything behind carries the visited mark (lids open / drawers open), everything ahead is untouched — the run visibly unfinished; head up, the other hand not reaching for anything, no footprints, no extra bag; never turned toward the entry wall (the camera).
- **What the student infers:** `for x in run: if ok(x): return x` — the loop exits at the first hit; the rest is never examined.
- **Reads at thumbnail by:** a row of bins with open lids on the near side and a long tail of closed lids ahead, and a figure stepped a pace off the row toward the light with one arm raised holding a single item.

## Canonical look — the spec every render must match
- **The run:** the `open-lids-behind` base — the `pantry-run` canon: identical honey-pine cube bins `#C9A66B`, 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the top edge of the mouth with one round pine knob, no metal fittings; every bin behind the exit point open against the wall and still full; the FOUND bin open with its interior bare; every bin ahead closed — at least three, so the run reads unfinished.
- **The performer:** canon chibi proportions and costume, one full pace off the run line toward the room's light source (the deep end), feet square, weight forward; the found item raised in ONE hand above the shoulder line against clear wall; the other hand loose at the side, not reaching; head up, facing the light — never toward the entry wall.
- **The face:** the success face — brows up, eyes crescent, mouth open wide with corners up, chin up.
- **The item:** one item of the run's data kind (a pale-maple block `#E3CFA6`, a tag, a tile), held high; nothing else carried — no bag, no second item, no basket.
- **The floor:** no footprints between the run and the performer; the step off the line reads from body position alone.
- **Trie form:** on `nesting-drawers`, the same — drawers behind pulled open, the found drawer open with its item lifted out, every drawer ahead shut.
- **Scale:** bin floors at 90 cm, mouths at the hip line; the raised item above the performer's head height.

## States & variants
- `pantry` — block raised, its bin open and bare, lids open behind, lidded ahead.
- `trie` — tile raised from an open drawer, drawers open behind, shut ahead.
- Otherwise static: always the instant after the find, one pace off the line.

## Never
- Never the performer turned toward the entry wall / camera; never a face-on lineup pose.
- Never footprints (`sad-return`, `looping-footprints`), never a bag, satchel or basket (`minion-basket`) — one item in one raised hand.
- Never the run finished — at least three closed lids must remain ahead, or it reads as the visited modifier completing.
- Never the other hand reaching into a bin (that is the loop continuing) and never a second item in hand.
- Never the found bin left closed, and never the found bin's item still inside — the bin is open and bare (its emptiness is the item's removal, not `cross-empty-slot`).
- Never `skipped-lid` confusion: here every bin behind is open; a closed lid behind would add a second meaning unless declared.

## Where it lives
Settings `pantry-run` and `nesting-drawers`; rides on `open-lids-behind` under any anchor whose loop returns on the first hit — an owner on the run, `magnifying-glass` at the drawers, `big-head`. The performer is the room's anchor performer or the owner. Related props: `skipped-lid`, `adjacent-hands`, `high-water-peg`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the lidded-run-ahead staging on a plain neutral studio ground with a plain backing wall. Canonical Tya — exact high ponytail, pink hoodie, white T tee, black trousers, pink sneakers, face and palette from her supplied character sheet, unchanged: (1) three-quarter hero — a run of eight identical honey-pine cube bins built into the wall at waist height, the first three lids open against the wall and full, the fourth bin open with its interior bare, bins five to eight closed; Tya one full pace off the run toward the studio light, one arm raised straight above the shoulder holding a single pale-maple block, the other arm loose, head up and away from the camera, brows level, lips closed; (2) front view; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of the two forms — pantry bins, and a wall of small drawers with three pulled open, the fourth open and bare, the rest shut.
[DETAIL] Bins honey pine #C9A66B, 30 cm cubes, floors at 90 cm, 1.5 cm top-hinged pine lids with one round knob, no metal fittings; block #E3CFA6; Tya remains canonical; no footprints on the ground.
[NEGATIVE] No generic person, anonymous avatar or grey mannequin, no text beyond Tya's canonical shirt letter, no room, no footprints, no bag or basket, no second item, no reaching hand, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run with canonical Tya as the only person, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height receding toward the light: the nearer three lids open against the wall and full, the fourth bin open and bare, five more bins hanging shut ahead. Tya — exact high ponytail, pink hoodie, white T tee, black trousers, pink sneakers, face and palette from her supplied character sheet — stands one pace off the run toward the light, one arm raised high holding a single pale-maple block, the other arm loose, facing away from the door, brows level, lips closed. A plain rug under the run's near end; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob; block #E3CFA6; Tya remains canonical; the room's fired beacon supplies her expression; no footprints on the floor.
[NEGATIVE] No other character, generic person, anonymous avatar or grey mannequin, no text beyond Tya's canonical shirt letter, no footprints, no basket or bag, no open lid ahead of the bare bin, no second light.
```

## For the room author
- Spec: `props: [open-lids-behind, lidded-run-ahead: <performer> one pace off the run toward the light, <item> raised in one hand, its bin open and bare, <n> lids closed ahead]`; the performer's face from the emotional score: success (brows up, eyes crescent, mouth open, corners up, chin up).
- Prompt `[MODIFIERS]` line: "lidded-run-ahead: the performer stepped off the run toward the light with the found item raised in one hand, its bin open and bare, lids open behind, at least three lids closed ahead, no footprints".
- No beacon paste block; density free (lids belong to the bins).
