# Corkboard clusters — `graph-clusters-components`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
On the detective's corkboard the photos are strung into two or three separate groups with empty cork between them — each group is its own little web.

## What it means in a room
- **Stable meaning:** connected components — the outer loop over unvisited nodes. Photos strung in two or three separate clusters with bare cork between them; the owner or performer works one cluster, the others untouched (their photos face out, `corkboard-photo-flip`).
- **What the student infers:** `for node in nodes: if node not in seen: count += 1; dfs(node)` — restart the walk per component
- **Reads at thumbnail by:** two or three separate knots of photo-and-string silhouettes on one board with clear empty cork gaps between them — no string crosses a gap.

## Canonical look — the spec every render must match
- The board: the detective room's corkboard — natural cork (#C7A27A) in a plain pine frame (#B08D5A, 4 cm), 180 cm wide × 120 cm tall, its bottom edge 100 cm above the floor.
- Photos: small square prints, 9 × 9 cm, matte, a 6 mm white border (#F4F0E6), each
showing a recognizable head-and-shoulders portrait of Tya, Dex, Ness or H with exact
canonical face, hair, costume color and palette; one identity per node and no identity
twice inside one cluster. Portrait identities are retrieval anchors only and carry no
graph meaning; each is pinned by one brass map pin (#A8894F) at its top centre.
- String: thin dark-red cotton twine (#B23A2E), 2 mm, pulled taut pin to pin; direction, when the spec is directed, by small paper arrowheads (#F4F0E6, 2 cm) threaded on the string — arrowheads live on strings only.
- Clusters: exactly 2 or 3 (canon choice: 3), each of 3–5 photos joined by its own strings; no string runs between clusters; the bare cork gap between clusters is at least two photo-widths (≥ 24 cm) of untouched cork, no pin, no string, no mark.
- Working state: the cluster being walked shows some photos flipped back-out (`corkboard-photo-flip`); the other clusters are entirely face-out.
- Deliberately absent: no labels, no map, no chalk, no different-colour strings per cluster, no frame around a cluster.

## States & variants
- `two-clusters` / `three-clusters` — the count of components.
- `one-worked` — one cluster with flipped photos, the others untouched face-out.
- `all-fresh` — every cluster face-out (before the walk).

## Never
- Never a string crossing a gap — one crossing joins two components into one.
- Never colour-coded clusters, never a drawn boundary, never a numeral count pinned up — the count is the number of knots of string, seen.
- Never a cluster of one photo with no string hung as decoration; a lone photo is a component only when the spec says so, and then it is pinned in its own clear gap.
- Never confused with the `hotel-booking-board` (slats and brass keys on a wooden board) or with `family-table` (union-find = butted tables); components here are read on cork, not furniture.
- Never paper arrowheads off the string (no lintel, tile, floor); never chalk (Badger's X only).
- Never a face-down deck (`shuffled-deck`) or round pinned cards (`booking-board` portraits).
- Density: free (part of the corkboard's own DATA group).

## Where it lives
- Setting: `detective-corkboard` only (when the graph renders as `partition-maze` walked by an owner, components are separate walled regions, not this prop).
- Rides under whatever anchors the room — Badger (DFS) or Gigabyte (BFS) when an owner walks the graph, otherwise the performed beacon in play; it never anchors.
- Attaches with: `corkboard-photo-flip` (the visited state inside the worked cluster), `edge-list-on-the-desk` (the pairs on the desk below that built these strings).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a detective corkboard with three separate photo clusters:
front, three-quarter, side, thumbnail and state views. Each cluster contains four
same-size portrait cards—one canonical Tya, Dex, Ness and H—pinned and joined by taut
dark-red string; wide bare cork separates clusters. A state view turns one cluster's cards
back-out while strings remain attached.
[DETAIL] Board 180 × 120 cm, cork #C7A27A, pine frame #B08D5A 4 cm; photos 9 × 9 cm,
white border #F4F0E6, exact canonical face, hair, costume and palette, one identity once
per cluster, one brass pin #A8894F each; string #B23A2E, 2 mm, taut; untouched cork gaps
at least 24 cm; no string crosses a gap.
[NEGATIVE] No text, generic portrait, anonymous avatar, grey mannequin, duplicate identity
inside a cluster, full-size character, room, chalk, label, colored string, drawn boundary,
glow, or extra prop.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A detective case room: warm-neutral walls, a wooden floor, a large corkboard on the far wall above a plain dark desk; empty, no characters.
[SUBJECT] On the cork, three separate clusters of canonical Tya, Dex, Ness and H portrait
cards joined by taut dark-red string, wide bare cork between; the cluster nearest the
door-side key light has two cards turned face-to-the-board, blank backs out; the other two
clusters are face-out. Each identity appears once per cluster.
[DETAIL] Cork #C7A27A, frame #B08D5A; photos 9 × 9 cm with white borders; string #B23A2E; pins #A8894F. Calm: corkboard, desk, floor, walls, one window — at most seven salient elements.
[NEGATIVE] No generic or anonymous portraits, grey mannequins, full-size people, duplicate
identity inside a cluster, writing, chalk, map, strings across gaps, glow, or colored pins.
```

## For the room author
- Reference: `props: [graph-clusters-components: three clusters, the door-side one being worked, the others face-out]`. In `[MODIFIERS]`: "the corkboard's photos strung in three separate clusters with bare cork between; the performer works one, the others untouched and face-out".
- No §3.6 paste block (props carry none).
