# Entry-hall key cabinet — `key-cabinet`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A free-standing open rack of many identical little hooks in neat rows, each hook holding one numbered tag, so any tag is found at once by going straight to its hook.

## What it means in a room
- **Stable meaning:** "Hash map / set — a free-standing pegboard grid of many identical hooks hung with numbered tags, no board behind it, no bars — each key has exactly one hook, found instantly; a free-standing pegboard always means the key cabinet."
- **What the student infers:** "`seen.add(k)` / `d[k] = v` / `cnt[k] += 1`" — a SET hangs the tag alone, a MAP hangs a pouch beneath the tag, a COUNTER stacks identical tags on one hook (`map-bare-tag-vs-keyed-tag`); "`if x not in d: d[x] = …` — check, then insert" — a bare hook among hung ones is a miss (`bare-hook`); the hash map's `O(1)` hook is the structure-star detail under the `magnifying-glass`.
- **Reads at thumbnail by:** a see-through rectangular grid of small identical hooks with small rectangular tags hanging in rows, standing free on the floor on its own feet — a regular dot-grid with nothing solid behind it; one bare hook reads as a hole in the grid.

## Canonical look — the spec every render must match
- **Form (canon choice for "pegboard, no board behind it"):** a free-standing open lattice — a rectangular frame of honey-oak #C9A66B slats, 120 cm wide × 160 cm tall, standing on two plain oak feet; inside the frame a grid of slim vertical oak dowels (2 cm) carrying the hooks; the room is visible through every gap. No solid panel, no shelf, no ledge, no horizontal bar or rail between hooks (ledges and a key hook per row end belong to the `booking-board`).
- **Hooks:** identical small J-hooks, dull brass #A8894F, 4 cm tall, in a regular grid of 6 columns × 5 rows = 30 hooks (canon), 18 cm apart horizontally, 26 cm apart vertically; the top row at 150 cm (eye height for an adult-frame chibi), the bottom row at 46 cm; every hook the same, no hook larger or marked.
- **Tags:** rectangular, 6 × 9 cm, pale cream card #EFE6CF with a lightly rounded corner, hung by a short loop of natural twine (5 cm) over the hook; each tag carries one numeral 0–9 in charcoal #2B2B2B, 4 cm tall, centred — numerals are the only text; tags never carry words, never a round blank tag, never a brass key.
- **SET state (default):** one numbered tag alone on a hook, nothing under it.
- **MAP state:** beneath the tag, on a short cord 6 cm long, a small grey cloth pouch (fist-sized, #8E8A80) or a plain wooden fob; the value is countable — ≤4 knots in the cord or ≤4 pebbles visible in the pouch; never a brass key.
- **COUNTER state:** 2–4 identical tags stacked on one hook; the hook may bow slightly; the pile is the count.
- **Bare hook:** an empty hook among hung ones, lit and textured like its neighbours — a miss; never darkened, never static.
- **Occupancy:** on the reference sheet two thirds of the hooks carry tags, the rest bare, so both states show. In a room, hooks around the working hook hang as normal.
- **Where it stands:** free-standing on the floor one pace inside the room, within the anchor's reach, its face turned to the door-side light; an entry-hall locus — cream plaster #EDE3D1, warm-oak floor #B07F4A, plain skirting.
- **Deliberately absent:** no board, no mirror, no shelf, no ledge, no bars, no brass keys, no round blank tags, no chains, no labels, no numbers on the hooks themselves, no glow.

## States & variants
- **SET** — tags alone (default); one per room, stated in the spec.
- **MAP** — pouch or fob on a short cord beneath each hung tag, ≤4 knots or pebbles.
- **COUNTER** — identical tags stacked 2–4 deep on a hook.
- **Bare hook** among hung ones (`bare-hook` / `cross-empty-slot`) — a miss before insert, or a pure lookup miss.
- **Under the magnifying glass** — a dinner-plate-sized lens an inch from a tag hanging on its one hook (structure-star).
- **Twin tags** — two unmistakably identical tags among distinct ones, in the DATA group (duplicate detection), never stacked on the map furniture.

## Never
- Never a board, ledge, groove, slat or brass rod — those are the `booking-board` (intervals); a free-standing pegboard never appears in an intervals room, and the booking board's keys hang from its own row ends, not from a pegboard.
- Never a brass key or a round blank tag on a hook (both the booking board's).
- Never a pouch knotted tag-to-tag — that is Two Sum's oddity; never two unlike objects lashed on a hook (`lashed-pair` lives off the hook — a pouch under a tag on a hook is the map entry; location decides).
- Never chains or rings on the hooks (`chain-workshop`, `dummy-ring`); never a hook on a ceiling.
- Never an empty hook darkened, roped, boarded, static or glowing — emptiness is the bare hook.
- Never a pile of tags in the DATA group standing in for a counter; never the pegboard wall-mounted with a panel behind it.
- Never confused with `pantry-run` (bins, no hooks), `trophy-shelf` (size-ordered slots), `nesting-drawers`, or `bench-slot-lever-lip`'s miniature hook row inside the `workshop-bench` machine (that one is miniature and inside a panel, never free-standing).
- Never a label, word or room name on the cabinet; numerals on tags only.

## Where it lives
- Setting for every **Hash map / set** room (the entry hall on the walk).
- Beacons that ride in it: `magnifying-glass` (structure-star, lens on a tag on its hook), `sliding-window` performers hanging tags (the tag from the cabinet in the window performer's hand, nesting rule), top-down `big-head` with the cabinet as a memo keyed by tag, `looping-footprints`; the `height-lineup` may stand beside it as data.
- Props that attach: `map-bare-tag-vs-keyed-tag`, `bare-hook`, `cross-empty-slot`, `lashed-pair` (off the hook — a trophy wearing a duplicate cabinet tag), `checker-chip-state` (a chip hung as a tag).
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

[SUBJECT] Asset reference sheet, not a room: a free-standing open honey-oak lattice rack on two feet, 120 cm wide by 160 cm tall, carrying a regular grid of thirty identical small dull-brass J-hooks, six across by five down, about two thirds hung with small cream rectangular tags on short twine loops, each tag bearing one numeral, the rest of the hooks bare; the studio ground visible through every gap. Four views: three-quarter hero, straight-on front, side profile showing how thin and open it is, and a 200-px thumbnail crop. Below, a state strip of one hook each: a tag alone; a tag with a small grey cloth pouch on a short cord beneath it showing three knots; three identical tags stacked on one hook bowing it; a bare hook between two hung ones.

[DETAIL] Frame and dowels oak #C9A66B satin; hooks brass #A8894F, 4 cm; tags 6 × 9 cm card #EFE6CF with one charcoal numeral; pouch #8E8A80; no board behind, no shelf, no ledge; neutral ground, house key light from high left front.

[NEGATIVE] No words or labels; no characters or hands; no room, rug or picture; no solid panel, ledges, grooves, brass rod, brass keys or round blank tags; no chains or rings; no glow, static or darkened hooks; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm entry hall, a free-standing open oak lattice rack of thirty identical brass hooks standing one pace inside the room on its two feet, its face turned toward the doorway light, most hooks hung with small cream numbered tags on twine loops, tags alone on their hooks, one bare hook among them, the cream plaster wall visible through the rack's open gaps; warm-oak floorboards; a soft green rug with one border stripe partly under the rack's feet, one full edge clear; one small plain-framed landscape of a flat garden path with a single step on the side wall; the house key light from beside and above the doorway raking across the tags at 45°, each tag casting a short shadow; nothing else.

[NEGATIVE] No people, no magnifying glass, no board or shelves, no keys, no pouches, no glow.

## For the room author
- Reference as `setting: key-cabinet`; the spec states one of `set | map | counter` and the `[SETTING]` sentence names it: "entry-hall key cabinet: a free-standing open grid of identical brass hooks hung with numbered tags (SET: tags alone)". Attach props by id, e.g. `props: [map-bare-tag-vs-keyed-tag, bare-hook]`. A structure-star room anchors `[BEACON:magnifying-glass performed by …]` at the cabinet. No §3.6 paste block exists for a setting.
