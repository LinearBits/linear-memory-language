# Lantern corridor junction — `lantern-corridors`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A landing where several hallways of different lengths lead off in different directions, each with its own lantern at the far end, so the nearest room looks brightest and the farthest looks dimmest.

## What it means in a room
- **Stable meaning:** Weighted graph / shortest path — "a landing where several corridors of visibly different **lengths** open off one hub, each with its own lamp, brightness falling with distance so the nearest room is the brightest. Owner-free — any human may carry the lamp (`lamp-carrier`). An unweighted graph stays the detective case room or the maze. One-way corridors are not drawn at the junction — light alone speaks here, no arrowheads; direction rides in the spec notes."
- **What the student infers:** a priority queue by distance; pop the nearest; relax its neighbours (Dijkstra family: settle the nearest unsettled node next). Edge weight = corridor length; greedy frontier = the next-brightest doorway not yet stepped through; settled set = corridors already lit and left behind; relaxation = a room brightening a second time; unreachable = a corridor of black glass; negative edge = a corridor that drinks light; Bellman-Ford = the same corridors walked again; A* = a warm draft from the goal tilting the light.
- **Reads at thumbnail by:** one open hub with several corridor mouths radiating off it, each corridor a different depth with a single lamp at its end, the lamps' sizes and brightnesses stepping down with distance. Radiating unequal depths is the silhouette.

## Canonical look — the spec every render must match
- **Hub:** an octagonal stone-flagged landing 4 m across, ceiling 3 m, warm plaster walls **#D9CBB0**, dark timber lintels over every corridor mouth **#5A4632**, flagstones **#A89C8A**; the entry doorway (the camera) takes one side.
- **Corridors:** four (canon choice; 3–5 allowed), opening off the hub at unequal angles, each 1.2 m wide × 2.4 m tall, plain plaster, ending in an open doorway to a room beyond; lengths visibly unequal — 2 m, 4 m, 7 m, 11 m (canon choice); lengths are the weights and must be readable in depth from the doorway.
- **Lamps:** one lantern per corridor, hanging on a black iron hook above the far doorway at 2.1 m — a brass-and-clear-glass lantern 25 cm tall, Lantern Brass **#B08A3E**, warm flame **#FFB75A**; every lantern identical in size and make; apparent brightness at the hub falls with corridor length, so the 2 m corridor's end is brightest and the 11 m corridor's dimmest. The lanterns are fixtures of the setting and carry meaning by the bindings; they are never the room's key light.
- **Black-glass corridor (unreachable):** a corridor whose mouth is filled with smooth black glass **#0E0E10**, no lantern visible behind it, the light not entering.
- **Drinking corridor (negative edge):** a corridor mouth whose own walls and the hub flags in front of it are a step darker than the hub's wash, its lantern visibly dimmer than its length predicts.
- **Key light:** still the house door-side wash from the entry; the lanterns are secondary fixtures, small and warm.
- **Scale:** a human stands at the hub centre and can see into every corridor; nothing hangs in the hub itself.
- **Deliberately absent:** no arrowheads, signs, plaques or numbers on lintels; no doors in the corridor mouths; no ropes, strings, photos or pins; no second lamp in any corridor; no lamp in the hub.

## States & variants
- **calm junction (hero):** four corridors, four lanterns, brightness stepping down with length, nothing carried.
- **frontier:** the next-brightest unentered corridor's far doorway is the brightest still-dark-floored one; the shortest corridor's floor already lit all the way back to the hub (settled).
- **settled set:** corridors already walked have their floors lit back to the hub; unwalked ones have lit ends and dim floors.
- **relaxation:** one corridor's far room brighter than its length predicts (brightening a second time via a shorter way found late).
- **unreachable:** one corridor mouth filled with black glass.
- **negative edge:** one drinking corridor, hub flags darker before it.
- **A-star draft:** a warm tint leaning into one corridor's mouth before it is walked, the others neutral.
- **lamp-carrier in room (`lamp-carrier`):** a human at the hub with a hand lantern raised to shoulder height, stepping toward the next-brightest doorway — the carried lamp is the beacon's prop, a fifth lantern of the same make.

## Never
- Never arrowheads, direction marks or pictograms on a lintel, tile or floor — paper arrowheads live on strings only (`detective-corkboard`, `bike-stand`); one-way corridors ride in the spec notes.
- Never the lanterns as the room's primary light — the key light stays door-side; the lantern brightness ramp is a fixture state, never beams or god-rays.
- Never corridors of equal length — equal lengths make it an unweighted graph, which stays `detective-corkboard` or `partition-maze`.
- Never a wall-mounted heat lamp (`too-hot-too-cold`'s), never a carried lamp hanging on a hook (the carried lamp is `lamp-carrier`'s prop in a hand).
- Never maze panels, chalk, footprints rings, ropes on the floor (`shortest-rope` is Kruskal's, tables and ropes) or strings.
- Never a lantern inside the hub, never two lanterns in one corridor, never numerals on lanterns.

## Where it lives
- Setting for every shortest-path / weighted-graph room (`setting: lantern-corridors`); `[BEACON:lamp-carrier performed by <human>]` anchors it; owner-free.
- Implementation props: none of the lexicon's per-setting props attach; states above are furniture states of the setting (free). `landing-niche-value` belongs to `stairwell-landing`, not here.
- Channels in every room: `difficulty-rug` on the hub flags, `climb-picture` on a hub wall between corridor mouths, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SUBJECT] Asset reference sheet of the lantern corridor junction: an octagonal stone-flagged landing with warm plaster walls and dark timber lintels, four plain corridors opening off it at unequal angles and visibly unequal depths — two, four, seven and eleven metres — each ending in an open doorway with one identical brass-and-glass lantern hung above it, the nearest lantern arriving brightest at the hub and the farthest dimmest. Rendered as a cutaway model on a plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on view from the entry side, side profile cutaway showing the four depths, a 200-px thumbnail crop; a state strip — one corridor mouth filled with black glass; one corridor's floor lit back to the hub and the others dim-floored; one corridor darker than its length predicts with the flags before it dimmed.
[DETAIL] Plaster #D9CBB0, lintels #5A4632, flags #A89C8A, lanterns 25 cm brass #B08A3E with warm flame #FFB75A, corridors 1.2 m wide, hub 4 m across, black glass #0E0E10.
[NEGATIVE] No text, signs or arrowheads, no characters, no hands, no carried lamp, no doors in the mouths, no ropes or strings, no beams or god-rays, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty shortest-path room, no characters. From the entry doorway, the octagonal stone landing with four plain corridors opening off it at unequal angles, their far doorways at two, four, seven and eleven metres, one brass lantern above each far doorway, the nearest glowing brightest at the hub and the farthest faintest; dark timber lintels, warm plaster. A plain amber rug with two border stripes at the hub's centre, one edge fully clear. One small framed picture of a hillside stair on a hub wall between two corridor mouths. Key light from beside and above the entry doorway raking across the flags at 45°, deep focus, the lanterns small and secondary, calm, at most six salient elements.
[NEGATIVE] No people, no text or arrowheads, no carried lamp, no doors, no strings, no maze panels, no beams.

## For the room author
- Spec: `setting: lantern-corridors` with corridor count and lengths listed; anchor `[BEACON:lamp-carrier performed by <human>]`; light states named in `[SETTING]` (settled / frontier / relaxed / black glass / drinking); one-way edges in the spec notes only.
- `lamp-carrier` paste block (verbatim): "a lamp held up at shoulder height against open space at a junction of corridors of different lengths, each with its own lamp".
- Light law reminder for the prompt: the lanterns are fixtures that carry meaning; the key light is still the door-side wash; never name a beam.
