# Family table — `family-table`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two different tables pushed together into one long table with a crack where they meet, a big chair at the head, and nobody sitting down.

## What it means in a room
- **Stable meaning:** Union-find: join two sets; the root is the family head.
- **What the student infers:** `union(a, b)` attaches one root under the other; `find` walks to the head chair (path compression: chairs dragged up the table).
- **Reads at thumbnail by:** silhouette alone (class S) — two unlike table silhouettes butted end to end with one visible seam, one taller chair at one head, small chairs along the sides, no bodies seated. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A furniture beacon worked by a performer's two hands.
- **The two tables, visibly different:** the **larger** table — dark walnut #5A3E2B, rectangular, 180 × 90 cm, 75 cm high, square legs (canon choice); the **smaller** table — pale birch #D8C3A0, square, 90 × 90 cm, 75 cm high, turned round legs (canon choice). Same height so the tops meet; different wood, shape and legs so they never read as one table.
- **The seam:** the two tops **butted end to end** with a visible dark seam line where they meet — a 1 cm gap, the grain and colour changing across it; never filled, never covered by a cloth.
- **One cluster of one object kind per table, distinct from the other's:** canon — a cluster of six cream ceramic mugs #F2EFE6 on the walnut table, a cluster of five plain white plates with a thin blue rim #7FA3B8 on the birch table; each cluster gathered toward its own table's centre; one kind per table, never mixed across the seam.
- **The head chair (the root):** a **single larger chair** at the head of the joined table — at the far end of the larger table (canon) — walnut, high back 110 cm, armrests; the only armchair.
- **Side chairs:** plain small walnut chairs, 85 cm back, no arms; up to four (canon: two per side); **no people seated**, nothing on the chairs.
- **`find` (variant):** side chairs dragged up toward the head chair, bunched near it, their former places empty.
- **Union by size (`drag-scuffs`):** the tables visibly unequal; **short straight drag scuffs under the smaller table's legs ending at the seam** — pale scuff streaks 20–40 cm long on the floor, one per leg; the larger table undisturbed with its head chair; scuffs nowhere else on the floor.
- **The performer (when cast):** standing at the seam behind the joined table, arms wide over both tables, **one hand flat on each table top**; face: joining joy — brows soft, eyes open, closed-mouth smile, chin up, weight centred. The sheet's hero panels show the tables alone.
- **Deliberately absent:** no cloth, no seated figure, no rope, no readable text.

## States & variants
- **Just joined (canon):** seam visible, clusters still on their own tables, drag scuffs under the small table's legs.
- **`find` / path compression:** side chairs dragged up toward the head chair.
- **Hall of tables:** several separate family tables across a floor, one per component, each with its own cluster and head chair, not yet butted.
- **Performed:** one hand flat on each table.

## Never
- Never one continuous table — that is the D&C table under `minions`; the family table is two visibly different tables butted with a seam.
- Never tables standing apart tied by rope — that is `shortest-rope`; family tables are butted, never tied.
- Never scuffs under the larger table or elsewhere on the floor; never scuffs without a seam.
- Never people seated; never a data-person or cast member in a chair.
- Never two head chairs on one joined table; never the head chair at the smaller table.
- Never a cloth over the seam; never mixed object kinds on one table; never a basket (`minion-basket`) or a vessel among the clusters.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `detective-corkboard` (the graph's edge list as photos and string on the corkboard; the floor a dining hall of family tables, one per component), `tiled-floor` (grid unions) as a hall of small tables when the spec says so.
- Rides as: anchor (structure-transform rung) for union-find; support under Kruskal's `shortest-rope` only as the spec names.
- Props: `drag-scuffs` (union by size), `graph-clusters-components` (the clusters on the corkboard match the separate tables), `edge-list-on-the-desk` (the pairs still to union).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Furniture reference sheet on a plain neutral studio ground: two visibly different
tables butted with a seam, one cluster of objects per table, a single larger chair at the
head, no one seated — the tables alone as hero. Panels: three-quarter view, front view,
profile view, a 200-px thumbnail crop, and a strip of three states (just joined with drag
scuffs under the small table; side chairs dragged up toward the head chair; canonical
Bruno behind the seam, one hand flat on each table, arms wide).
[DETAIL] Larger table dark walnut, rectangular 180 by 90 cm, square legs; smaller table pale
birch, square 90 cm, turned legs; both 75 cm high, tops meeting at a visible 1 cm seam.
Six cream mugs clustered on the walnut table, five white blue-rimmed plates on the birch
table. One high-backed walnut armchair at the walnut end; four plain small chairs, two per
side. Short straight pale scuffs under the birch table's legs ending at the seam, the floor
otherwise clean.
[NEGATIVE] No text beyond Bruno's canonical UNO shirt, no generic person, no anonymous
child or adult, no grey mannequin, no one seated, no cloth, no rope, no basket, no room,
no scuffs under the large table, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm detective case room: a corkboard of photos joined by taut string on the
far wall, a plain desk beneath it, the floor a small dining hall.
[BEACON:family-table performed by Bruno] Canonical Bruno alone at the seam behind the
joined table — bald muscular man, beard, black UNO shirt, dark trousers and boots,
canonical face and palette, no second figure:
two visibly different tables butted with a seam, one cluster of objects per table, a single
larger chair at the head, no one seated; one hand flat on each table — the walnut and birch
tables joined at the room's centre, mugs on one, plates on the other, the high armchair at
the walnut end, short drag scuffs under the birch table's legs ending at the seam; one
separate small table with its own cluster and head chair waits by the wall. Arms wide over
both tops. Face: joining joy — brows soft, eyes open, closed-mouth smile, chin up, weight
centred.
[TONE] Warm triumph, golden key light from the doorway; room otherwise quiet; at most seven
salient elements. No named cast member, no text, no one seated, no rope, no glow, no extra
props.
```

## For the room author
- Reference: `[BEACON:family-table performed by <HUMAN>]` — then the paste block verbatim, one action clause (which two groups were just joined, what pair is next), and the face tell "arms wide, one hand flat on each table".
- Paste block (verbatim): `two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table`
- List `props: [drag-scuffs]` for union by size; describe `find` as chairs dragged up toward the head chair in the action clause.
