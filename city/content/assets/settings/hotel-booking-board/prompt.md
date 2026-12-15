# Hotel booking board — `hotel-booking-board`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A plain wooden wall board with shelf-like rows and thin up-and-down grooves, where coloured sticks lie along the rows to show who has booked which room on which days, a sliding brass rod marks today, and every row has its own key on a hook at the end.

## What it means in a room
- **Stable meaning:** Intervals / ranges — "a plain wooden board of ledges (rooms or resources) and shallow vertical grooves (days); bookings are smooth coloured slats lying along a ledge, overlapping in a row's timeline; cast portraits ride the slats as small pinned cards; each row ends in its own key hook at the board's edge (never a pegboard); a vertical brass rod — the current-day divider — slides in the grooves; no writing anywhere. Merging = two overlapping slats fused into one longer slat." It is the `booking-board` beacon's furniture; it replaces the calendar wall.
- **What the student infers:** sort by start; sweep a line across; count what crosses it (keys out = rooms in use); merge when `start <= current_end`. `intervals.sort()` first, then the sweep or merge on the sorted run.
- **Reads at thumbnail by:** a rectangular board of horizontal ledges crossed by a fine vertical groove texture, short horizontal bars of unlike length lying along the ledges, one vertical rod cutting across, a key silhouette at each row's end.

## Canonical look — the spec every render must match
- **Board:** a plain wall-mounted rectangle of pale beech, 180 cm wide × 120 cm tall, bottom edge 90 cm above the floor; a 4 cm rounded frame; no header strip, no title bar.
- **Ledges (rows = rooms / resources):** 6 horizontal ledges (canon choice), 2 cm deep lips, spaced 18 cm apart; each ledge a shade darker than the field.
- **Grooves (columns = days):** shallow vertical grooves 3 mm wide cut across the whole field every 12 cm — 14 grooves; they do not carry numbers.
- **Slats (bookings):** smooth painted wooden slats 3 cm tall × 2 cm deep, lengths in whole multiples of the 12 cm groove pitch (1–6 pitches); they lie along a ledge, butted or overlapping where bookings overlap (an overlapping slat sits on top, half a slat-height higher). Fixed palette (canon choice): Teal **#3E8E8A**, Coral **#D9715A**, Mustard **#D8A640**, Plum **#8A5A8C**; colour is identity, never meaning; no writing, no numbers on slats.
- **Divider:** one vertical brass rod, 8 mm diameter, the board's full height, riding in the grooves — Brass **#B89342**; it parks in any groove.
- **Key hooks and keys:** one small brass hook at the end of every ledge, part of the board's frame; on it one real brass door key, 8 cm, with a round blank tag 3 cm; a key out (in a hand, on the rod) = that room in use.
- **Portraits:** cast faces as small round pinned cards, 4 cm, face up on their slats, one pin each — cards, never frames.
- **Merged slat:** two overlapping slats fused into one longer slat of one colour, no seam.
- **Wood colour:** field Beech **#D8B98B**, ledges **#C4A270**, frame **#B88F5E**; satin, no varnish shine.
- **Input tray (`board-loose-slat-tray`):** a shallow beech tray 40 × 30 × 4 cm of jumbled slats at the door-side depth station, no hand on it; the board beyond already holds its slats in order.
- **How it sits:** on a wall a person can step up to and touch; nothing else hangs on that wall.
- **Deliberately absent:** no numbers, letters, dates, header, calendar grid, clock; no pegboard; no second rod; no magnets or pins except the portrait pins.

## States & variants
- **calm board:** slats laid in order along the ledges, rod parked at one groove, all keys hung.
- **sweep instant:** rod parked mid-board; keys of rows whose slats cross the rod lifted off their hooks (in a hand in the room); the count of keys out = rooms in use.
- **merge instant:** two overlapping slats on one ledge being pressed into one longer slat, the rod parked at the merged slat's start.
- **overlap stack:** two or three slats overlapping on one ledge, each higher slat half a height up.
- **loose tray (`board-loose-slat-tray`):** the jumbled tray at the door side, one empty place on it matching the last slat laid.
- **portraits-on:** round pinned cast cards riding slats.

## Never
- Never a pegboard of many identical hooks with tags — that is `key-cabinet` (hash map); the board's keys hang only from its own row ends, and the entry-hall pegboard never appears in an intervals room.
- Never a calendar wall, a grid with numbers, a header, dates or names — no writing anywhere; the rod is the only "today".
- Never face-down cards — portraits are face-up pinned cards on slats; a face-down fanned deck is `shuffled-deck`.
- Never framed portraits — one framed picture per room and it is `climb-picture`.
- Never the tile rail of `compositor-bench` (slats are smooth, lettered tiles are not), never the bins of `pantry-run`.
- Never a glassless frame standing on it (`sliding-window`) or long arms across it; the rod slides in grooves and is brass, not wood.
- Never a second rod, never glow on the rod or slats.

## Where it lives
- Setting for every intervals / ranges room (`setting: hotel-booking-board`); `[BEACON:booking-board performed by <human>]` is the only beacon that works it (sweep, overlap count, merge, room allocation).
- Implementation props that attach: `board-loose-slat-tray` (unsorted input, `sort` first). `lashed-pair` and hooks never touch it.
- Channels in every room: `difficulty-rug`, `climb-picture`, `trap-door` when specified; they live in the room as usual and the board itself carries none of them.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SUBJECT] Asset reference sheet of the hotel booking board: a plain pale beech wall board 180 by 120 cm with six horizontal ledges and fine shallow vertical grooves every 12 cm, smooth coloured wooden slats of unlike lengths lying along the ledges with two overlapping on one ledge, one vertical brass rod standing in a groove, one small brass hook at the end of every ledge holding a brass key with a round blank tag. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view, side profile view showing ledge lips and slat depth, a 200-px thumbnail crop; a state strip — calm board; two overlapping slats fused into one longer slat with the rod at its start; the shallow tray of jumbled loose slats beside the board; round pinned portrait cards riding slats.
[DETAIL] Field #D8B98B, ledges #C4A270, frame #B88F5E; slats 3 cm tall, teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C; brass rod 8 mm #B89342; keys 8 cm, tags 3 cm blank.
[NEGATIVE] No text, numbers, dates or header, no pegboard, no characters, no hands, no room, no second rod, no frames, no glow, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty intervals room, no characters. A warm-neutral hotel back-office wall: the pale beech booking board mounted at chest height, six ledges holding coloured slats in order, two slats overlapping on one ledge, the brass rod parked a third of the way across, one brass key hung on its hook at every row end, none out (the calm board); at the door-side near edge a shallow tray of jumbled slats on a small stand, no hand near it. A plain amber rug with two border stripes on the floor, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the ledges at 45°, deep focus, calm, at most six salient elements.
[NEGATIVE] No people, no writing or numbers, no pegboard, no calendar, no second rod, no extra furniture, no glow.

## For the room author
- Spec: `setting: hotel-booking-board`; anchor `[BEACON:booking-board performed by <human>]`; `props: [board-loose-slat-tray]` when the input is unsorted.
- `booking-board` paste block (verbatim): "a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere".
- Sweep instant: one finger on the divider, the other hand holding a key. Merge instant: both thumbs pressing two overlapping slats into one longer slat, the divider parked at the merged slat's start.
