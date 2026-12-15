# Conserved transfer — `conserved-transfer`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a transfer redistributes a quantity while preserving its total
- **Visible evidence:** Tya moves one solid piece of clay from the belly of one simple clay figure into the other figure's belly. The donor's fresh cavity matches the transferred piece exactly, and every visible scrap stays on the closed work tray.
- **Inference (2 hops):** the receiver gains the same clay the donor loses; distribution changes while the combined amount stays constant.
- **Code idea:** Transfer delta with a' = a - delta and b' = b + delta, so a' + b' = a + b, under the reference's domain and no-loss assumptions.
- **Use when:** The reference relies on a conserved sum, balanced exchange or redistribution within a closed modeled system. Authoring limits: Show equal loss and gain as the same transferred material, without hidden sources or discarded scraps. Do not infer that each individual value stays constant, or that floating-point arithmetic, real-world transfers and external fees conserve exactly without assumptions. These plain clay figurines are objects, never extra cast humans or minions.
- **Collision guard:** The donor's missing cavity exactly matches the single piece entering the receiver; no extra material or discarded scraps appear.
- **Scene budget:** One existing human; the two clay figures, matching cavity and transferred piece form one DATA group. A shallow work tray contains the transfer but is not an accumulation vessel.

## Canonical references

- [tya character sheet](../../../memory-language/characters/tya/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/tya/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, moves ONE chunky clay piece from the belly of one simple featureless clay figurine into the belly of another. The donor has a large fresh scalloped cavity that EXACTLY matches the piece still visible between Tya's hands and the receiver's new belly. Both figurines stand on the same shallow plain work tray; no scraps or outside clay exist. Tya's brows lift, eyes follow the transferred lump, lips form a small closed smile, shoulders turn with her hands and weight shifts toward the receiver. The paired hollow and bulge carry the joke. No scales, measuring marks, extra people, arrows or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] The donor's missing cavity exactly matches the single piece entering the receiver; no extra material or discarded scraps appear.
[BUDGET] One existing human; the two clay figures, matching cavity and transferred piece form one DATA group. A shallow work tray contains the transfer but is not an accumulation vessel.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:conserved-transfer] <room-specific visible evidence and its consequence> The donor's missing cavity exactly matches the single piece entering the receiver; no extra material or discarded scraps appear.
```

Room placement: The reference relies on a conserved sum, balanced exchange or redistribution within a closed modeled system. Authoring limits: Show equal loss and gain as the same transferred material, without hidden sources or discarded scraps. Do not infer that each individual value stays constant, or that floating-point arithmetic, real-world transfers and external fees conserve exactly without assumptions. These plain clay figurines are objects, never extra cast humans or minions.

Room budget: One existing human; the two clay figures, matching cavity and transferred piece form one DATA group. A shallow work tray contains the transfer but is not an accumulation vessel.

## Retrieval check

- **Question:** What stays unchanged while one belly shrinks and the other grows?
- **Hint:** Match the missing material to the very same piece entering the other figure.
- **Answer:** a transfer redistributes a quantity while preserving its total
- **Near miss:** Increasing the total amount by creating new material
- **The near miss would require:** a new external source or material appearing without a matching loss; this receiver gains the same piece missing from the donor

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/conserved-transfer` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
