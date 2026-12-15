# Idempotent press — `idempotent-press`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** repeating the same operation leaves the state unchanged after its first successful application
- **Visible evidence:** Bruno presses a broad star stamp back into its already complete hardened star impression. The stamp fits the visible finished contour exactly and its flat shoulders rest against the slab; the slab neither gains another mark nor moves deeper.
- **Inference (2 hops):** the requested shape is already fully established; applying the same press again preserves that result.
- **Code idea:** For the same operation and relevant state, applying f twice has the same effect as applying it once: f(f(state)) = f(state).
- **Use when:** The reference specifies a state-setting operation or deduplicated request whose repetition has the same observable effect under its stated conditions. Authoring limits: Show an already complete matching result, a repeated operation and no accumulating change. Do not equate idempotence with purity, exactly-once execution, an unchanged return value, or immunity to different requests and external side effects. A fixed capacity limit alone is saturated-bound; here the completed result matches this exact operation.
- **Collision guard:** The same stamp fits one already-complete impression without deepening or adding marks; a generic hard limit alone is insufficient.
- **Scene budget:** One existing human and one DATA group containing the stamped slab and its matching stamp; no duplicate person or before-and-after picture.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm craft workshop, one soft light. Canonical Bruno, bald muscular man, beard, black UNO tee, comically leans his weight onto a plain hand stamp whose broad star die is seated in an ALREADY complete hardened star impression. Show the finished star contour all around the matching die, perfectly aligned, with the stamp's wide flat shoulders resting on the slab so the die cannot deepen it. The slab stays whole with exactly one crisp star impression and no new mark, crack or loose material. Bruno has level brows, half-lowered lids, a small closed smile and shoulders settled over both hands, gaze on the unchanged fit. No second impression, extra people, gears, arrows or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] The same stamp fits one already-complete impression without deepening or adding marks; a generic hard limit alone is insufficient.
[BUDGET] One existing human and one DATA group containing the stamped slab and its matching stamp; no duplicate person or before-and-after picture.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:idempotent-press] <room-specific visible evidence and its consequence> The same stamp fits one already-complete impression without deepening or adding marks; a generic hard limit alone is insufficient.
```

Room placement: The reference specifies a state-setting operation or deduplicated request whose repetition has the same observable effect under its stated conditions. Authoring limits: Show an already complete matching result, a repeated operation and no accumulating change. Do not equate idempotence with purity, exactly-once execution, an unchanged return value, or immunity to different requests and external side effects. A fixed capacity limit alone is saturated-bound; here the completed result matches this exact operation.

Room budget: One existing human and one DATA group containing the stamped slab and its matching stamp; no duplicate person or before-and-after picture.

## Retrieval check

- **Question:** What does pressing this exact finished impression again change?
- **Hint:** Look for any new mark, extra depth or changed contour after the same stamp fits again.
- **Answer:** repeating the same operation leaves the state unchanged after its first successful application
- **Near miss:** An operation that accumulates a new change on every repeat
- **The near miss would require:** another mark or additional deformation after the repeat; the same completed impression and fixed seating leave the result unchanged

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/idempotent-press` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
