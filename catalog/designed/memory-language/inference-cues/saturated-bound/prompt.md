# Saturated bound — `saturated-bound`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a result stays at a defined bound when further input would exceed it
- **Visible evidence:** Bruno pushes a flat dough press onto two solid spacer blocks. Both edges of the plate already rest on the spacers, leaving a fixed visible thickness of dough below; his extra force cannot move the plate past them.
- **Inference (2 hops):** the physical stop has been reached; further pressure leaves the output at that limit.
- **Code idea:** Clamp a value with result = min(upper, max(lower, value)); once value is beyond a bound, further movement in that direction leaves result at that bound.
- **Use when:** The reference explicitly clamps, saturates, caps or floors a computed value under fixed bounds. Authoring limits: Both a reached bound and attempted further change must be visible. This is not overflow wraparound, rejection, input truncation or a proof that every repeated operation is idempotent. Unlike idempotent-press, the limit constrains a range of increasing inputs rather than matching one completed shape. No gears or numbered ruler.
- **Collision guard:** Both plate edges already touch solid stops while further force is applied; the output stays at the bound instead of wrapping around.
- **Scene budget:** One existing human; dough, press plate and its integral stop blocks form one setting mechanism plus one DATA group. Charge a new mechanism as an element if it is not existing furniture.

## Canonical references

- [bruno character sheet](../../../memory-language/characters/bruno/sheet.png)

Use the referenced face, hair, costume, materials, and palette. Changes expressly required by the cue preserve that identity; a person in a photograph is the same character. A carrier animal has no ownership of an algorithm: the visible carrying, key match, and retained answer carry the meaning.

## RENDER PROMPT — reference sheet

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 4:3; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/bruno/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm baking workshop, one soft light. Canonical Bruno, bald muscular man with beard and black UNO tee, pushes both palms hard on a simple flat hand-press plate above dough. Two thick solid wooden spacer blocks flank the dough; BOTH plate edges already sit flush on those blocks, visibly fixing the remaining dough thickness. No gap exists between plate and stops and no plate part can pass them. Bruno's brows pinch, lips press closed, shoulders rise and knees bend under exaggerated useless effort, gaze fixed on the stopped plate. The solid stops stay straight and unbroken. No cracks, gears, scale markings, arrows, extra people or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Both plate edges already touch solid stops while further force is applied; the output stays at the bound instead of wrapping around.
[BUDGET] One existing human; dough, press plate and its integral stop blocks form one setting mechanism plus one DATA group. Charge a new mechanism as an element if it is not existing furniture.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:saturated-bound] <room-specific visible evidence and its consequence> Both plate edges already touch solid stops while further force is applied; the output stays at the bound instead of wrapping around.
```

Room placement: The reference explicitly clamps, saturates, caps or floors a computed value under fixed bounds. Authoring limits: Both a reached bound and attempted further change must be visible. This is not overflow wraparound, rejection, input truncation or a proof that every repeated operation is idempotent. Unlike idempotent-press, the limit constrains a range of increasing inputs rather than matching one completed shape. No gears or numbered ruler.

Room budget: One existing human; dough, press plate and its integral stop blocks form one setting mechanism plus one DATA group. Charge a new mechanism as an element if it is not existing furniture.

## Retrieval check

- **Question:** Why does more pressure stop making the dough any thinner?
- **Hint:** Follow the plate's edges to the solid surfaces that now support them.
- **Answer:** a result stays at a defined bound when further input would exceed it
- **Near miss:** Arithmetic wrapping around after exceeding a limit
- **The near miss would require:** a value reappearing at the other end of its range; this output remains fixed at the same reached bound

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/saturated-bound` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
