# Gear nest — `gear-nest`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The open works of a real clock or machine where each cog turns a smaller cog just like it, down to one tiny solid cog stamped 1 that turns nothing more.

## What it means in a room
- **Stable meaning:** Pure recursion: smaller gears repeat the same job and the smallest gear is the base case.
- **What the student infers:** `f(n)` calls `f(n-1)` … down to the base case, then unwinds.
- **Reads at thumbnail by:** silhouette alone (class S) — a train of meshed toothed wheels stepping down in size inside an open machine casing, ending in one small solid disc. Survives grayscale and profile (the teeth and the size steps).

## Canonical look — the spec every render must match
- A furniture beacon: **meshed exposed gears inside a real, functioning machine with its panel off** — never on a bench, never touched, never a diagram on a wall.
- **The host (canon choice):** the `gear-machine` setting's own case — a floor-standing dark-oak clock case **#5A3E24**, 220 cm tall, its front panel removed and leaning against the wall beside it; the train visible at chest height through the opening; a pendulum below it, never focal; a drive weight hanging on a plain twisted **steel cable #8A8F94**, 8 mm — cable only, never rope (rope carries its own three reserved meanings: the queue's rope-line, Kruskal's `shortest-rope`, the bike stand's tie-lines) and never chain. Permitted alternates: a lift's winding drum, a printing press, a mill, a music box — always a believable object with a purpose in the room.
- **The train:** Old Brass **#B5893A** wheels with darker recesses **#7E5E25**, on forge-iron arbors **#3A3A3C** (the `gear-machine` sheet's values); **each wheel drives one or two visibly smaller identical wheels** — same shape, half the diameter per level; **three levels deep is the maximum** (a fourth reads as texture); linear nest = one smaller wheel per level; forking nest ≤ 3 levels, **≤ 7 wheels**, all meshed, one turn direction. Canon sheet: a linear nest — 60 cm → 30 cm → 15 cm, then the base disc.
- **The base case:** the smallest wheel is a **solid, toothless disc stamped `1`** (an embossed numeral, the only glyph on the works), 4 cm across (canon), turning nothing further.
- **Meshing:** every wheel touches the wheel it drives; no wheel floats free; you can see which wheel drives which.
- **Turn direction:** frozen on one of the two — the outer wheel driving inward (the call) or the small wheel turning its parent back out (the return); never both.
- **Unmanned:** no hand on the works; when a human is in frame they are a **watcher** — hands still, lids wide, mouth parted, brows high, leaning toward the open works, head craned toward the smallest gear.
- **The memo ledge (when the spec says so):** glass jars stand on the machine's housing ledge **outside** the works, one per gear level, each jar the diameter of its gear (`memo-jars-on-the-works`).
- **Deliberately absent:** no bench, no hands inside, no miniature furniture inside the works, no chain, no label or dial text, no readable text beyond the stamped 1.

## States & variants
- **Linear nest (canon):** one smaller wheel per level — `f(n-1)`.
- **Forking nest:** a wheel meshing two visibly smaller identical wheels, each of those two smaller again; ≤ 3 levels, ≤ 7 wheels, every smallest wheel solid and stamped 1 — `f(n-1) + f(n-2)`, `dfs(left); dfs(right)`.
- **Turn:** call direction (driving inward) · return direction (the small wheel turning its parent back out).
- **Host:** clock case (canon) · lift winding drum · press · mill.
- **Watched:** unmanned (canon) · one watcher in hushed wonder, hands still.

## Never
- Never on a workshop bench with hands inside — that is `open-machine` (`workshop-bench`), which shows miniature structure furniture and **never a gear**; the gear nest is exposed, meshed, unmanned and untouched.
- Never a single gear: recursion is never one cog; more than one cog is always visible.
- Never a gear touching nothing; never four or more levels; never more than seven wheels.
- Never a drive weight on a chain or a rope — chains are `chain-workshop`'s (`re-link`) and rope is reserved for the queue's rope-line, `shortest-rope` and the bike stand's tie-lines; plain steel cable only.
- Never a human hand driving or touching the works; a human is a watcher only.
- Never memo jars inside the works — they stand on the housing ledge outside (`memo-jars-on-the-works`, with `big-head`).
- Never a turntable rim with teeth (`lazy-susan-ring-buffer` is toothless); never a dial with numerals.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `gear-machine` (the room itself, when recursion **is** the structure); nested as gear furniture inside any structure's room (`pantry-run`, `stairwell-landing`, `tiled-floor`) when recursion rides under that structure.
- Rides as: anchor (paradigm rung) for pure recursion; furniture under a `big-head` anchor for top-down memoization.
- Props: `memo-jars-on-the-works` (jars on the housing ledge); the gear-count amendment (a wheel drives one or two smaller wheels — the number of recursive calls per frame).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Object reference sheet on a plain neutral studio ground: inside a real working
clock, lift, or press with its panel off: meshed exposed gears, each driving one or two
visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a
bench — a floor-standing dark-oak clock case 220 cm tall, front panel off and leaning
beside it, the train at chest height. Panels: three-quarter view, front view, profile view, a 200-px thumbnail
crop, and a strip of three states (linear nest; forking nest of seven wheels; the nest
with one glass jar per level on the housing ledge).
[DETAIL] Old brass wheels #B5893A with darker recesses #7E5E25 on forge-iron arbors
#3A3A3C, three levels: 60 cm, 30 cm, 15 cm, each meshed with the next and half its size,
then a 15 cm solid toothless brass disc stamped with a single raised numeral 1; one turn
direction, the outer wheel driving inward; dark-oak case #5A3E24, pendulum below and not
focal, the drive weight hanging on a thin steel cable #8A8F94. Nothing touches the works.
[NEGATIVE] No text except the stamped 1, no characters, no hands, no bench, no chain, no
dial numerals, no miniature furniture inside, no room beyond the case, no glow or beams,
no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm clock room: a tall dark-oak clock case against the far wall, its front
panel off and leaning beside it, a pendulum and a drive weight on a thin steel cable below
the works, neither of them focal.
[BEACON:gear-nest] No characters — this beacon is furniture and the works are never
touched. Inside a real working clock, lift, or press with its
panel off: meshed exposed gears, each driving one or two visibly smaller identical ones,
the smallest solid and stamped 1; untouched, not on a bench — three brass wheels stepping
down in size to the small solid disc, frozen driving inward. The works alone do the
nesting.
[TONE] Hushed wonder, the key light from the doorway falling across the open works; room
otherwise empty; at most seven salient elements. No text beyond the 1, no hands, no chain,
no rope, no glow, no extra props.
```

## For the room author
- Reference: furniture: `[BEACON:gear-nest]` + paste block + the host and the frozen turn direction; with a watcher: `[BEACON:gear-nest performed by <HUMAN>]` + paste block + "hands still, head craned toward the smallest gear".
- Paste block (verbatim): `inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench`
- State linear vs forking and the call/return freeze in the spec; for top-down memo list `props: [memo-jars-on-the-works]` under a `big-head` anchor.
