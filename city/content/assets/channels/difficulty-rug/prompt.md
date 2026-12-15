# The rug — difficulty tint — `difficulty-rug`
> Family: channels · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A plain flat rug on the floor of every room whose colour and number of border stripes quietly say how hard the problem is.

## What it means in a room
- **Stable meaning:** "Every room has exactly one rug (or floor mat). It encodes catalog difficulty through two redundant channels that must agree — color for those who see it, a countable border-stripe pattern for everyone else." Easy = soft green, 1 stripe; Medium = warm amber, 2 stripes; Hard = deep red, 3 stripes.
- **What the student infers:** how hard the problem is — Easy, Medium or Hard — and nothing about the code. "The rug is deliberately secondary: underfoot, partly beneath furniture, never focal, never on the recall path. A learner discovers the code after a few rooms — that slow discovery is the design; the rug is a collector's detail, not a load-bearing cue."
- **Reads at thumbnail by:** a flat rectangle on the floor with 1, 2 or 3 pale concentric border rings — the ring count is the whole channel in grayscale; colour is the redundant second channel. One full edge is always clear so the rings can be counted.

## Canonical look — the spec every render must match
- **Form:** one rectangular flat-weave wool rug, 180 × 120 cm (canon choice), low pile (≤1 cm), matte, corners square, edges bound flat — no fringe, no tassels, no scallop (fringe would read as extra stripes).
- **Field:** a single solid colour in the difficulty hue, no pattern, no motif, no medallion, no texture stronger than a plain weave.
- **Border stripe band:** the stripes are **pale undyed cream #EDE3D1** bands woven into the coloured field as concentric rectangular rings following all four edges (canon choice: cream on colour, so the count survives grayscale by luminance). Each stripe is 5 cm wide; the gap between stripes is 4 cm; the outermost stripe sits 8 cm in from the bound edge. The stripes run unbroken around every corner. The band contains exactly 1, 2 or 3 stripes and nothing else.
- **The three variants (colour + count must agree, always):**
  - **Easy** — field soft green **#8DBB8A**, **1** cream stripe.
  - **Medium** — field warm amber **#D9A441**, **2** cream stripes.
  - **Hard** — field deep red **#9B2C2C**, **3** cream stripes.
- **Scale:** a chibi adult standing on it covers roughly one quarter of its length; furniture feet sit on it naturally.
- **Placement in a room:** flat on the floor, underfoot, partly beneath furniture (a bench leg, a bin run's base, the cabinet's feet), in the neutral fill or shadow of the key light — never in the brightest pool — so the hue stays nameable under any tone's grading. **At least one full edge with its complete stripe band unoccluded**, the whole band of that edge visible and countable. Never focal, never centred under the anchor's action, never on the door → anchor → data → oddity read path.
- **Light:** it casts and receives ordinary shadow; the stripes are weave, not relief — they cast no shadow of their own. It never glows.
- **Deliberately absent:** no words, numerals or symbols; no picture or motif in the field; no fringe; no second colour beyond field + cream; no logo, no border in a second colour; no second rug or mat anywhere in the room; no other object tinted green/amber/red to difficulty.

## States & variants
- `variants/easy.png` — soft green #8DBB8A field, 1 cream border stripe.
- `variants/medium.png` — warm amber #D9A441 field, 2 cream border stripes.
- `variants/hard.png` — deep red #9B2C2C field, 3 cream border stripes.
- No other state. The rug never changes within a room; colour and stripe count always agree.

## Never
- Never a second rug, mat, runner or doormat in the room — exactly one tinted object per room.
- Never colour-code anything else to difficulty; the rug owns green/amber/red. Strong red elsewhere is budgeted so the Hard rug keeps meaning (the corkboard's string stays thin; `detective-corkboard`).
- Never a stripe count that disagrees with the colour; never 0 or 4+ stripes; never a stripe in a second colour; never fringe or tassels that could be counted as stripes.
- Never focal, never in the key-light pool, never under the anchor's move, never referred to by any character.
- Never a pattern, picture, numeral or text in the field — the one sanctioned wall image is `climb-picture`; the floor carries no image.
- Never glowing, never static-textured (Mr. Null's texture, `null-doorway`), never drained or patternless like his sightline tiles (`tiled-floor`).
- Never a floor marker that could be confused with a technique: not a trench (Badger's maze path), not footprints (`looping-footprints`), not the checkerboard (`tile-march`), not a rope on the floor (`shortest-rope`).
- Never fully hidden under furniture; one complete edge and its stripe band always clear.

## Where it lives
- Every setting, every room: `pantry-run`, `compositor-bench`, `key-cabinet`, `plate-tower`, `ticket-hallway`, `chain-workshop`, `stairwell-landing`, `detective-corkboard`, `partition-maze`, `tiled-floor`, `trophy-shelf`, `nesting-drawers`, `hotel-booking-board`, `conveyor-slot`, `gear-machine`, `lantern-corridors`, `breaker-panel`, `workshop-bench`, `bike-stand`.
- Rides under every anchor and beacon; it belongs to no owner and no technique.
- Implementation props: none attach to it. Its sibling fixed channel is `climb-picture`; the optional channel is `trap-door`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: one rectangular flat-weave wool rug, 180 by 120 cm, lying flat on a plain neutral studio ground — a solid warm-amber field with two pale cream concentric border stripes running unbroken around all four edges, bound edges, no fringe. Four views: three-quarter hero from standing eye height, straight-on view from above the near edge, a low profile view showing how flat and thin it lies, and a 200-px thumbnail crop. Below, a state strip of the three variants side by side at the same scale: a soft green rug with one cream stripe, the warm amber rug with two, a deep red rug with three.

[DETAIL] Fields: green #8DBB8A, amber #D9A441, red #9B2C2C; stripes cream #EDE3D1, 5 cm wide, 4 cm apart, 8 cm in from the edge, woven flat; pile under 1 cm, matte; every stripe fully visible and countable; the house key light from high front-left, rug in soft neutral fill.

[NEGATIVE] No text, numerals or motifs; no characters, feet or hands; no room, furniture or wall picture; no fringe or tassels; no second rug; no pattern in the field; no glow, no static texture; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm pantry — one straight run of identical unnumbered honey-pine lidded bins running from the door end toward the far wall, warm-oak floorboards, cream plaster walls. On the floor, underfoot and partly beneath the base of the bin run, a warm amber flat-weave rug with two pale cream border stripes; its near long edge fully clear so both stripes are countable; the rug lies in the soft neutral fill beside the light pool, never in the brightest wash. One small plain-framed unlit landscape picture of a straight run of garden steps hangs on a side wall. The house key light rakes in from beside and above the doorway at 45°, the bins casting short shadows; nothing else in the room.

[NEGATIVE] No people, no second rug or mat, no other green, amber or red object, no fringe, no text, no glow.

## For the room author
- Reference in the spec as `difficulty: easy | medium | hard`; the `[RUG]` block (≤12 words) renders it verbatim in this shape: `[RUG] <green|amber|red> rug with <1|2|3> border stripes, in neutral fill or shadow, underfoot, partly under furniture, one full edge and its stripe band clear, understated.` It is placed last of all blocks — never before `[TRAP]`, `[MODIFIERS]` or `[WITNESS]` — and it is never dropped; when space is short it moves up to directly after `[DATA]`. No §3.6 paste block exists for a channel.
