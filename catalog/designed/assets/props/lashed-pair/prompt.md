# Lashed pair — `lashed-pair`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two different things tied together with one short loose loop of string, so they are picked up and put down as one thing.

## What it means in a room
- **Stable meaning:** "Two visibly DIFFERENT objects lashed together with one short slack knotted loop of cord (shorter than a hand) and handled as one unit — on a shelf slot, in a hand, on a bench; the graded member sets the order; never taut, never on the floor, never on a board; never tag-to-tag (Two Sum's knotted tags stay that room's oddity) and never on a hook (a tag with a pouch on a hook is the map entry — location decides); for a heap of (count, key) the trophy wears a duplicate of its cabinet tag lashed on while the tag on its hook stays hung." Reservation: "a short slack cord lashing two unlike objects off a hook = a tuple."
- **What the student infers:** "`heap.push((key, payload))` — the structure stores a tuple and compares on one member."
- **Reads at thumbnail by:** two unlike silhouettes touching side by side with one small sagging loop bridging them — one lump with a waist — sitting in a slot or a hand; never two of the same shape, never a straight taut line between them.

## Canonical look — the spec every render must match
- **The cord:** one loop of undyed natural jute, 4 mm thick, Jute **#C8B48A**; loop length 14 cm end to end when pulled out (shorter than a hand), closed by one plain reef knot with two 2 cm tails; it passes once round a narrow part of each member (a trophy handle, a block's waist, a tag's twine loop) and hangs with 1–2 cm of visible sag — slack, never taut, never doubled, never a bow or a ribbon.
- **The two members:** always of two different kinds and silhouettes. The **graded member** carries the value and sets the order — a trophy from the heap shelf (Trophy Gold **#D9A83C** cup, Walnut **#4B3422** base, 12–32 cm tall), a pale-maple block **#E3CFA6**, a kraft parcel **#C59A66**; the **payload member** is the smaller, un-graded thing riding along — canon payload: a duplicate key-cabinet tag (6 × 9 cm pale cream card **#EFE6CF**, one charcoal **#2B2B2B** numeral 4 cm tall, its own 5 cm twine loop) — or a second small unlike object (a pebble pouch, a single letter tile).
- **Proportion:** the payload is at most half the graded member's height and hangs at its side or rests against its foot; the pair's joint footprint is still one slot wide.
- **Handled as one:** the pair sits together in one shelf slot, stands together on one bench, or is lifted together by the graded member — the payload swings from the cord, never carried separately.
- **Heap form (count, key):** the trophy in its graded slot with the duplicate tag lashed to one handle; across the room the original tag stays hung on its pegboard hook — two tags, same numeral, one on the hook, one on the trophy.
- **Scale:** one-hand object; the cord loop fits inside a closed fist.
- **Deliberately absent:** no hook under it, no board behind it, no second cord, no knotted tag-to-tag, no text beyond the tag's one numeral, no floor contact.

## States & variants
- `on-shelf` — the pair standing in one trophy-shelf slot, cord sagging between cup handle and tag.
- `in-hand` — lifted by the graded member, the payload swinging 2 cm below, cord slack.
- `on-bench` — standing on a bench or the conveyor's belt as one unit, payload leaning on the graded member's foot.
- Payload variants: duplicate cabinet tag (default) / small unlike object.

## Never
- Never taut, never a straight cord — slack sag is the tell; never a ribbon or bow (ribbons carry no meaning and are cut).
- Never two objects of the same kind lashed — that reads as a duplicate twin, not a tuple.
- Never tag lashed to tag — that silhouette is Two Sum's knotted-tag oddity and nothing else.
- Never on a hook — a tag with a pouch beneath it on a hook is `map-bare-tag-vs-keyed-tag` (the map entry); location decides.
- Never on the floor; never on a board or pegboard (`key-cabinet`, `hotel-booking-board`).
- Never a chain or a clip joining the members (`chain-workshop`, `carabiner-saved-next`); never a basket holding both (`minion-basket`).
- Never confused with `list-link-size-sorted` (links, not cord) or `two-end-vessels`.

## Where it lives
Settings `trophy-shelf` (heap entries — its home), `pantry-run`, `conveyor-slot`, `ticket-hallway` (objects in data-people's hands). Rides under `shelf-rank` on the trophy shelf, or under whichever anchor handles the data. Attached props: the members it lashes — a trophy (setting furniture), a duplicate key-cabinet tag (`map-bare-tag-vs-keyed-tag`'s tag form), a `checker-chip-state` chip when the payload is a grid cell.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a lashed pair on a plain neutral studio ground: (1) three-quarter hero — a two-handled gold trophy cup on a dark walnut base, 22 cm tall, with a small pale cream card tag bearing one charcoal numeral hanging at its side, the two joined by one short slack loop of jute cord tied in a single reef knot round the cup's handle and the tag's twine loop, the cord sagging 2 cm; (2) straight-on front view; (3) profile view showing the tag beside the cup and the cord's sag; (4) a 200-px thumbnail crop; (5) a strip of three placements — the pair in one open oak shelf slot, lifted by the cup with the tag swinging below, standing on a plain beech bench.
[DETAIL] Cord undyed jute #C8B48A, 4 mm, loop 14 cm pulled out, one reef knot with 2 cm tails; cup Trophy Gold #D9A83C, base Walnut #4B3422; tag 6 × 9 cm card #EFE6CF, numeral #2B2B2B 4 cm; payload at most half the cup's height; the pair one slot wide.
[NEGATIVE] No words, no characters, no room, no hook under the pair, no board, no second cord, no taut line, no ribbon or bow, no two identical objects, no tag tied to tag, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The trophy shelf room, no characters, key light raking from beside and above the doorway. A free-standing honey-oak staircase shelf of three open slots climbs toward the light, gold trophies in a strict size ramp with the tallest in the top slot, a galvanised bin on the floor under the top slot's lip. In the middle slot the trophy wears a small cream numbered card tag lashed to one handle by a short slack loop of jute cord; on the near side wall a free-standing pegboard of hooks hangs identical numbered tags, the matching numeral still on its own hook. A plain rug under the shelf's near end; cream plaster walls, warm-oak floor; nothing else salient.
[DETAIL] Shelf oak #C4884A, trophies #D9A83C on #4B3422, bin #9A9FA3, cord jute #C8B48A sagging, tag #EFE6CF with one charcoal numeral.
[NEGATIVE] No characters, no words, no taut cord, no pair on a hook or on the floor, no second light source.
```

## For the room author
- Spec: `props: [lashed-pair: <graded member> lashed to <payload> with one short slack jute loop, <in slot n / in the performer's hand / on the bench>]`; for a heap of (count, key) add "duplicate cabinet tag lashed to the trophy; the original stays hung on its hook".
- Prompt `[MODIFIERS]` line: "lashed-pair: two unlike objects tied by one short slack knotted loop of jute cord, handled as one unit; the graded member sets the order — not on a hook, not on the floor, never tag-to-tag".
- No beacon paste block (not a beacon); density free — part of the staged DATA.
