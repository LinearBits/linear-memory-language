# Skipped lid — `skipped-lid`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
In the row of bins already passed, exactly one is still shut — it was walked past without being opened.

## What it means in a room
- **Stable meaning:** `continue` / a conditional skip inside the loop — exactly one bin left lidded (or one drawer left shut) between opened ones BEHIND the performer — walked past, never opened — the performer already at a later bin; never the door-end head of the run (it would read as a sentinel), never on the tiled floor (tile-march needs a crisp boundary), never on the pegboard.
- **What the student infers:** `for x in run: if not cond(x): continue; …`
- **Reads at thumbnail by:** a comb of open lids standing against the wall with ONE tooth missing in its middle — a single flat lid among raised ones — on the passed side of the performer.

## Canonical look — the spec every render must match
- **The run:** the `open-lids-behind` base — the `pantry-run` canon: identical honey-pine cube bins `#C9A66B`, 30 × 30 × 30 cm, built into the wall with their floors at 90 cm, 1.5 cm pine lids hinged at the top edge of the mouth with one round pine knob, no metal fittings; bins behind the performer open against the wall and full; bins ahead shut.
- **The skipped bin:** EXACTLY ONE bin behind the performer with its lid closed flush, at least one open bin on each side of it (never the first bin at the door end of the run, never the bin directly under the performer's hands); its lid is identical to every other lid — same wood, same wear, no mark, no latch.
- **The performer:** already at a later bin, hands on that bin's contents or lid, body past the skipped bin by at least two bin-widths, not looking back; canon proportions and costume.
- **Trie form:** on `nesting-drawers`, exactly one drawer left shut between drawers pulled open behind the performer's working drawer.
- **Count:** 3–5 open bins behind with the one closed among them, 3+ closed ahead; the single closed lid among open ones reads as a missing tooth at thumbnail.
- **Scale:** bin floors at 90 cm, the run's mouths at the performer's hip line.

## States & variants
- `pantry` — one closed lid among open lids behind the performer.
- `trie` — one shut drawer among open drawers behind the performer.
- Static otherwise; never two skipped bins (a second skip is a different room).

## Never
- Never the door-end head of the run closed — a closed first bin reads as a sentinel, and no sentinel stands at a run's end.
- Never more than one closed lid among the opened ones — two would read as a pattern, not a `continue`.
- Never on `tiled-floor` (`tile-march` needs its crisp boundary at the heel) and never on the `key-cabinet` pegboard (a bare hook is `bare-hook` / `cross-empty-slot`, not a skip).
- Never a mark, colour, latch or tag on the skipped lid — it is identical to its neighbours; never a hand on it or a glance back at it.
- Never confused with `lidded-run-ahead` (there every bin behind is open and the performer has left the line) or `cross-empty-slot` (an OPEN bin with nothing in it) — the skipped bin is CLOSED and its contents unknown.
- Never the skipped bin directly under the performer's hands — the performer is already at a later bin.

## Where it lives
Settings `pantry-run` and `nesting-drawers`; rides on `open-lids-behind` under any anchor walking the run (an owner, `adjacent-hands`, `long-arms`, `big-head` — never `sliding-window`, whose frame stands on the compositor's tile rail).
- Density: free (part of the bin run). Related props: `lidded-run-ahead`, `cross-empty-slot`, `high-water-peg`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the skipped-lid state on a plain neutral studio ground with a plain backing wall: (1) three-quarter hero — eight identical honey-pine cube bins built into the wall at waist height; lids one, two and four open against the wall and full, lid three hanging flush over its mouth among them, lids five to eight shut ahead; canonical Ness, matched exactly to the supplied Ness character reference, at bin five with both hands on its lid, two bin-widths past the skipped bin, eyes forward, brows level, lips closed, not looking back; (2) front view of the run alone; (3) profile view down the row, the single flat lid a missing tooth in the raised comb; (4) a 200-px thumbnail crop; (5) a strip of the two forms — the pantry run, and a wall of small drawers with drawers one, two and four open, three shut, the rest shut ahead.
[DETAIL] Bins honey pine #C9A66B, 30 × 30 × 30 cm, floors at 90 cm, 1.5 cm pine lids hinged at the top edge with one round knob, no metal fittings; blocks #E3CFA6 in open bins; the skipped lid identical to every other — no mark, no latch; Ness remains on-model; the prop carries no beacon face — the room's fired beacon supplies the performer's expression.
[NEGATIVE] No text, no generic character, no mannequin, no room, no mark or colour on the skipped lid, no second closed lid among the open ones, no closed lid at the run's door end, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run with canonical Ness at bin five, key light raking from beside and above the doorway. One straight built-in run of identical honey-pine cube bins at waist height receding from the door end toward the light: the first, second and fourth lids flipped up against the wall showing one pale-maple block each, the third lid hanging flush among them, Ness already two bin-widths beyond it with both hands on bin five, bins six to nine shut ahead. A plain rug under the run's near end; warm-neutral walls; nothing else salient (≤ 7 elements).
[DETAIL] Bins honey pine #C9A66B 30 cm cubes, floors at 90 cm, top-hinged pine lids with one round knob, no metal fittings; blocks #E3CFA6; the closed third lid identical to its neighbours, no mark; no footprints, no gaps in the open bins.
[NEGATIVE] No generic character, no mannequin, no text, no mark on the skipped lid, no second skipped lid, no closed first bin, no second light.
```

## For the room author
- Spec: `props: [open-lids-behind, skipped-lid: bin <k> closed among open bins behind <performer>, who is at bin <k+2>]`; `notes:` "continue — the skipped bin was never opened".
- Prompt `[MODIFIERS]` line: "skipped-lid: exactly one bin still lidded between opened ones behind the performer, identical to its neighbours, the performer already two bins on".
- No beacon paste block; density free.
