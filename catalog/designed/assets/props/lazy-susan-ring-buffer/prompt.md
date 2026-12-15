# Lazy Susan ring buffer — `lazy-susan-ring-buffer`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A round wooden turntable on the pantry table with a ring of identical little bins on it, and one fixed wooden stop on the table edge — whichever bin is under the stop is the one being read, and turning the table brings the next bin round.

## What it means in a room
- **Stable meaning:** "A round wooden turntable of identical bins on the pantry table, smooth toothless rim (teeth are gears); one fixed wooden stop on the table edge marks the head (a second stop in a different wood marks the tail for a circular queue); frozen mid-turn with one bin under the head stop — the bin being read; only for circular-buffer / modulo rooms — rotated-array search keeps the straight run and its corner-wrap oddity: a room uses the turntable or the wrap, never both."
- **What the student infers:** "`idx = (head + i) % n`; `tail = (tail + 1) % cap`; full when `(tail + 1) % cap == head`."
- **Reads at thumbnail by:** a flat round disc on a table carrying a ring of identical small open boxes, one small block fixed to the table edge touching the disc's rim — a wheel of bins with one stop; no teeth, no straight run.

## Canonical look — the spec every render must match
- **Turntable:** a round pine disc, 90 cm diameter × 3 cm thick, honey pine **#C9A66B** satin (the pantry's wood), on a hidden central bearing; the rim is smooth, rounded and toothless — never notched, never cogged.
- **Bins:** 8 identical open-topped rectangular bins (canon choice; rooms use 6–8), each 18 × 18 × 15 cm, the same honey pine, standing in a ring on the disc with their open fronts facing outward, equal gaps of 4 cm between them, nothing in the disc's centre.
- **Contents:** each bin holds at most one data item on its floor (a pale-maple block **#E3CFA6**, a numeral tile, a parcel); some bins empty — an empty bin is bare pine, lit like its neighbours (`cross-empty-slot`).
- **Head stop:** one fixed wooden block 8 cm long × 4 cm wide × 6 cm tall, honey pine **#C9A66B**, bolted flat to the table edge at the door side, its inner face touching the disc's rim; the bin centred under it is the one being read.
- **Tail stop (circular queue only):** a second identical block in a visibly different, darker wood — Walnut **#4B3422** — bolted to the table edge some bins further round; the bin under it is where the next item goes in. Never two stops of the same wood.
- **Table:** a round pantry table 110 cm diameter, top 75 cm high, the same honey pine, plain turned legs; the turntable centred on it; the straight bin run is absent when the turntable is the setting's furniture.
- **Frozen mid-turn:** one bin sits squarely under the head stop; no motion blur, no hand on the rim.
- **Scale:** table top at a chibi's hip; bins one-hand size; the whole turntable within an arm's sweep.
- **Deliberately absent:** no teeth or cogs, no crank, no numerals on the disc or bins, no hand on it, no lids, no second turntable, no straight run in the same room.

## States & variants
- `head-only` (default) — one pine stop; 8 bins, one under the stop.
- `head-and-tail` — pine head stop plus walnut tail stop (circular queue); bins between them full, the rest empty.
- `full` — every bin holds an item, the tail bin being the one just before the head.
- Bin count: 8 (default) / 6.

## Never
- Never a toothed or notched rim — teeth are `gear-nest`'s gears; never a crank or handle.
- Never beside a straight `pantry-run` that wraps round a wall corner (the rotated-array search oddity) — a room uses the turntable OR the corner-wrap, never both.
- Never used for a fixed window over a stream — that is `stream-k-trough` (flat, k depressions, on the conveyor); the setting decides.
- Never a size order among the bins' contents (`trophy-shelf`), never a hand on the rim (the read is the stop, not a gesture), never a lid on a bin (lids are the straight run's visited marks, `open-lids-behind`).
- Never the two stops in the same wood; never a third stop.
- Never a plate tower or a shelf of jars on the turntable (`next-cells-plate-tower`, `prefix-vessel-row`).

## Where it lives
Setting `pantry-run` (the array room) — it replaces the straight run as the setting's furniture in circular-buffer / modulo rooms (density free), or nests beside one (+1). Rides under whatever anchor reads the bins — a free-repertory human or `magnifying-glass` in a structure-star room (the lens an inch from the bin under the head stop). Attached props: `cross-empty-slot` (bare bins). A circular queue lives here, never in the ticket hallway (`queue-two-counters-deque` is a deque's two counters, not a ring).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a wooden Lazy Susan of bins on a plain neutral studio ground: (1) three-quarter hero — a round honey-pine turntable on a round pine table, eight identical small open-topped pine bins standing in a ring on the disc with their mouths facing out, a few holding a pale-maple block and some bare, the rim smooth and toothless, one small pine block bolted to the table edge touching the rim with one bin squarely under it; (2) straight-on front view; (3) profile view at table height showing the stop block against the rim; (4) a 200-px thumbnail crop; (5) a strip of states — head stop only, head stop plus a second darker walnut stop further round, and every bin full.
[DETAIL] Disc 90 cm × 3 cm pine #C9A66B, rim rounded; bins 18 × 18 × 15 cm pine, 4 cm gaps; blocks #E3CFA6; head stop 8 × 4 × 6 cm pine; tail stop same size walnut #4B3422; table 110 cm round, top 75 cm.
[NEGATIVE] No words, no characters, no room, no teeth, no crank, no hand on the rim, no lids, no numerals, no straight bin run, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry room, no characters, key light raking from beside and above the doorway. In place of the straight run, a round honey-pine table stands one pace inside the room carrying a round turntable with a ring of eight identical small pine bins facing outward, most holding one pale-maple block; one pine stop block is bolted to the table's door-side edge touching the smooth rim, one bin squarely beneath it. Cream plaster walls, warm-oak floorboards, a plain rug under the table's near edge; nothing else salient.
[DETAIL] Table and disc #C9A66B, bins 18 cm pine, blocks #E3CFA6, stop 8 × 4 × 6 cm pine, rim toothless; walls #EDE3D1, floor #B07F4A.
[NEGATIVE] No characters, no words, no teeth or crank, no straight bin run, no hand, no lids, no second light source.
```

## For the room author
- Spec: `setting: pantry-run`, `props: [lazy-susan-ring-buffer: <n> bins, pine head stop at the door side, bin <i> under it; <walnut tail stop for a circular queue>]`; `notes:` "turntable replaces the straight run — no corner-wrap in this room".
- Prompt `[MODIFIERS]` line: "lazy-susan-ring-buffer: a round pine turntable of identical open bins on the pantry table, smooth toothless rim, one fixed pine stop on the table edge marking the head with one bin under it (a second walnut stop marks the tail), frozen mid-turn — no teeth, no straight run".
- No beacon paste block; density free when it replaces the run, +1 nested beside one.
