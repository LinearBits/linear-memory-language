# Overlap correction — `overlap-correction`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** subtracting the shared intersection once when combining two totals
- **Visible evidence:** Leo lifts one edge of each of two translucent cloth rectangles over a plain tabletop. Their offset overlap forms a clearly doubled central patch, while each cloth has a separate single-layer end and all four outer edges remain visible.
- **Inference (2 hops):** the shared middle belongs to both coverings and would enter both totals; remove one count of that overlap to count the union once.
- **Code idea:** count(A union B) = count(A) + count(B) - count(A intersection B), for finite sets or a compatible additive measure.
- **Use when:** The reference uses two-set inclusion-exclusion or removes double-counted overlap from compatible quantities. Authoring limits: The two separate extents and their shared part must be visible through real layered material, not color alone. This is not geometric area unless the reference counts area, nor the complete formula for three or more sets. Do not replace the booking-board interval beacon when that independently fires; this cue supports its arithmetic only when the actual code subtracts overlap.
- **Collision guard:** Both cloths' separate extents and crossing edges reveal a shared double-layer patch; two disjoint coverings require no correction.
- **Scene budget:** One existing human; the two overlapping cloths form one comparison DATA group on existing furniture. No separate Venn diagram, labels or counting board.

## Canonical references

- [leo character sheet](../../../memory-language/characters/leo/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/leo/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm worktable, one soft light. Canonical Leo, huge round glasses, olive jacket and oversized boots, holds up a near corner of each of TWO translucent woven cloth rectangles lying offset across one plain table. Show a broad central DOUBLE-LAYER patch with both physical fabric edges crossing it, plus a broad SINGLE-LAYER end on each side. Mesh and thickness make the overlap clear even without color; all outer boundaries stay visible. Leo bends toward the doubled patch, brows lifted, lips closed in a slight smile, shoulders forward, one cloth corner in each hand. No printed sets, diagram circles, numbers, arrows, extra cloths or people.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Both cloths' separate extents and crossing edges reveal a shared double-layer patch; two disjoint coverings require no correction.
[BUDGET] One existing human; the two overlapping cloths form one comparison DATA group on existing furniture. No separate Venn diagram, labels or counting board.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:overlap-correction] <room-specific visible evidence and its consequence> Both cloths' separate extents and crossing edges reveal a shared double-layer patch; two disjoint coverings require no correction.
```

Room placement: The reference uses two-set inclusion-exclusion or removes double-counted overlap from compatible quantities. Authoring limits: The two separate extents and their shared part must be visible through real layered material, not color alone. This is not geometric area unless the reference counts area, nor the complete formula for three or more sets. Do not replace the booking-board interval beacon when that independently fires; this cue supports its arithmetic only when the actual code subtracts overlap.

Room budget: One existing human; the two overlapping cloths form one comparison DATA group on existing furniture. No separate Venn diagram, labels or counting board.

## Retrieval check

- **Question:** Which part would be counted twice if you simply added both cloth totals?
- **Hint:** Follow each separate cloth through the middle and compare the number of layers there.
- **Answer:** subtracting the shared intersection once when combining two totals
- **Near miss:** Adding two disjoint groups without adjustment
- **The near miss would require:** no shared members or covered region; the central patch visibly belongs to both cloth extents

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/overlap-correction` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
