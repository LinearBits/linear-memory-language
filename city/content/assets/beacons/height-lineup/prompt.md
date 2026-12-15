# Height lineup — `height-lineup`
> Family: beacons · Grammar v2.2 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A grounded row of two or three different canonical Big O City cast humans whose screen
order is binding: the rightmost person is shortest and every person is taller moving left,
so right-to-left reads small to large without numerals.

## What it means in a room
- **Stable meaning:** Greater value — a data cue, not a technique: it stages comparisons
- **What the student infers:** the values themselves; heights are the array
- **Reads at thumbnail by:** silhouette — one straight row of distinct canonical cast
humans stepping up clearly in height, nameable as "a row of people by height" at 200 px,
in grayscale, from the side. It is staging (one DATA group), never an anchor; identity
never carries the value.

## Canonical look — the spec every render must match
- Count: **2–3 different canonical cast humans**; the sheet's hero uses Tya, Dex and Ness
in that order from shortest to tallest. A `taller-arrival` state may add one different
canonical arrival, for four humans total only in that state.
- Each lineup member keeps the exact canonical face, hair, costume, accessories, body
frame and palette from the cast reference. Identities never repeat inside one lineup and
are retrieval anchors only; no costume, hair or face is neutralized to make the people
uniform.
- Heights are the values: each adjacent step is at least one head and remains obvious at
thumbnail; **the shortest is never below the tallest's shoulder**. Cast identity and
costume carry no numeric meaning.
- Arrangement: **one straight grounded row**, shoulder to shoulder with a hand's width between, feet on the floor, no platform, no rope, no numbers on the figures. **The rightmost figure is shortest; each adjacent figure is taller moving left; the leftmost is tallest.** Do not mirror or reverse this binding Sorting cue.
- Posture (the only thing a figure carries): **waiting in order** — brows level, hands hanging at the sides, weight even, facing the front of the row. When `taller-arrival` fires, the figures at the exposed near end hold the **step-aside**: a half-pace sideways out of the line, a half-turn away, shoulders down, lids down, mouth flat, weight on the outside foot.
- It is data: the whole lineup costs one DATA group. The canonical humans carry no
technique and no extra action; only relative height and posture carry meaning.
- Deliberately absent: no generic stand-in, anonymous child or adult, grey mannequin,
duplicate identity, prop in hand, rope-line, shelf, or numeral.

## States & variants
- Count — 2 or 3 (sheet default: 3).
- All waiting (default).
- Exposed-end figures stepped aside (1 or 2 yielded) — only under `taller-arrival`.
- Direction — binding screen order: shortest at far right, ascending toward tallest at far left.

## Never
- Never a generic person, anonymous child or adult, grey mannequin, blank silhouette, or
duplicate canonical identity inside the row.
- Never people on a shelf and never objects in the row — objects in size order on a shelf are `shelf-rank` / the `trophy-shelf`.
- Never piles of goods — piles are the frequency-counting modifier, never people.
- Never a rope in front of the row — the same plain figures standing behind a rope in arrival order are the `ticket-hallway` queue, not a height lineup.
- Never more than three lineup members, or four total when one different
`taller-arrival` performer is present; never two rows; never a shortest figure below the
tallest's shoulder.
- Never mirror, reverse or randomize the lineup in a Sorting room: rightmost is shortest
and leftmost is tallest.
- Never alter canonical hair, hats, badges, costumes or palettes; never static texture or glow.

## Where it lives
- Setting: stands on the open floor of the room that delivers the values — the `pantry-run` (array) or the `conveyor-slot` (stream) — never in the `plate-tower` room (a monotonic stack is not the plate tower) and never on the `ticket-hallway` rope-line.
- Performer: none. This is a data cue, not a technique — the canonical lineup is staged
data, never performed; a different canonical human arriving at the row's exposed end is
`taller-arrival`'s performer, not this cue's.
- Rides under: `taller-arrival` (its performer strides in at the exposed end); any comparison beacon may read it as data.
- Implementation props: `high-water-peg` (a sliding peg on a wall post beside the row at the best height passed).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a height lineup on a plain neutral studio ground: canonical
Ness, Dex and Tya from left to right, so Tya is shortest at far right and the lineup grows
taller moving left to Ness; exact face, hair, costume
and palette. Panels show three-quarter hero, front, profile, thumbnail, a two-person
variant, all waiting, and one `taller-arrival` state where canonical H approaches the
exposed end while Tya, Dex and Ness step half a pace aside.
[DETAIL] Every canonical identity appears once per panel. Adjacent height steps are at
least one head; the shortest stays at or above the tallest's shoulder; hands at sides,
weight even, a hand's width between people. H appears only in the arrival state.
[NEGATIVE] No text or numerals, generic person, anonymous child or adult, grey mannequin,
duplicate identity, altered costume, rope, shelf, platform, room, prop, glow, beam, or
second meaning object.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry room, no performer — this cue is staged data: one long run of identical
unnumbered wooden bins along a side wall, key light raking at 45°, deep focus. On the open
floor canonical Ness, Dex and Tya from left to right, exact face, hair, costume and palette,
stand once each in one straight grounded row, shortest at far right and taller moving left,
all waiting: brows level, hands
at sides, weight even, a hand's width apart. Beside the row a plain wall post with one
sliding peg at the tallest head height. Nothing else.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No generic or anonymous people, grey mannequins, duplicate identity, altered
canonical costume, text, numerals, rope, shelf, second light, glow, or extra props.
```

## For the room author
- Reference: `data: height-lineup` (one DATA group, 2–3 different canonical humans) ·
`props: [high-water-peg]` · under `[BEACON:taller-arrival performed by <HUMAN>]` when an
arrival fires.
- Paste block (verbatim): `two or three different canonical cast humans, each identity
used once with exact face, hair, costume and palette, in one straight grounded row;
rightmost shortest, each figure taller moving left, leftmost tallest; no numerals; identity
carries no value`.
- State each lineup member by posture only: waiting in order, or step-aside at the exposed
end; no second action or identity-based value.
