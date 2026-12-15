# Breaker panel — `breaker-panel`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A metal electrical cabinet high on the wall with its door open, showing big, medium and small switches in tiers, where one big switch controls all the smaller switches underneath it.

## What it means in a room
- **Stable meaning:** Range query / segment tree — "a hinged metal panel of tiered switches in three sizes, each upper switch visibly governing the whole span of switches beneath it, one flip changing a range at once; mounted with its top above head height — **never a single flat row of eight** (that is `byte-switches`)."
- **What the student infers:** a tree over ranges — each node covers the span of its children; a range update or query touches `O(log n)` nodes; lazy propagation: store the pending update at the node; push it down only when a child is next visited (`lazy-switch`). It is a tree, so the depth-scale human stands in frame.
- **Reads at thumbnail by:** an open-doored metal box high on a wall with three tiers of toggle switches shrinking downward — one big, two medium, four small — each upper switch sitting over the span of the ones beneath. The 1-2-4 tier silhouette is the shape.

## Canonical look — the spec every render must match
- **Cabinet:** a hinged sheet-steel box 70 cm wide × 110 cm tall × 14 cm deep, hammered enamel Panel Grey **#8C9196**, rounded corners, mounted on the wall with its **top edge at 210 cm** (above head height) and bottom at 100 cm; the door is a plain flat leaf the size of the front, hinged on one side, standing open at 110°; no window, no label plate, no lock.
- **Tiers (canon choice 1-2-4):** three tiers of toggle switches in three sizes on a cream backplate **#E4DCCB**. Top tier: one large switch, handle 12 cm, centred, spanning the full width. Middle tier: two medium switches, handles 8 cm, each centred over half the width. Bottom tier: four small switches, handles 5 cm, each centred over a quarter. Tier spacing 28 cm.
- **Span bars:** beneath every upper switch a thin black bus bar **#1E1E1E**, 6 mm thick, runs the exact width of the switches it governs and drops short vertical ties to each of them — the governing is visible as geometry, never as labels.
- **Switches:** black bakelite toggle handles **#1E1E1E** on chrome collars **#C9CDD1**; up = on, down = off; a consistent panel shows every lower switch agreeing with the switch above it.
- **Scale:** the cabinet's bottom edge is at 100 cm, so a person reaches the bottom tier at chest height and the top tier only on tiptoe or with a raised hand; the magnifying glass reads the bottom tier.
- **Deliberately absent:** no dials, meters, lights, fuses, wires showing, numbers, stickers or colour-coded handles; no fourth tier; no flat row of eight anywhere on it.

## States & variants
- **door-closed:** the plain grey box shut on the wall.
- **door-open, consistent (hero):** every tier agreeing — each upper switch's position matched by all the switches in its span.
- **range flip:** one medium switch thrown and both small switches beneath it thrown with it; the other half untouched.
- **lazy (`lazy-switch`):** the one large upper switch thrown while the smaller switches beneath it still hold their old positions, visibly disagreeing with their parent; the hand or lens in the room is on a lower switch elsewhere, never on the thrown one.
- **query under the glass:** a dinner-plate-sized magnifying glass an inch from one small switch (`magnifying-glass`, structure-star) with the depth-scale human in frame.

## Never
- Never a single flat row of eight identical toggles at shoulder height on a plain wall with no door and no hierarchy — that is `byte-switches` (bit manipulation). The breaker panel is hinged, tiered in three sizes, and mounted above head height.
- Never more than three switch sizes; never a bottom tier of eight; never switches without a visible span bar above them.
- Never a dial, meter, light or glow as a state — lit/unlit lamps would be light encoding; state is handle position only.
- Never a fuse box with wiring, never labels or numerals, never colour-coded handles.
- Never confused with `nesting-drawers` (a grid that opens) or `stairwell-landing` (the tree as staircase) — the panel is the tree only for range queries.
- Never on the floor, on a bench or hand-held.

## Where it lives
- Setting for range-query / segment-tree rooms (`setting: breaker-panel`); structure-star under `[BEACON:magnifying-glass performed by <human>]` (Prof. Quest default), with the depth-scale human in frame because it is a tree.
- Implementation props that attach: `lazy-switch`. `rail-end-cap` and `landing-niche-value` belong to `stairwell-landing`.
- Open slot in the roster: a Fenwick / segment-tree walker may be decided later; until then the panel + magnifying glass is the whole room.
- Channels in every room: `difficulty-rug`, `climb-picture`, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SUBJECT] Asset reference sheet of the breaker panel: a hammered-grey sheet-steel cabinet 70 by 110 cm mounted high on a section of plain wall with its top above head height, its plain flat door standing open, a cream backplate inside carrying three tiers of black bakelite toggle switches in three sizes — one large at the top spanning the full width, two medium beneath it, four small at the bottom — a thin black bus bar under each upper switch running exactly the width of the switches it governs with short ties down to them; every switch agreeing with the one above. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view, side profile view showing door swing and mounting height, a 200-px thumbnail crop; a state strip — door closed; one medium switch and both small switches under it thrown together; the single large switch thrown while the smaller switches beneath still hold their old positions.
[DETAIL] Panel #8C9196, backplate #E4DCCB, handles #1E1E1E on chrome #C9CDD1 collars, handles 12 / 8 / 5 cm, tier spacing 28 cm, top edge at 210 cm.
[NEGATIVE] No text, numerals or stickers, no dials, meters, lamps or wires, no characters, no hands, no room, no flat row of eight, no fourth tier, no glow, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty range-query room, no characters. A warm-neutral utility room; on the far wall the grey steel breaker panel mounted with its top above head height, door open, the three tiers of black toggles — one, two, four — on the cream backplate with their black span bars, every switch agreeing with the one above. Bare floor, a plain amber rug with two border stripes beneath the panel, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the open door and backplate at 45°, deep focus, calm, at most five salient elements.
[NEGATIVE] No people, no text, no dials or lamps, no wires, no flat row of eight, no bench, no extra furniture, no glow.

## For the room author
- Spec: `setting: breaker-panel`; anchor `[BEACON:magnifying-glass performed by <human>]` with the depth-scale human in `cast:`; `props: [lazy-switch]` for lazy propagation.
- `magnifying-glass` paste block (verbatim): "a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand".
- In the `[SETTING]` line say "hinged tiered panel, one-two-four, top above head height" so no renderer drifts to the flat row of `byte-switches`.
