# Lamp at the junction — `lamp-carrier`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A person stands where several corridors of different lengths meet, holding a small lantern up at shoulder height, and steps toward the doorway whose lamp looks brightest.

## What it means in a room
- **Stable meaning:** Shortest path on a weighted graph (Dijkstra family): settle the nearest unsettled node next.
- **What the student infers:** a priority queue by distance; pop the nearest; relax its neighbours.
- **Reads at thumbnail by:** a prop held above the shoulder line against negative space (P-class) — the lantern silhouette raised beside the head, with corridor mouths of different depths fanning out behind. Grayscale: the lantern shape against open space; profile: the raised arm and forward toe.

## Canonical look — the spec every render must match
- **The lantern.** One hand-held hooded lantern, plain, 25 cm tall × 12 cm wide (canon choice): a square satin-brass cage **#B5893B**, four small clear panes, a domed hood, a half-ring bail handle on top. Inside, one small warm flame (candle or wick), **#FFB45C**. The lantern lights its own cage and the hand holding it and nothing else — it is a prop, never the room's key light and never the meaning.
- **How it is held.** In one hand by the bail, **raised to shoulder height**, arm bent, the lantern beside the head against open negative space (a corridor mouth or plain wall), so the silhouette is clear.
- **The junction.** A landing hub from which 3–5 corridors open (canon: 4), each a visibly different length, each ending in its own wall-mounted corridor lamp; brightness falls with distance so the nearest room is the brightest. Those lamps are fixtures of the setting, never carried.
- **The performer.** Canonical Link by default — exact goggles, green jacket, belt chains, face, costume and palette from his supplied character sheet; room specs may recast to another canonical human for variety. Face and body: held-breath focus — brows level, lids wide, mouth closed, head turned to the next-brightest doorway, lamp raised to shoulder height, weight on the toes, one foot stepping toward that doorway.
- **Deliberately absent.** No arrowheads at the junction, no signs, no glow beams from the lantern across the floor, no second lantern, no heat lamp on a wall, no text.

## States & variants
- **stepping (default)** — lantern raised, one foot toward the next-brightest doorway.
- **lantern alone (sheet aid)** — the lantern standing on a flat surface, lit.
- **unlit** — flame out, for the contrast panel only; rooms always show it lit.

## Never
- Never wall-mounted or set down as meaning: a wall-mounted heat lamp is `too-hot-too-cold`'s host and is never held; the corridor lamps are the junction's fixtures and never carried.
- Never the lantern as the room's key light — it lights only its own cage and hand; the key light comes from the doorway.
- Never beams, rays or a light pool from it across the floor as a technique; the junction's corridor lamps carry the distance meaning, not the hand lantern.
- Never arrowheads, strings, or tiles at the junction (those belong to `detective-corkboard`, `bike-stand`, `tiled-floor`).
- Never Badger's headlamp standing in for it; never Gigabyte's belly glow.
- Never below the shoulder line at the instant (P-class thumbnail rule).

## Where it lives
- Setting: `lantern-corridors` only.
- Performer: any cast human (owner-free).
- Implementation props: none named; the setting's own bindings carry edge weight (corridor length), frontier (next-brightest doorway), settled set (corridors lit and left behind), relaxation (a room brightening a second time).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one hand-held hooded lantern on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — lit and standing; lit and held by the bail in one bare canon chibi hand raised to shoulder height against empty space, no body; unlit. The lantern's flame lights only its own cage and the hand.
[DETAIL] Lantern 25 cm tall, 12 cm wide; square satin-brass cage #B5893B, four small clear panes, domed hood, half-ring bail handle on top; one small warm flame #FFB45C inside. Plain, no engraving, no ornament. The raised-hand panel must read as a silhouette at thumbnail: lantern beside where a head would be, arm bent.
[NEGATIVE] No text, no characters beyond the hand, no room, no corridors, no wall lamps, no heat lamp, no beams or light pools on the ground, no second lantern, no arrows, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The lantern corridor junction: a plain stone landing hub from which four corridors of visibly different lengths open, each ending in its own wall-mounted lamp, the nearest brightest and the farthest dimmest. One rug on the hub floor, partly under the nearest corridor's threshold. Nothing else salient: no arrows, no signs, no beams.
[BEACON:lamp-carrier] Canonical Link alone at the hub centre — exact goggles, green jacket, belt chains, face, costume and palette from his supplied character sheet: a lamp held up at shoulder height against open space at a junction of corridors of different lengths, each with its own lamp — the lantern raised against the open mouth of the longest corridor, head turned to the next-brightest doorway, one foot stepping toward it, brows level, lids wide, mouth closed, weight on the toes.
[TONE] Held-breath focus, cool-neutral key light from the doorway raking across the hub at 45°; the corridor lamps are fixtures only and never outshine it, the hand lantern lights its own cage and hand alone; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no beams, no second lantern, no glow on the floor.
```

## For the room author
- Reference: `setting: lantern-corridors` with `[BEACON:lamp-carrier performed by <Human>]`; the spec notes name which corridor is next-brightest and any relaxation (a room brightening a second time).
- Paste block (verbatim): **a lamp held up at shoulder height against open space at a junction of corridors of different lengths, each with its own lamp**
