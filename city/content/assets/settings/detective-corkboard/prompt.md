# Detective case room — `detective-corkboard`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A detective's corkboard on the wall, covered in small pinned photos joined to each other by tight strings, with a desk under it — every photo is a place and every string is a road between two of them.

## What it means in a room
- **Stable meaning:** "Graph — Detective case room: corkboard of photos joined by taut string; direction shown by small paper arrowheads threaded onto the string (arrowheads live on strings only — never on a tile, the floor or a lintel). Visited = photos turned face-to-the-board on their pins, backs out, strings attached; components = two or three separate clusters with bare cork between; the edge list = a loose stack of clipped photo pairs on the desk below, some already pinned up, no hand on them."
- **What the student infers:** nodes are photos, edges are strings; "`if v in seen: continue; seen.add(v)`" (`corkboard-photo-flip`); "`for node in nodes: if node not in seen: count += 1; dfs(node)` — restart the walk per component" (`graph-clusters-components`); "`adj = defaultdict(list); for u, v in edges: adj[u].append(v); adj[v].append(u)`" (`edge-list-on-the-desk`); an arrowhead on a string = a directed edge.
- **Reads at thumbnail by:** a rectangular board on a wall dotted with small squares joined by thin straight lines — a node-and-edge web in silhouette; flipped photos read as blank grey squares; clusters read as separated webs with empty board between.

## Canonical look — the spec every render must match
- **Corkboard:** a wall-mounted rectangular corkboard 180 cm wide × 120 cm tall, natural cork #C7A27A, plain pine frame 4 cm, its bottom edge 100 cm above the floor, centred on the far wall; no second light on it — the one door-side key light rakes across it; no header, no map, no writing, no newspaper.
- **Photos (nodes):** small square prints 9 × 9 cm with a 6 mm white border #F4F0E6, each showing one anonymous head-and-shoulders figure in flat grey — the data-people look: matte grey, no hair detail, dot-and-line face — so no photo is ever a cast member; 8 photos on the reference sheet (canon), rooms use 5–9; each held by one brass map pin #A8894F at its top centre.
- **Strings (edges):** thin red cotton string #B23A2E, 2 mm, pulled taut pin to pin in straight lines (never slack, never curved); a string runs from one photo's pin to another's; the red stays thin so the `difficulty-rug` keeps red.
- **Direction:** a small paper arrowhead — a 2 cm triangle of the same white card — threaded onto the string, pointing along it toward the head photo; one arrowhead per directed string, near its midpoint; undirected graphs carry no arrowheads.
- **Visited (`corkboard-photo-flip`):** a reached photo is turned face-to-the-board on its pin, its blank grey back #BFB8AA out, strings still attached; the one being visited half-turned.
- **Components (`graph-clusters-components`):** two or three separate clusters of photos and strings with bare cork between them, no string crossing the gap.
- **Desk:** a plain pine desk 150 × 70 cm, top 75 cm high, centred below the board; on it the edge list — a loose stack of photo pairs, each pair two photos clipped together with one plain steel paper clip, some pairs already pinned up; no hand on them.
- **Room:** warm grey-green plaster #D5D2C2 (canon: the case room's own wall colour), warm-oak floor #B07F4A, a plain wooden chair pushed in at the desk; no lamp on the desk (the key light is the doorway's).
- **Deliberately absent:** no writing, notes, maps, newspaper clippings, names or dates; no string on the floor; no arrowheads anywhere but on strings; no photos of cast characters; no chalk.

## States & variants
- **Bare web** — all photos face out, strings taut, undirected (reference state).
- **Directed** — paper arrowheads threaded on the strings.
- **Visited** — some photos flipped back-out on their pins, strings attached, one half-turned (`corkboard-photo-flip`).
- **Components** — two or three separate clusters with bare cork between (`graph-clusters-components`).
- **Edge list on the desk** — clipped photo pairs stacked loose on the desk, some already pinned (`edge-list-on-the-desk`).
- **Slack strings** — strings untied and hanging loose are an oddity only, never a state of the setting.
- **Walked form** — when an owner walks the graph, the room may render as the `partition-maze` instead.

## Never
- Never arrowheads on a tile, the floor, a lintel or a corridor — arrowheads live on strings only (corkboard and bike stand); no parent-pointer arrows anywhere.
- Never a weighted graph here — corridors of different lengths and lamps are `lantern-corridors`; never a topological sort here — that is the `bike-stand`.
- Never chalk on the board or the photos (chalk X is Badger's, the chalk arrow is `chalk-pair`).
- Never the string as a rope — the queue's rope-line (`ticket-hallway`), Kruskal's floor ropes (`shortest-rope`) and the roped flight (`split-staircase`) are rope; this is thin string, on the board.
- Never a visited photo removed, darkened, crossed out or glowing — it is turned face-to-the-board.
- Never a cast member's face in a photo; never readable names, captions or dates.
- Never a photo pair clipped with a cord (that is `lashed-pair`) — desk pairs use a plain paper clip.
- Never family tables on the floor unless the `family-table` beacon fires; never a maze and a corkboard both in one room.

## Where it lives
- Setting for every **Graph** room that is not walked (adjacency building, components, cycle detection by visited set, union-find on edges).
- Beacons that ride in it: `family-table` (the floor of the case room as tables), `looping-footprints`, `shortest-rope` does not (it has its own tables and ropes), `magnifying-glass`; owners: Badger and Gigabyte walk the graph — then prefer the `partition-maze`.
- Props that attach: `corkboard-photo-flip`, `graph-clusters-components`, `edge-list-on-the-desk`, `cross-empty-slot`.
- Channels in every room: `difficulty-rug`, `climb-picture` (on a side wall, never on the corkboard), `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a wall-mounted natural corkboard in a plain pine frame, 180 by 120 cm, pinned with eight small square white-bordered photos of anonymous flat-grey figures with dot-and-line faces, joined pin to pin by thin taut red cotton strings; a plain pine desk below holding a loose stack of photo pairs clipped with steel paper clips; on a plain neutral studio ground. Four views: three-quarter hero, straight-on front, side profile showing the board's depth and the desk, and a 200-px thumbnail crop of the web. Below, a state strip: strings with small white paper arrowheads threaded on them; three photos turned back-out on their pins, one half-turned; two separate clusters with bare cork between; the desk's clipped pairs with two already pinned.

[DETAIL] Cork #C7A27A, frame 4 cm pine; photos 9 cm with 6 mm borders #F4F0E6, grey backs #BFB8AA; brass pins #A8894F; string 2 mm red #B23A2E, always straight and taut; arrowheads 2 cm white card; desk 150 × 70 cm pine, top 75 cm; house key light from high left front.

[NEGATIVE] No writing, names, dates, maps or clippings; no characters or hands; no room, rug or picture; no cast faces in photos; no slack or curved strings; no arrowheads off the strings; no chalk; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a quiet detective case room, a wall-mounted corkboard in a pine frame centred on the far wall, eight small white-bordered photos of anonymous grey figures pinned with brass pins and joined by thin taut red strings, two of the photos turned face-to-the-board with their grey backs out, strings still attached; a plain pine desk below with a loose stack of paper-clipped photo pairs and a wooden chair pushed in; warm grey-green plaster walls, warm-oak floorboards; a soft green rug with one border stripe partly under the desk, one full edge clear; one small plain-framed landscape of a single straight stair run on the side wall; the house key light from beside and above the doorway raking across the board at 45°, each photo casting a short shadow; nothing else.

[NEGATIVE] No people, no writing, no arrowheads, no maps, no desk lamp, no chalk, no glow.

## For the room author
- Reference as `setting: detective-corkboard`; `[SETTING]` sentence: "detective case room: a corkboard of small grey-figure photos joined by thin taut red string, a desk below". Attach props by id, e.g. `props: [corkboard-photo-flip, graph-clusters-components]`, `props: [edge-list-on-the-desk]`; note `directed` in the spec to thread arrowheads. When an owner walks the graph, switch to `setting: partition-maze`. No §3.6 paste block exists for a setting.
