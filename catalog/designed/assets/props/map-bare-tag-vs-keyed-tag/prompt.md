# Cabinet tag — set / map / counter — `map-bare-tag-vs-keyed-tag`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A numbered wooden tag hanging on a hook — alone, with a little pouch under it, or stacked in a pile — that shows what kind of list the cabinet keeps.

## What it means in a room
- **Stable meaning:** "On the pegboard: a **SET** hangs the cabinet's numbered tag alone on its hook, nothing under it; a **MAP** hangs a small cloth pouch or fob beneath the tag on a short cord (knots or pebbles ≤4 = the value); a **COUNTER** stacks identical tags on one hook (2–4, the hook may bow — the pile is the count). One of the three per room, stated in the spec. Never a brass key or a round blank tag (both the booking board's); stacked tags live on the map furniture — twins (duplicate detection, §3.3) live in the DATA group."
- **What the student infers:** `seen.add(k)` / `d[k] = v` / `cnt[k] += 1`
- **Reads at thumbnail by:** what hangs under the hook — one flat tag silhouette (set); a tag with a small bulb hanging below it on a cord (map); a thick fanned stack of identical tags on one hook (counter). Silhouette alone, grayscale, profile.

## Canonical look — the spec every render must match
- The tag: the `key-cabinet` sheet's own tag — rectangular pale cream card, 6 cm wide × 9 cm tall, with a lightly rounded corner, pale cream #EFE6CF; one numeral 0–9 in charcoal #2B2B2B, 4 cm tall, centred; hung by a short loop of natural twine (5 cm) over the hook. Every tag in the cabinet is this tag — only the numeral changes.
- The hook: the cabinet's own hook — a small J-hook of dull brass #A8894F, 4 cm tall, carried on the free-standing oak lattice; hooks sit 18 cm apart horizontally and 26 cm apart vertically. The hook is the setting's; this asset is what hangs on it.
- SET state: the tag alone on its hook, nothing beneath, cord loop seated on the hook.
- MAP state: beneath the tag, a short cord (6 cm, natural twine) carries a small grey cloth pouch (#8E8A80), fist-sized, or a plain wooden fob; the VALUE is 1–4 overhand knots tied in that cord above the pouch (canon choice: knots; an open-mouthed pouch showing 1–4 grey pebbles #8C8C88 is the permitted alternative — never both). The pouch hangs 5 cm clear below the tag's bottom edge.
- COUNTER state: 2–4 identical tags (same numeral) hung on ONE hook, their cord loops nested, the tags fanned 10° apart so each edge shows; at 3–4 the hook bows 10° toward the floor. The pile is the count — no numeral says it.
- Scale: the tag sits a little larger than a chibi hand; hung between the lattice's bottom row (46 cm) and top row (150 cm), the worked tag at chest height.
- Deliberately absent: no brass, no key shape, no round tag, no ribbon, no writing, no second numeral, no colour coding of tags.

## States & variants
- `set` — tag alone on its hook.
- `map-k1` … `map-k4` — tag + pouch on a cord with 1, 2, 3 or 4 knots (pebble alternative: `map-p1` … `map-p4`, open pouch, 1–4 pebbles).
- `counter-2`, `counter-3`, `counter-4` — 2, 3 or 4 identical tags on one hook; hook bowed at 3 and 4.
- One of the three forms per room, never mixed on one board.

## Never
- Never a brass key, never a round blank tag — both belong to `booking-board` / `hotel-booking-board` (its keys hang at the board's own row ends).
- Never a value written as a numeral on the pouch or a second tag; value = knots or pebbles, ≤4.
- Never a pouch AND a stack on one hook; never a stack of differently numbered tags.
- Never two identical tags side by side on different hooks to mean "twin" — duplicate detection (twins) lives in the DATA group, not on this furniture.
- Never a cord lashing two unlike objects (`lashed-pair` = tuple) and never tag-to-tag knotting (Two Sum's oddity only).
- Never a bare hook as part of this asset — the empty hook is `bare-hook`.
- Never a glow, never a colour cue for set vs map vs counter.

## Where it lives
- Setting: `key-cabinet` only (the free-standing pegboard of hooks). Never in `hotel-booking-board`, never in `workshop-bench` at full size.
- Rides under `magnifying-glass` (structure-star rooms: the lens an inch from the tag on its one hook) or under the anchor's own hand hanging a tag.
- Attaches with: `bare-hook` (the miss), `cross-empty-slot` (general emptiness law); `lashed-pair` is its neighbour in meaning and must stay distinct.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one wooden cabinet tag on its hook, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. Below, a strip of states: SET — the tag alone; MAP — the same tag with a small linen drawstring pouch hanging 5 cm beneath it on a short jute cord carrying three overhand knots; COUNTER — three identical tags fanned on one hook, the hook bowed 10° toward the floor.
[DETAIL] Tag 6 × 9 cm pale cream card #EFE6CF, one lightly rounded corner; one charcoal #2B2B2B numeral "7", 4 cm tall, centred; 5 cm natural twine loop over a dull-brass #A8894F J-hook, 4 cm tall, on the oak lattice (18 cm × 26 cm grid). Pouch grey cloth #8E8A80, fist-sized. Same tag, same numeral in every state.
[NEGATIVE] No text beyond the single numeral, no characters, no room, no brass, no key, no round tag, no pebbles and knots together, no glow or beams, no extra props, no colour coding.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] An entry-hall key cabinet: a free-standing open lattice of honey-oak slats and dowels carrying a regular grid of identical dull-brass J-hooks, no board behind it, standing on a plain warm-oak floor; cream plaster walls; empty room, no characters.
[SUBJECT] On the lattice, about fifteen pale cream card tags hung one per hook, each with a single charcoal numeral; every tag carries a small grey cloth pouch beneath it on a short knotted twine cord — the MAP form, one to four knots per cord. One tag at chest height catches the raking door-side key light, its pouch swinging a degree off plumb.
[DETAIL] Tags 6 × 9 cm #EFE6CF, numerals #2B2B2B, hooks dull brass #A8894F 18 cm × 26 cm apart, pouches grey cloth #8E8A80, twine loops 5 cm. Calm: lattice, tags, floor, walls — at most seven salient elements.
[NEGATIVE] No people, no brass keys, no round tags, no writing, no glow, no second structure.
```

## For the room author
- Reference: `props: [map-bare-tag-vs-keyed-tag: <set|map|counter>, <where drawn>]` — e.g. `map-bare-tag-vs-keyed-tag: map, the tag under the lens carries a pouch on a two-knot cord`. In the prompt's `[MODIFIERS]` block: "on the pegboard every tag hangs alone (SET)" / "…carries a small linen pouch beneath it on a short cord with ≤4 knots (MAP)" / "…identical tags stacked on one hook, the pile the count (COUNTER)". State the form once in the spec; one form per room.
- Density: free (it is what the cabinet's own hooks carry).
- No §3.6 paste block (props carry none); when it rides under the glass, the beacon block is: `[BEACON:magnifying-glass performed by <HUMAN>] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand`.
