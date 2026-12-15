# Flipped corkboard photo — `corkboard-photo-flip`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A photo on the detective's corkboard turned around on its pin so only its plain grey back shows, with its strings still attached — the detective has already been there.

## What it means in a room
- **Stable meaning:** visited set over graph nodes. Photos already reached are turned face-to-the-board on their pins, blank grey backs out, strings still attached; unreached photos face out; the one being visited is half-turned under the hand; no chalk, no glow; on a tiled floor the equivalent stays the flipped tile.
- **What the student infers:** `if v in seen: continue; seen.add(v)`
- **Reads at thumbnail by:** on one board, some photo rectangles are image-toned and some are flat plain grey, all still joined by string; one rectangle mid-rotation, edge-on.

## Canonical look — the spec every render must match
- The photo: the corkboard's standard print — 9 × 9 cm square, matte, 6 mm white border
(#F4F0E6), showing one recognizable canonical cast head-and-shoulders portrait with exact
face, hair, costume colors and palette (reference default: Tya; adjacent visible states
use Dex or Ness), pinned at its top centre by one brass map pin (#A8894F) into natural
cork (#C7A27A). Identity is a retrieval anchor only and carries no visited meaning.
- Flipped (visited): the photo rotated 180° about its pin so the back faces the viewer — a flat blank photo-back grey (#BFB8AA), no writing, no stamp; it hangs upside-down from the same pin, the string still knotted to the pin head and still taut to its neighbours.
- Face-out (unvisited): the print as pinned, image showing.
- Half-turned (being visited, room only): the photo rotated ~90° on its pin, edge-on to the viewer, under the performer's hand.
- The strings: thin dark-red cotton (#B23A2E), 2 mm, unchanged by the flip — a flipped photo never loses an edge.
- Tiled-floor equivalent: on the tiled floor the visited mark is the flipped tile (`tile-march`), never a photo.
- Deliberately absent: no chalk mark, no X, no pin colour change, no glow, no curling or dog-ear.

## States & variants
- `face-out` — unvisited.
- `flipped` — visited, grey back out, string attached.
- `half-turned` — the one being visited, edge-on (room only, under the hand).

## Never
- Never chalk (Badger's dead-end X only), never a marker dot, never a removed photo, never a cut string.
- Never a glow or a darkened photo; never static texture (`null-doorway`).
- Density: free (part of the corkboard's own DATA group).
- Never a face-down card in a hand (`shuffled-deck` = random) — the flip is on the board, pinned.
- Never on `hotel-booking-board` (its portraits are face-up round cards pinned to slats).
- Never a second hand turning a photo — the anchor's own hand is the only hand at the board.
- Never used for "deleted" or "failed" — a flipped photo is visited and nothing else.

## Where it lives
- Setting: `detective-corkboard` only.
- Rides under whatever anchors the room — Badger (DFS), Gigabyte (BFS), or a performed beacon; it is the visited modifier's corkboard staging.
- Attaches with: `graph-clusters-components` (the worked cluster shows flips), `edge-list-on-the-desk` (the input pairs below), `laid-over-tiles` / `tile-march` (the tiled-floor equivalent, never both in one room).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of corkboard photos in three states: a small cork panel with
three pinned cards joined by taut dark-red string — left face-out showing canonical Tya,
middle half-turned showing canonical Dex edge-on, right fully flipped with a blank grey
back and string still attached; three-quarter, front, profile, thumbnail and flipped-card
detail views.
[DETAIL] Photos 9 × 9 cm, white border #F4F0E6, exact canonical portrait face, hair,
costume and palette; backs flat grey #BFB8AA and unmarked; brass pins #A8894F; string
#B23A2E, 2 mm, taut; cork #C7A27A.
[NEGATIVE] No text, writing on backs, generic portrait, anonymous avatar, grey mannequin,
full-size character, hand, room, chalk, cut string, glow, curl, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A detective case room: warm-neutral walls, wooden floor, a large corkboard on the far wall above a plain dark desk; empty, no characters.
[SUBJECT] On the cork, one web of small canonical cast portrait cards joined by taut
dark-red string; the four nearest the key light are turned face-to-the-board, blank grey
backs out, strings still knotted; the rest face out with exact canonical portraits.
[DETAIL] Cork #C7A27A; photos with white borders #F4F0E6; backs #BFB8AA; string #B23A2E; pins #A8894F. Calm: corkboard, desk, floor, walls, one window — at most seven salient elements.
[NEGATIVE] No generic or anonymous portrait, grey mannequin, full-size people, chalk,
writing, glow, removed photos, or cut strings.
```

## For the room author
- Reference: `props: [corkboard-photo-flip: the reached photos turned back-out, the one under the hand half-turned]`. In `[MODIFIERS]`: "photos already reached turned face-to-the-board, blank grey backs out, strings attached; unreached face out; the one being visited half-turned under the hand".
- No §3.6 paste block (props carry none).
