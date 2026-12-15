# Compositor's bench — `compositor-bench`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A long wooden workbench with a groove along its top holding a row of small square letter tiles, one letter each, like a printer's bench for setting words.

## What it means in a room
- **Stable meaning:** "String — a long tile rail holding single-letter tiles in one row (Buffer's home turf — he owns strings); word ends are blank, slightly lower spacer tiles he steps over; a character-indexed count is a flat wooden type case of fixed compartments lying on the bench; output is a flat tray of set tiles — any shorter second rail is Buffer's pattern rail, never output."
- **What the student infers:** the string is the rail, one character per tile; "`s.split(' ')` / `if not c.isalnum(): continue`" (`spacer-blanks`); "`cnt[ord(c) - 97] += 1` — every slot pre-allocated, indexed by the letter" (`string-type-case`); "`res = []; … res.append(x); return res`" on the flat output tray (`output-bench`); a short second rail slid under the long one = the pattern, its shove = the failure function in one move.
- **Reads at thumbnail by:** one long low bench with a single straight row of small square tiles along its top edge, the row receding toward the light — a dotted line of equal squares; the lower spacer tiles read as notches in that line.

## Canonical look — the spec every render must match
- **Bench:** a long plain workbench, 240 cm long (reference; rooms may run it to the far wall), 60 cm deep, top 95 cm above the floor, solid square legs; dark walnut #5C4033, oiled matte, slight wear on the front edge; no drawers, no vice, no tools.
- **Tile rail:** one straight shallow groove cut along the bench top 8 cm in from the front edge, 6 cm wide, 1 cm deep, running the whole length; tiles sit in it in one row, touching, nothing between them; the rail's near end is at the door end of the bench, so the string reads door → light.
- **Letter tiles:** square, 5 × 5 cm, 1.2 cm thick, bone white #F2EBDC matte, one single letter per tile in ink black #1E1E1E, plain sans, 3 cm tall, centred; corners lightly rounded; every tile identical except its letter. The asset reference sheet uses upper-case letters; a problem room showing a literal example preserves that example's case consistently across every tile. Reference sheet shows 9 tiles. Identical letters are identical tiles (same chip, same colour) so duplicates read without reading.
- **Spacer tiles (`spacer-blanks`):** same footprint, blank, dove grey #BFB8AA, 0.6 cm thick — they sit visibly lower than the letter tiles in the same rail, one per word end; never a different shape.
- **Output tray:** a flat plain rectangular wooden tray, 40 × 25 cm, 2 cm rim, same walnut, resting flat on the bench top at the light end behind the rail; set tiles lie in it in arrival order. It is the only output surface.
- **Type case (`string-type-case`, optional):** a flat shallow wooden tray, 86 × 15 cm, 3 cm deep, walnut, divided into a fixed grid of identical compartments (canon: 26, in 2 rows of 13, each 6 × 6 cm — a hand's clearance round a 5 cm tile), lying flat on the bench beside the rail; identical tiles stacked in some compartments (taller stack = more), most visibly empty, every compartment present whether filled or not; never free-standing, no hooks, no tags, no nesting, no levers.
- **Pattern rail (Buffer's, optional):** a short loose rail, a 60 cm length of the same grooved walnut, held under the long rail and slid along it; it holds a shorter row of tiles; never set down as output.
- **Room:** cream plaster walls #EDE3D1, warm-oak floorboards #B07F4A; the bench stands along one side wall, long axis door → light; Buffer's tile footprints (small square prints) may dot the bench top behind him.
- **Deliberately absent:** no second long rail; no upright frame unless `sliding-window` fires; no glass, no lamps on the bench, no drawers, no letters painted on the bench, no bins, no hooks.

## States & variants
- **Bare rail** — the row of letter tiles alone (reference state).
- **With spacer blanks** — lower grey blanks at word ends (`spacer-blanks`); Valid Palindrome's flat punctuation tiles are this form.
- **With the type case** lying on the bench (`string-type-case`), some compartments stacked, most empty.
- **With the output tray** holding set tiles in arrival order (`output-bench`).
- **With Buffer's short pattern rail** held under the long rail (matching).
- **With one real sliding window** — a glassless wooden frame as tall as a tile spanning 3–5 tiles standing upright on the rail (`sliding-window`), or two one-tile frames on two parallel rails (`two-windows`) — the only case with two rails, both long and parallel, neither a pattern rail.
- **Two Buffers at opposite ends** of one rail (palindrome) — an owner staging, not a setting change.

## Never
- Never a shorter second rail as output — any shorter second rail is Buffer's pattern rail; output is always the flat tray.
- Never words readable as words for meaning: letters are flavour; the idea must survive swapping them for abstract symbols — duplicates are identical tiles, a matched path is a lit or flipped trail.
- Never a basket for output (`minion-basket`), never a bin run (`pantry-run`), never hooks or tags (`key-cabinet`), never a stacked tower of tiles (`plate-tower`), never drawers (`nesting-drawers`).
- Never a free-standing compartment rack: the type case lies flat on the bench; the pantry's bucket rack is `pigeonhole-bucket-rack` — the setting decides.
- Never a glazed or wall-mounted window — a window here is only the glassless `sliding-window` frame; never `long-arms` and a frame in one room.
- Never a tile that glows or is static-textured; never chalk on the bench (`chalk-pair` is math, Badger owns the X).
- Never lowercase text blocks, numerals in the rail as words, or more than one letter per tile.

## Where it lives
- Setting for every **String** room; Buffer is in every string room (owner), so the bench is Buffer's home turf.
- Beacons that ride in it: `sliding-window`, `two-windows` (two parallel rails), bottom-up `big-head` (retained string-DP table over the rail; waist-down 3:1, canon head), `greedy-grab`, `shuffled-deck`, `magnifying-glass`; two Buffers replace `long-arms` for string two-pointers.
- Props that attach: `spacer-blanks`, `string-type-case`, `output-bench` (the flat tray), `under-arm-temp`, `adjacent-hands`, `high-water-peg` (object best: the longest tile run on a stool), `cross-empty-slot`.
- Channels in every room: `difficulty-rug`, `climb-picture`, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a long dark-walnut compositor's workbench on a plain neutral studio ground, one shallow groove along its top holding a single row of nine bone-white square letter tiles. Four views: three-quarter hero, straight-on front, side profile, and a 200-px thumbnail crop of the tile row. Below, a state strip: bare rail; rail with two lower grey blank spacer tiles at word ends; the flat type-case tray of twenty-six identical compartments lying beside the rail with tiles stacked in a few; the flat output tray at the far end holding set tiles; a short loose pattern rail held beneath the long rail.

[DETAIL] Bench 240 × 60 cm, top 95 cm high, square legs, oiled walnut #5C4033; groove 6 cm wide, 1 cm deep, 8 cm from the front edge; tiles 5 × 5 × 1.2 cm, bone white #F2EBDC, one black upper-case letter each; spacers same footprint, dove grey #BFB8AA, 0.6 cm thick, visibly lower; trays plain walnut, flat; house key light from high left front.

[NEGATIVE] No words that read as words, no labels; no characters or hands; no room, rug or picture; no second long rail; no glazed window; no drawers, tools, lamps, bins, hooks, baskets or chains; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a quiet compositor's room, one long dark-walnut workbench along the side wall running from the door end toward the far wall, a single row of bone-white square letter tiles seated in the groove along its top, two lower grey blank spacers marking word ends, a flat walnut output tray at the far end holding three set tiles; cream plaster walls, warm-oak floorboards; a soft green rug with one border stripe partly under the bench, one full edge clear; one small plain-framed landscape of a straight stair run on the opposite wall; the house key light from beside and above the doorway raking across the tile row at 45°; nothing else.

[NEGATIVE] No people, no tortoise, no readable words, no second rail, no window frame, no glow.

## For the room author
- Reference as `setting: compositor-bench`; `[SETTING]` sentence: "compositor's bench: one long walnut rail of single-letter tiles door → light, lower grey blanks at word ends". Attach props by id, e.g. `props: [spacer-blanks, string-type-case]`, `props: [output-bench]` for the flat tray. Buffer anchors as `[OWNER:BUFFER]` (or `[OWNER:BUFFER ×2]`); a window is `[BEACON:sliding-window performed by …]`. No §3.6 paste block exists for a setting.
