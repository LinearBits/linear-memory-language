# Partial batch — `partial-batch`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a nonempty remainder needs one additional capacity-limited group
- **Visible evidence:** Tya packs three cupcakes into two identical boxes, each with exactly two fitted cupcake wells. One box is full with two cupcakes; the third cupcake occupies one well of the second box while its other well remains empty.
- **Inference (2 hops):** one full box cannot hold the remaining cupcake; the partial remainder still consumes a second box.
- **Code idea:** For n >= 0 items and integer capacity c > 0, groups = n // c + (1 if n % c != 0 else 0), equivalently ceil(n / c). Empty input needs zero groups.
- **Use when:** The reference groups non-divisible work into pages, chunks, packages or fixed-size batches and counts the final partial group. Authoring limits: Every capacity well and all items must be countable. The unused final space proves rounding up, not wasted input or an off-by-one error. Do not use floor division for a positive remainder or add an extra group when n is exactly divisible. The boxes are data containers, never BFS baskets.
- **Collision guard:** All three items and both two-slot boxes remain countable; the last box has one occupied well and one empty well.
- **Scene budget:** One existing human; three items and the two visibly capacity-limited boxes form one DATA group on existing furniture.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen table, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, packs exactly THREE cupcakes into exactly TWO identical shallow boxes. Each box has exactly TWO large fitted circular wells. The first box is full with two cupcakes; Tya places the third cupcake into one well of the second box, whose other well is clearly empty. Keep every well visible from a three-quarter view; no lid hides capacity. Tya has lifted brows, a small closed smile, head tilted at the comically lonely last cupcake, shoulders relaxed and weight forward over the placement. No spare cupcakes, baskets, numeric labels, arrows or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] All three items and both two-slot boxes remain countable; the last box has one occupied well and one empty well.
[BUDGET] One existing human; three items and the two visibly capacity-limited boxes form one DATA group on existing furniture.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:partial-batch] <room-specific visible evidence and its consequence> All three items and both two-slot boxes remain countable; the last box has one occupied well and one empty well.
```

Room placement: The reference groups non-divisible work into pages, chunks, packages or fixed-size batches and counts the final partial group. Authoring limits: Every capacity well and all items must be countable. The unused final space proves rounding up, not wasted input or an off-by-one error. Do not use floor division for a positive remainder or add an extra group when n is exactly divisible. The boxes are data containers, never BFS baskets.

Room budget: One existing human; three items and the two visibly capacity-limited boxes form one DATA group on existing furniture.

## Retrieval check

- **Question:** How many boxes are needed even though the last one is only half full?
- **Hint:** Count each box's capacity, then find the item left after the first full group.
- **Answer:** a nonempty remainder needs one additional capacity-limited group
- **Near miss:** Discarding the remainder and counting only full groups
- **The near miss would require:** permission to omit the leftover item; this third cupcake must be packed and therefore needs the partial second box

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/partial-batch` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
