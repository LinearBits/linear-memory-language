# Hotel booking board — `booking-board`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A plain wooden wall board with shelves for hotel rooms and thin grooves for days; coloured sticks lie along the shelves to show who has booked which room when, a brass rod slides across to mark today, and each shelf ends in a hook with one brass key.

## What it means in a room
- **Stable meaning:** Sweep line, active intervals, overlap counting, room allocation; merging = overlapping bookings fused into one longer slat.
- **What the student infers:** sort by start; sweep a line across; count what crosses it (keys out = rooms in use); merge when `start <= current_end`.
- **Reads at thumbnail by:** furniture silhouette (S-class) — a rectangle of horizontal ledges with short bars lying along them, one vertical rod crossing all rows, a stub of keys down one edge. Grayscale: the slats read by length and overlap, not by colour.

## Canonical look — the spec every render must match
- **The board.** One flat plain wall-mounted rectangle of pale beech, matte, field **#D8B98B** with ledges **#C4A270** and a 4 cm rounded frame **#B88F5E**, 180 cm wide × 120 cm tall, its bottom edge 90 cm above the floor — a board a person can step up to and touch. No header strip, no title bar. (These are the `hotel-booking-board` setting's own values; the beacon and the setting are one board.)
- **Ledges = rooms.** Horizontal ledges, 6 of them (canon choice), evenly spaced 18 cm apart, each a 2 cm deep lip running the full width, a shade darker than the field.
- **Grooves = days.** Shallow vertical grooves 3 mm wide, cut across the whole field every 12 cm — 14 of them — from top edge to bottom edge; they carry no numbers.
- **Slats = bookings.** Smooth painted wooden slats, 3 cm tall × 2 cm deep, lengths in whole multiples of the 12 cm groove pitch (1–6 pitches, so 12–72 cm). Matte paint in four muted colours (canon choice): teal **#3E8E8A**, coral **#D9715A**, mustard **#D8A640**, plum **#8A5A8C**; colour is identity, never meaning. Slats lie flat along a ledge; where two bookings overlap in time the later slat lies on top of the earlier, half a slat-height higher, visibly stepped. A merged booking is one longer slat of one colour, no seam.
- **The divider.** One vertical brass rod, 8 mm diameter, the board's full height, brass **#B89342**, riding in the grooves and crossing every ledge; it parks in any groove and slides left/right only. It is the current-day sweep.
- **Keys.** At the board's edge each row ends in its own small brass hook, part of the board's frame; on each hook **one real brass door key, 8 cm, with a round blank tag** (tag 3 cm, plain pale leather, no writing). A key out — in a hand, or off its hook — = that room in use. Keys hang from the board's own row ends — never a separate pegboard.
- **Portraits.** Cast portraits ride the slats as small round pinned cards (4 cm), face-up, one pin each — **at most four in a plate**, silhouette-level likeness only, closed-mouth calm, never the starring human of this room and never either hallway neighbour's star, and never in the room's first-read path (door → anchor → data → oddity). Sheet default: no portraits.
- **Reference performer for the in-situ plate (canon choice).** This beacon is performed: a human works the board. On the plate the default performer is canonical Tya — exact high ponytail, pink hoodie, white T tee, black trousers, pink sneakers, face and palette from her supplied character sheet — carrying the counting face. A room spec may recast to another canonical human for hallway variety, never to an anonymous stand-in. The reference sheet is the board alone (the board is the silhouette).
- **Deliberately absent.** No writing, no numerals, no header, no calendar grid lines beyond the grooves, no dials, no clock, no glass, no second board.

## States & variants
- **sweep instant** — the brass rod parked at one groove; slats crossing it are the active bookings; keys of those rows off their hooks (held or absent).
- **merge instant** — two overlapping slats on one ledge pressed into one longer slat; the rod parked at the merged slat's start.
- **room allocation** — all keys on hooks except the rows whose slats cross the rod.
- **portraits** — small round pinned cards on slats.
- **unsorted input** — a shallow tray of jumbled slats below the board (`board-loose-slat-tray`), no hand on it.

## Never
- Never a pegboard: a free-standing pegboard grid of hooks with numbered tags is `key-cabinet` (hash map) and never appears in an intervals room. The board's keys hang from its own row ends only.
- Never a brass key or a round blank tag anywhere else in the corpus (`map-bare-tag-vs-keyed-tag` uses numbered tags and pouches, never keys).
- Never face-down cards: face-down cards in hand are `shuffled-deck`; portraits here are face-up and pinned.
- Never a sliding peg on the board or beside it (`high-water-peg` is banned in a booking-board room; the rod is the sweep).
- Never text, numerals, or a header; never a calendar page; never slats of different heights (length is the only variable).
- Never glow, beams or light as meaning.

## Where it lives
- Setting: `hotel-booking-board` (this beacon is the setting for intervals / ranges).
- Performer: any cast human at the board — counting focus (brows level, lips slightly pursed, head tilted, eyes on the slats under the hands); sweep instant: one finger on the rod, the other hand holding a key; merge instant: both thumbs pressing two slats into one.
- Implementation props: `board-loose-slat-tray` (the unsorted input, sort first), `cross-empty-slot` (an empty ledge = no bookings).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one wooden hotel booking board on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — sweep instant (rod parked at one groove, two keys off their hooks); merge instant (two overlapping slats on one ledge fused into one longer slat, rod at its start); unsorted tray (a shallow beech tray of jumbled slats below).
[DETAIL] Board 180 by 120 cm, pale beech field #D8B98B, ledges #C4A270, a 4 cm rounded frame #B88F5E, matte. Six horizontal ledges 18 cm apart, 2 cm deep lips; shallow vertical grooves 3 mm wide every 12 cm cut across the whole field. Smooth painted slats 3 cm tall by 2 cm deep in whole 12 cm steps, 12 to 72 cm, teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C; overlapping slats stepped half a slat-height one on the other. One brass rod #B89342, 8 mm, the board's full height, standing in the grooves across all ledges. At each ledge's end a small brass hook with one 8 cm brass key on a round blank leather tag 3 cm across.
[NEGATIVE] No text, no numerals, no header, no characters, no room, no pegboard, no portraits, no calendar lines, no clock, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A small hotel reception with canonical Tya as the only person: the pale-beech booking board wall-mounted on a side wall a person can step up to, six ledges and grooves cut every hand's width across the field, coloured slats lying along the ledges with two overlapping on one ledge, one brass key with a round blank tag hanging from every row-end hook. A plain counter below it, a shallow beech tray of jumbled slats at the door-side end of the counter, no hand on it. One rug underfoot. Nothing else salient: no writing, no pegboard, no clock, no portraits.
[BEACON:booking-board] Canonical Tya alone at the board — exact high ponytail, pink hoodie, white T tee, black trousers, pink sneakers, face and palette from her supplied character sheet: a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — the merge instant, both thumbs pressing the two overlapping slats on one ledge into a single longer slat, the brass rod parked at that merged slat's start. Face: brows level, lips slightly pursed, head tilted, eyes on the slats under the thumbs; weight even, both elbows lifted.
[TONE] Steady craft, warm neutral key light from the doorway raking across at 45°; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond Tya's canonical shirt letter, no glow, no second board.
```

## For the room author
- Reference: `setting: hotel-booking-board` with `[BEACON:booking-board performed by <Human>]`; attach `props: [board-loose-slat-tray]` when the input is unsorted; state the instant (sweep / merge / allocation) in the spec.
- Cast portraits on the slats obey §3.4 rule 5: at most four, silhouette-level likeness, closed-mouth calm, never the starring human of this room or of either hallway neighbour, never in the first-read path.
- Paste block (verbatim): **a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere**
