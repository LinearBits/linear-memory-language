# Chalk pair — `chalk-pair`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A chest-high slate board with a thing at one end, a big chalk arrow, and the same thing visibly changed at the other end — and someone with chalk in a raised hand who just drew the arrow.

## What it means in a room
- **Stable meaning:** Math / cipher: a closed-form mapping
- **What the student infers:** the formula or mapping applied directly — no search, no table
- **Reads at thumbnail by:** a prop held above the shoulder line against negative space (class P) — arms up at a chest-high board, chalk in the raised hand, one bold arrow between two object groups spanning the board. The arrow and the raised arms are silhouette.

## Canonical look — the spec every render must match
- The board: a **free-standing chest-high table whose top is a slate board** (canon choice) — matte black-green slate (#2B302D) set in a plain pine frame (#C8A56E); top 120 × 60 cm, standing at the performer's chest height; four plain square legs. Nothing on the board but A, the arrow, and A′.
- **Object A** at one end and **object A′** — the same kind of thing, visibly transformed — at the other; the sheet's canonical pair is **3 brass coins → 9 brass coins** (coins 4 cm across, #C9A24A; A in one row of three, A′ in a 3 × 3 block). A room substitutes its own pair (a folded sheet → an unfolded one, one rope → three cut ropes) as long as the change is visible without reading.
- **The chalk arrow**: one bold white chalk stroke (#F4F1EA), 50 cm long, 2 cm wide, drawn on the slate from A to A′ with **one plain small arrowhead**; slightly dusty edges. It is the only chalk mark on the board. Objects and arrow together **span the whole table top**.
- The performer: arms lifted, the chalk — a stubby white stick 8 cm long — mid-air in the raised hand above the shoulder line, eyes and mouth round, brows high, weight on the toes. One-handed: the other hand carries nothing the board needs.
- On the reference sheet and default in-situ plate, canonical Leo performs — black spiky
hair, huge round glasses, olive jacket, dark trousers and oversized boots, exact face and
palette — carrying the beacon's full working face. Room renders may recast to another
eligible canonical human; the retired house stand-in is forbidden.
- Deliberately absent: no numerals, formulas, equals signs or writing on the slate; no chalk ticks, no chalk X; no second arrow; no eraser, no ruler; no jars or table of answers.

## States & variants
- Object pair — the room's A → A′ (sheet default: 3 coins → 9 coins); the arrow is constant.
- Instant — arrow just finished (chalk raised) — the only instant.
- none further; the board is otherwise static.

## Never
- Never a chalk X — that is Badger's dead end at a tunnel mouth only; never chalk ticks (chalk is never a visited mark).
- Never an equation, numeral, or formula chalked on the board — the mapping is shown by the objects, never written.
- Never a table of earlier answers, jars, or a notebook beside it — that is the direction-selected `big-head` table; never a running-total vessel on the slate.
- Never a wall-mounted blackboard above head height, never a second arrow, never an arrowhead on a lintel, tile or floor (paper arrowheads live on corkboard and bike-stand strings only).
- Never the objects as people and never a gap-and-held-item (`greedy-grab`).

## Where it lives
- Setting: the board is free-standing and owns no setting; it stands in the room whose data feeds the mapping (most often the `pantry-run`), mid-depth, the arrow reading door → light.
- Rides under: any human performer (one-handed — Ben allowed; Dex's old chalkboard is retired as his, the chalk pair is anyone's).
- Implementation props: none by id.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a chalk pair on a plain neutral studio ground: a chest-high
pine-framed slate table, three brass coins at one end, nine in a three-by-three block at
the other, and one bold white chalk arrow between. Canonical Leo stands at the board with
arms lifted and a chalk stick raised above the shoulder. Panels show hero, front,
profile, thumbnail, overhead board and folded-to-unfolded variants.
[DETAIL] Slate (#2B302D), pine frame (#C8A56E), top 120 × 60 cm at chest height; coins
4 cm brass (#C9A24A); chalk arrow 50 cm long, 2 cm wide; Leo's black hair, huge glasses,
olive jacket, dark trousers, oversized boots, face and palette stay canonical; face tell
— eyes and mouth round, brows high, arms lifted, chalk mid-air, weight on toes.
[NEGATIVE] No numerals, letters, equals signs, writing, chalk X or ticks, generic people,
anonymous children or adults, grey mannequins, room, second arrow, eraser, jars, glow,
beams, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry room with canonical Leo: one long run of identical unnumbered wooden
bins, warm-neutral plaster, plank floor, key light raking at 45°, deep focus. Mid-depth a
chest-high slate table holds three brass coins, one bold white arrow and nine coins in a
block. Leo, exact black hair, huge glasses, olive jacket, dark trousers, boots, face and
palette, stands at the board with arms lifted, chalk above the shoulder, weight on toes,
eyes and mouth round, brows high. Nothing else.
[TONE] Bright curiosity, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No named cast member, no numerals, formulas or writing, no chalk X, no jars, no second light, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:chalk-pair performed by <HUMAN>]` · `setting:` the data's room (usually `pantry-run`) · name the room's A → A′ pair in the spec.
- Paste block (verbatim, begins the `[BEACON]` block): `a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand`
- Then one mid-action clause (what A became) and the face tell: eyes and mouth round, brows high, arms lifted, chalk mid-air, weight on the toes.
