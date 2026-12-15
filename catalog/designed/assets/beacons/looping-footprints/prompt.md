# Looping footprints — `looping-footprints`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
One person's footprints go round in a closed ring on the floor, and the person is standing on the ring, stopped, looking down because their newest footprint has landed right inside one of their own old ones.

## What it means in a room
- **Stable meaning:** Cycle detection by a visited set: you have been here before.
- **What the student infers:** `if node in seen: return True`; `seen.add(node)`.
- **Reads at thumbnail by:** its setting (D-class) — a closed ring of prints on a plain floor with one stopped body on it, head down. Grayscale: the ring reads as a dark loop; profile: the stopped mid-stride body, head dropped.

## Canonical look — the spec every render must match
- **The prints.** Boot prints of one walker — one sole pattern, one size (a chibi boot, 22 cm long). Matte dust-grey scuffs on a plain floor, **#8F877B** on a pale floor (canon choice); they are marks left by walking (dust, damp), never paint, never chalk.
- **The ring.** A closed loop 2 m across (canon choice), 10–14 prints, all the same stride length (one stride ≈ 45 cm), all pointing the same way round the ring. The ring closes: the prints meet themselves.
- **The hit.** The freshest print — darker and sharper than the rest — lands **inside** an older, fainter print, the two overlapping exactly where the ring closes. Only one such overlap.
- **The performer.** Canonical Ness by default — exact long dark curls, black jacket, gold badge, lean teen frame, face and palette from her supplied character sheet; room specs may recast to another canonical human except Buffer for variety. She is **stopped on the ring**, mid-stride, the front boot on the overlapping print. Face and body: been here before — head down at the old print under the boot, brows up, mouth slightly open, weight caught on the back foot.
- **Count.** One walker, one ring, one stride length.
- **Floor.** Plain floor (stone, wood, or tile) with nothing in the ring. The ring may lie around the room's data furniture only if the prints stay the focal shape.
- **Deliberately absent.** No second set of prints, no out-and-back pair, no chalk, no arrows, no glow, no text.

## States & variants
- **closing (default)** — the fresh print landing inside an older one, the body stopped on it.
- **ring alone (sheet aid)** — the closed ring without the body, for the floor reference.
- none further; stride and direction never vary within a ring.

## Never
- Never two walkers or two stride lengths — that is `two-walkers` (Floyd).
- Never a straight out-and-back pair of prints with a figure walking back — that is `sad-return`.
- Never a visited trail without a body stopped ON the ring — prints alone are the visited modifier, not this beacon.
- Never chalk, paint, tape or arrows for the ring; never prints that are a brand or a logo.
- Never Buffer as the walker (he certifies strings only); never a lamp, window frame, chain, or any other beacon's prop in the same shot.
- Never an open spiral or a figure-eight: the ring closes once.

## Where it lives
- Setting: any setting with a plain walkable floor — `detective-corkboard` (graph cycle), `pantry-run` (a cycle in an index array), `tiled-floor`, `lantern-corridors` hub. It anchors only where the setting's silhouette names the structure.
- Performer: any cast human except Buffer.
- Implementation props: `corkboard-photo-flip` (visited photos on the corkboard when the graph is the setting), `cross-empty-slot` (the unvisited bare slot).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a closed ring of one walker's boot prints on a plain neutral studio floor: three-quarter view, straight top-front view, low side profile, a 200-px thumbnail crop, and a strip of two states — the ring alone; the ring with the freshest print landing inside the oldest print where the loop closes. A pair of empty canon chibi boots stands on that overlapping print in the second state, toe of the front boot on it, no body.
[DETAIL] Ring 2 m across, twelve prints, one sole pattern, one boot size 22 cm, one stride 45 cm, all pointing the same way round. Prints are matte dust-grey scuffs #8F877B on a pale floor, the newest darker and sharper, the oldest faintest. Exactly one overlap, the fresh print inside the old one.
[NEGATIVE] No text, no characters, no room, no second set of prints, no out-and-back trail, no chalk, no paint, no arrows, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The detective case room: a corkboard of photos joined by taut string on the far wall, a plain desk below it, a plain wooden floor. On the open floor mid-room, a closed ring of one walker's dust-grey boot prints, 2 m across, twelve prints one stride apart all circling the same way, the freshest print dark and sharp landing inside the faintest print where the ring closes. One rug at the side wall, partly under the desk. Nothing else salient: no second trail, no chalk.
[BEACON:looping-footprints] Canonical Ness alone — exact long dark curls, black jacket, gold badge, lean teen frame, face and palette from her supplied character sheet: a closed ring of one walker's footprints on the floor, Ness stopped on it, the fresh print landing inside an older one — front boot on the overlapping print, head down at it, brows up, mouth slightly open, weight caught on the back foot.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°, the prints casting faint relief; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no second trail, no chalk, no glow.
```

## For the room author
- Reference: `[BEACON:looping-footprints performed by <Human>]` in `setting: detective-corkboard` (or the setting the structure names); the spec notes name the visited set.
- Paste block (verbatim): **a closed ring of one walker's footprints on the floor, the walker stopped on it, the fresh print landing inside an older one**
