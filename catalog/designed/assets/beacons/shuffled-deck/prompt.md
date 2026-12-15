# Shuffled deck — `shuffled-deck`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A big face-down deck of cards fanned out in one hand, and one card pulled from it without looking and held straight up in the air.

## What it means in a room
- **Stable meaning:** Random choice or randomized selection (a quickselect pivot, a reservoir keep, a shuffle)
- **What the student infers:** `random.randrange`; a random pivot; keep the k-th with probability `1/k`
- **Reads at thumbnail by:** a prop held above the shoulder line against negative space (class P) — one card held high at full arm's length, a wide fanned arc of card backs in the other hand, the head turned fully away. The raised card and the fan are silhouette.

## Canonical look — the spec every render must match
- The deck is **as big as a loaf of bread**: cards 22 × 14 cm, the fanned stack 8 cm thick at the grip (canon choice); **fanned in an arc of 150° so every back shows**, held in one hand by the bottom corner.
- Every card **face-down**; the backs identical: deep blue (#2B4C7E) with a plain cream border (#F2E9D8) and a simple diagonal lattice — no pips, no letters, no numerals, no pictures on any back.
- The drawn card: one card held **high at full arm's length** in the other hand, above the shoulder line; it shows its back to the camera (canon default). When a room must show its value the face carries at most four plain pips of one shape — never a number or a letter.
- The performer's body: head turned fully away from the deck, eyes shut, brows high, mouth a small round "o", weight back — a blind draw.
- **Three frozen instants** (the card's destination decides which):
  - **Pivot** — the drawn card stands upright on the floor or bench at a real partition divider across the data (two groups either side of a plain wooden board).
  - **Reservoir** — the deck in hand grows one card per item passed along a run, the drawn card held high; no divider.
  - **Shuffle** — the drawn card being swapped into the bin the walker stands at; bins already passed turned face-down (their cards back-up); **no divider**.
- Material: matte card stock, soft rounded corners; the fan casts one short readable shadow.
- On the reference sheet and default in-situ plate, canonical Dex holds the deck and card —
wild purple hair, huge round glasses, rune-covered purple coat, dark trousers and purple
shoes, exact face and palette — carrying the beacon's full working face (eyes shut, brows
high, mouth a small round "o"). Room renders may recast to another eligible canonical
human; a retired house stand-in is never used.
- Deliberately absent: no face-up cards, no pins, no table of portraits, no dice, no coins, no jar, no second deck.

## States & variants
- Pivot instant — drawn card upright at a partition divider.
- Reservoir instant — deck growing along a run, card high, no divider.
- Shuffle instant — card swapped into the current bin, passed bins turned face-down, no divider.
- Card face — back (default) or ≤4 pips when the value must read.

## Never
- Never face-up cards pinned to slats — those are the `booking-board`'s cast portraits; the deck is face-down and in hand.
- Never a divider outside the pivot instant — a shuffle room has none; the divider is the partitioning modifier, not the deck's.
- Never small playing-card scale — the deck is loaf-sized; never held below the shoulder line.
- Never a shaker jar, dice, coin or spinner as a second randomness object.
- Never the head facing the deck or the eyes open on the draw.

## Where it lives
- Setting: the room whose data is being chosen from — `pantry-run` bins for the shuffle and reservoir instants, the partition divider across staged data for the pivot; it owns no setting.
- Rides under: any human performer (one-handed — Ben allowed); never mixed with another beacon's props (the big head never carries the deck).
- Implementation props: none by id; the partition divider (partitioning modifier) stands in the pivot instant only.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a shuffled deck on a plain neutral studio ground: canonical
Dex holds a face-down deck of oversized cards as big as a loaf of bread, fanned in a wide
arc so every back shows, by its bottom corner in one hand; one card held high at full arm's
length in the other hand, back to camera; Dex's head turned fully away, weight back.
Panels show three-quarter hero, front, profile, thumbnail, and pivot, reservoir and shuffle
instants.
[DETAIL] Cards 22 × 14 cm, stack 8 cm at the grip, fan 150°; backs deep blue (#2B4C7E),
cream border (#F2E9D8), plain diagonal lattice; matte card stock, rounded corners; Dex's
wild purple hair, huge round glasses, rune-covered coat, dark trousers, purple shoes, face
and palette stay canonical; face tell — eyes shut, brows high, mouth a small round "o",
head turned fully away, weight back.
[NEGATIVE] No text, numerals or pips, no generic people, anonymous children or adults,
grey mannequins, room, face-up cards, pins or slats, dice, jar, coins, glow, beams, or
extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry room with canonical Dex: one long run of identical unnumbered wooden
bins along a side wall, warm-neutral plaster, plank floor, key light from beside and above
the doorway raking at 45°, deep focus. Midway along the run Dex stands at one bin, exact
purple hair, round glasses, rune-covered purple coat, dark trousers, shoes, face and
palette, a loaf-sized face-down deck fanned in one hand, one card held high at full arm's
length in the other, head turned fully away, eyes shut, brows high, mouth a small round
"o"; passed bins each hold a card back-up; bins ahead are empty and open. No divider.
[TONE] Bright curiosity, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No generic or anonymous person, no text, numerals or pips, no face-up card, no
partition board, no second light, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:shuffled-deck performed by <HUMAN>]` with the instant named in the spec (pivot / reservoir / shuffle) · `setting: pantry-run` (shuffle, reservoir) or the partitioned data (pivot).
- Paste block (verbatim, begins the `[BEACON]` block): `a face-down deck as big as a loaf of bread, fanned in an arc so every back shows, in one hand; one card held high at full arm's length, head turned fully away`
- Then one mid-action clause naming the instant (card at the divider / deck growing / card into the current bin with passed bins face-down) and the face tell: eyes shut, brows high, mouth a small round "o", weight back.
