# Order matters — `order-matters`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** exchanging the order of two operations can change the result
- **Visible evidence:** Tya compares two matching cupcakes with matching candles. On one, icing has flowed around and over the already-inserted candle; on the other, a clean candle passes through a fresh puncture in an already-set smooth icing cap.
- **Inference (2 hops):** icing after inserting the candle coats it, while inserting after icing leaves it clean; the reversed operation order gives different outcomes.
- **Code idea:** For the pictured input, f(g(x)) != g(f(x)); preserve the reference's required operation order instead of assuming the operations commute.
- **Use when:** The reference depends on sequencing two transformations, validates before mutating, or demonstrates noncommuting operations with an actual counterexample. Authoring limits: Both operation orders must leave visible physical evidence on otherwise matching inputs. Mere different outputs do not prove the order changed; input differences, tools and materials must be controlled. Do not infer which order is correct without the stated task. No left-to-right arrows: the evidence must survive mirroring. Candles remain unlit.
- **Collision guard:** Otherwise identical inputs show icing over one candle and a clean candle puncturing set icing; the physical traces must establish reversed order.
- **Scene budget:** One existing human; the two controlled outcomes form one comparison DATA group on existing furniture. No duplicated person, comic panels or temporal arrows.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm baking table, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, compares TWO otherwise identical cupcakes with identical UNLIT plain candles. On one cupcake, a thick poured icing layer visibly continues UP and OVER its already-inserted candle, coating the candle's sides. On the other, a clean candle has just been pushed through a crisp puncture in an already-set smooth icing cap; lifted crumbs of icing ring its clean shaft. Show both causal textures large. Tya's hands hover separately over the two results, brows raised, closed smile, head tilted between them and shoulders open. No flames, unequal ingredients, third cupcake, arrows, sequence numbers or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Otherwise identical inputs show icing over one candle and a clean candle puncturing set icing; the physical traces must establish reversed order.
[BUDGET] One existing human; the two controlled outcomes form one comparison DATA group on existing furniture. No duplicated person, comic panels or temporal arrows.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:order-matters] <room-specific visible evidence and its consequence> Otherwise identical inputs show icing over one candle and a clean candle puncturing set icing; the physical traces must establish reversed order.
```

Room placement: The reference depends on sequencing two transformations, validates before mutating, or demonstrates noncommuting operations with an actual counterexample. Authoring limits: Both operation orders must leave visible physical evidence on otherwise matching inputs. Mere different outputs do not prove the order changed; input differences, tools and materials must be controlled. Do not infer which order is correct without the stated task. No left-to-right arrows: the evidence must survive mirroring. Candles remain unlit.

Room budget: One existing human; the two controlled outcomes form one comparison DATA group on existing furniture. No duplicated person, comic panels or temporal arrows.

## Retrieval check

- **Question:** Why did the same two ingredients produce different candle surfaces?
- **Hint:** Decide which operation must have happened last from the icing's physical edges.
- **Answer:** exchanging the order of two operations can change the result
- **Near miss:** Two operations whose order never changes the result
- **The near miss would require:** equal results for both orders on the same input; these controlled examples leave different final surfaces

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/order-matters` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
