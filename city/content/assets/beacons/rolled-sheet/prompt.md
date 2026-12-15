# Rolled sheet — `rolled-sheet`
> Family: beacons · Grammar v2.2 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The bottom-heavy 3:1 bottom-up person holding only one sheet on a clipboard and throwing every old page into a bin at their feet. This is the no-table form of the bottom-up direction cue.

## What it means in a room
- **Stable meaning:** Rolled-state DP: the running best-so-far in `O(1)` space.
- **What the student infers:** keep `prev` and `curr` only (Kadane, one-pass stock walks); the table is thrown away as it is built.
- **Reads at thumbnail by:** silhouette alone (class S) — face/head and chest at about 50% canonical scale above an exact bottom-heavy 3:1 waist-down proportion, plus a clipboard tilted in one hand and a bin of torn pages at the boot; **no retained table anywhere**. Survives grayscale and profile.

## Canonical look — the spec every render must match
- **No-table bottom-up sub-cue of `big-head`:** face/head and chest/upper torso are reduced to about 50% of canonical scale while identity stays exact; the waist-to-sole lower body is three times the waist-to-crown upper part (**lower : upper = 3 : 1**), occupies about 75% of total figure height, and is lengthened/enlarged so the bottom is unmistakably dominant. Hands and feet remain canon-sized; costume and colours stay unchanged.
- **Clipboard:** one flat clipboard **as large as the performer's torso** (shoulder to hip) — at human scale ≈ 40 × 30 cm (canon choice); honey-maple hardboard #C9A063, a plain brushed-steel spring clip #9AA0A6 at the top edge; no rings, no hooks, no writing on the board.
- **The one sheet:** a single loose white sheet #F7F5EE under the clip, filling the board. It carries **only two marks, one above the other**: two small tally groups (canon choice — e.g. four strokes above seven strokes) in soft pencil grey #3A3A3A; numerals are the permitted alternative. Nothing else written; no lines, no grid, no table.
- **The bin:** a plain round waste bin at the performer's boot, galvanised steel #A7ACB1, 30 cm tall × 25 cm across (canon choice), no lid, no label; inside and spilling over the rim: **torn white pages with no writing** — blank, creased, the same paper as the sheet. At least five torn pages visible.
- **Hands:** clipboard held in one hand and tilted toward the work; the free hand dropping a torn page into the bin **without looking**.
- **Face & head:** the compact face stays recognizable — brows level and relaxed, lids half-lowered, small closed smile, head tilted a few degrees toward the clipboard; **the head never turns to the bin**; weight grounded through the foot at the earlier state.
- **Performer (canon choice):** Dex, matched to the canonical `Dex.png` character reference, with the bottom-up proportion transformation applied; never a generic substitute or mannequin.
- **Deliberately absent:** no retained table, grid or row of answers anywhere in frame; no jars, notebook pages or bins of the run within reach; no readable text; no second figure.

## States & variants
- **Mark kind:** two tally groups (canon) · two numerals, one above the other.
- **Page drop:** torn page leaving the hand mid-air above the bin (canon) · page just landed on the pile.
- Otherwise static; the proportion never changes.

## Never
- Never a retained table of answers in frame — no grid of jars, no pinned notebook, no sub-answers on a cord, no run of bins with answers in them; with a table in frame use the direction-selected `big-head` state, not this. The bin of torn pages is the tell.
- Never the top-heavy oversized-head silhouette; rolled state is still bottom-up construction and must use the waist-down 3:1 body.
- Never a third mark on the sheet; never writing on the sheet, the board or the torn pages.
- Never a sliding peg or a single item on a stool (`high-water-peg`) in the same room — the clipboard **is** the best-so-far.
- Never a transparent graduated vessel in hand (the running-total modifier) and never a basket (`minion-basket`).
- Never a half-height figure (`minions`); never a second copy of the performer; never long arms (`long-arms`).
- Never the head turned toward the bin; never the bin held or lifted.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `pantry-run` (one-pass walks along the bin run — the bins stay unanswered, nothing of the run is a table), `tiled-floor` only when the walk is one pass with two states kept; any setting where a single pass keeps two scalars.
- Rides as: anchor (paradigm rung, the no-table `big-head` sub-cue); the clipboard replaces every best-so-far prop.
- Props: none attach; `high-water-peg` is banned here; `open-lids-behind` may mark the processed prefix of the run.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Character reference sheet on a plain neutral studio ground: canonical Dex,
matched exactly to the supplied Dex character reference, wearing
the bottom-heavy lower:upper = 3:1 proportions with face/head and chest about 50% canonical
scale; a clipboard sized to the compact upper torso holding one sheet with two small marks;
torn blank pages in a bin at the boot; no table of answers anywhere. Panels: three-quarter
view, front view, profile view, a 200-px thumbnail crop, and a strip of two states (a torn
page mid-air above the bin; the page just landed on the pile).
[DETAIL] Face/head and chest/upper torso about 50% canonical scale; waist-to-sole lower
body exactly three times waist-to-crown upper part and about 75% of the figure, visibly
dominant; hands and feet canon. Clipboard honey-maple with a steel clip, as large as the
compact upper torso, tilted toward the work; one white sheet with two small
tally groups one above the other, nothing else on it. Galvanised round bin, 30 cm, at the
boot, overflowing with creased blank torn pages. Face calm: brows level, lids half-lowered,
small closed smile, head tilted to the clipboard, never to the bin; the free hand dropping
a page without looking.
[NEGATIVE] No text, no writing on any page, no grid, jars or row of answers, no generic
character, no mannequin, no second figure, no room, no basket or vessel, no oversized
head, no normal/1:1/2:1 body proportions, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry: one long run of identical unnumbered bins, each holding one plain
parcel of a different size; no jars, no marks, no answers stored anywhere.
[BEACON:rolled-sheet] Canonical Dex alone, matched exactly to the supplied Dex reference, walking
the run: face/head and chest about 50% canonical scale; waist-to-sole lower body exactly
three times waist-to-crown upper part, occupying about 75% of his height and visibly
dominant; a clipboard sized to the compact upper torso holding one sheet with two small marks;
torn blank pages in a bin at the boot; no table of answers anywhere. The clipboard
tilted toward the next bin, the free hand dropping a torn page into the bin without
looking, head never turned to the bin. Face: brows level, lids half-lowered, small closed
smile. Only this figure has the bottom-heavy 3:1 body.
[TONE] Steady craft, warm neutral key light from the doorway; room otherwise quiet; at
most seven salient elements. No text, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:rolled-sheet performed by <HUMAN> — bottom-up rolled state]` — then the paste block verbatim, one action clause, the face tell, and the contrast line "Only <performer> has the waist-down 3:1 lower body; every other figure keeps canonical chibi proportions."
- Paste block (verbatim): `face/head and chest about 50% canonical scale; waist-to-sole lower body exactly three times waist-to-crown upper part; compact-upper-sized clipboard with one sheet and two small marks; torn blank pages in a bin at the boot; no retained table`
- Do not list `high-water-peg` in `props:`; stage no `[DATA]` table — the run's items are the data, never the answers.
