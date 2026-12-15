# Shortest rope first — `shortest-rope`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Tables standing apart with ropes of different lengths lying on the floor between them; the shortest rope is already tied tight between the two closest tables, and one useless rope whose ends both belong to the same table has been dropped.

## What it means in a room
- **Stable meaning:** Minimum spanning tree (Kruskal): cheapest edge first; skip any edge that closes a loop.
- **What the student infers:** sort edges by weight; `if find(u) != find(v): union and take` else skip.
- **Reads at thumbnail by:** its setting (class D) — separate table silhouettes on a floor crossed by rope lines of plainly different lengths, one taut and short, one lying slack in a loop; a kneeling figure between them when performed. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A furniture beacon on the floor, worked by a kneeling performer.
- **The tables:** three plain identical round tables (canon choice), matte oak #A8835A, 70 cm across, 75 cm high, three legs, **standing apart** — never butted, never touching; spacing visibly unequal (canon: 1.2 m, 2.0 m and 2.6 m between the three pairs) so "nearest" reads.
- **The ropes:** natural hemp #C2A878, 2.5 cm thick, lying **on the floor** between tables, of **visibly different lengths** (each at least 30 % longer than the next); at least three ropes: the **shortest tied taut** between the two nearest tables (knotted round a leg of each, lifted just off the floor by its tension); one or two longer ropes laid loose, untied, between other pairs (candidates still to try); **one slack rope dropped**, lying in a loose loop, **both its ends at the foot of one table** (a loop — rejected).
- **Laid out by length:** the untied candidates lie roughly parallel, the shorter nearer the performer (canon), so the order reads.
- **The performer (when cast):** **one knee down** on the floor between the tables, **fingers pinching two ropes** to compare their lengths, the dropped rope behind the heel; face: one eye narrowed to a slit with the cheek pushed up, head tilted toward the ropes, lips pressed. The sheet's hero panels show tables and ropes alone.
- **Reference-sheet cast (canon choice):** canonical H — tall adult detective, navy shirt,
gold star badge, dark trousers and boots, canonical face and palette.
- **Deliberately absent:** no seam between tables, no hanging rope, no chain, no rope-line posts, no objects on the tables (canon), no readable text.

## States & variants
- **First edge taken (canon):** shortest rope taut between the two nearest tables, two loose candidates, one dropped loop.
- **Later:** two ropes taut forming a tree (never a cycle), the next candidate pinched, the dropped loop behind the heel.
- **Table count:** three (canon) · four, the ropes still readable by length.
- **Performed:** one knee down, fingers pinching two ropes.

## Never
- Never tables butted with a seam and a head chair — that is `family-table`; Kruskal's tables stand apart and are tied; the dropped slack rope is the tell.
- Never ropes hanging from a ceiling or a hook — chains hang in `chain-workshop` (`re-link`); these ropes lie on the floor between tables.
- Never a rope-line on posts from door to counter (`ticket-hallway`); never a roped-off stair flight (`split-staircase`); rope carries exactly three meanings and this is the floor one.
- Never a taut rope that closes a loop among the tables; never the dropped rope tied.
- Never the performer standing with items at chest height (the two-fronts comparison is `minions`' merge); here it is one knee down over ropes.
- Never corridors of lamps (`lamp-carrier`, `lantern-corridors`) — shortest path is light; the spanning tree is rope.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `detective-corkboard` (the weighted edge list as clipped photo pairs on the desk, sorted; the floor holds the tables and ropes), `tiled-floor` as a hall when the spec says so; never `lantern-corridors`.
- Rides as: anchor (structure-transform rung) for Kruskal; `family-table` may support it only as the spec names (the union behind each taken rope).
- Props: `edge-list-on-the-desk` (the sorted edges), `graph-clusters-components` (components not yet tied); the sorting modifier (ropes laid out by length).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Furniture reference sheet on a plain neutral studio ground: separate tables,
ropes of visibly different lengths on the floor between them, the shortest tied taut, one
slack rope dropped — three plain round oak tables standing apart at unequal spacings, the
ropes alone as hero. Panels: three-quarter view, front view, profile view, a 200-px
thumbnail crop, and a strip of two states (first edge taken; canonical H one knee down
between the tables, fingers pinching two ropes, the dropped rope behind the heel).
[DETAIL] Tables 70 cm across, 75 cm high, three legs each. Hemp ropes 2.5 cm thick: the
shortest knotted round a leg of each of the two nearest tables and pulled taut; two longer
ropes lying loose and untied, laid roughly parallel by length; one slack rope in a loose
loop with both ends at the foot of one table. Performer in the strip: one eye narrowed to
a slit, cheek pushed up, head tilted to the ropes, lips pressed.
[NEGATIVE] No text, no generic person, no anonymous child or adult, no grey mannequin, no
room, no seam between tables, no chair, no hanging rope, no chain, no posts, no objects on
the tables, no glow or beams, no extra props.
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
far wall, a plain desk beneath it with a loose stack of clipped photo pairs, the floor open.
[BEACON:shortest-rope performed by H] Canonical H alone on the floor between the tables —
tall adult detective, navy shirt, gold star badge, dark trousers and boots, canonical face
and palette, no second figure:
separate tables, ropes of visibly different lengths on the floor between them, the shortest
tied taut, one slack rope dropped; one knee down, fingers pinching two ropes — three round
oak tables standing apart at unequal spacings, the shortest hemp rope knotted taut between
the two nearest, two longer ropes lying loose between the others, one slack loop dropped
with both ends at one table's foot, the dropped rope behind the heel. Face: one eye narrowed
to a slit with the cheek pushed up, head tilted toward the ropes, lips pressed.
[TONE] Steady craft, warm neutral key light from the doorway; room otherwise quiet; at most
seven salient elements. No generic people, no text, no seam, no hanging rope, no glow, no
extra props.
```

## For the room author
- Reference: `[BEACON:shortest-rope performed by <HUMAN>]` — then the paste block verbatim, one action clause (which rope was just tied, which two are being compared, which loop was dropped), and the face tell "one knee down, fingers pinching two ropes, the dropped rope behind the heel".
- Paste block (verbatim): `separate tables, ropes of visibly different lengths on the floor between them, the shortest tied taut, one slack rope dropped; one knee down, fingers pinching two ropes`
- Note the sorting modifier (ropes laid out by length) in `[MODIFIERS]`; list `props: [edge-list-on-the-desk]` when the edge list sits on the desk.
