# All-results join — `all-results-join`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** waiting for every required distinct task before consuming their combined results
- **Visible evidence:** Ness steadies a serving tray with three distinctly shaped recesses: a bread plate and a fruit bowl fill two, while the third soup-bowl recess is empty. The matching soup bowl is visibly only half filled under a still-pouring pot beside the tray; the completed two dishes remain held back with the tray.
- **Inference (2 hops):** the combined meal requires three different results; the two completed dishes must wait for the remaining soup task.
- **Code idea:** Start the required distinct jobs, await all required completions, then build or consume their combined result. Failure and cancellation follow the reference API's explicit policy.
- **Use when:** The reference uses a join, barrier or aggregate await across distinct required tasks whose results are needed together. Authoring limits: Show distinct outputs, the complete required set and one visibly unfinished member. shared-result has matching requests for one job; this has different jobs for one combined use. Do not infer atomic side effects, simultaneous start, all-or-nothing transactions, or that every await-all API waits after a failure. No second serving trip begins early.
- **Collision guard:** Two distinct finished dishes wait beside the missing third place and its still-unfinished dish; matching callers sharing one job is different.
- **Scene budget:** One existing human; the three result sites and outputs form one DATA group, with the unfinished vessel belonging to existing kitchen/workshop furniture or charged as one additional element.

## Canonical references

- [ness character sheet](../../../memory-language/characters/ness/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/ness/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workbench, one soft light. Canonical Ness, dark curls, black jacket, gold badge, holds a serving tray with THREE distinct fitted recesses. A finished bread plate fills one and a fruit bowl fills another; the clearly bowl-shaped third recess is empty. Directly beside it, the matching soup bowl is only HALF filled under a tilted pot whose thick stream is still pouring; the pot rests on a simple fixed cradle, no unseen hand. Ness waits with the whole tray, brows gently pinched, closed mouth, shoulders braced and gaze on the unfinished bowl. Keep bread, fruit and missing soup visibly different. No extra diners, duplicated dishes, moving finished food, gears, arrows or text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Two distinct finished dishes wait beside the missing third place and its still-unfinished dish; matching callers sharing one job is different.
[BUDGET] One existing human; the three result sites and outputs form one DATA group, with the unfinished vessel belonging to existing kitchen/workshop furniture or charged as one additional element.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:all-results-join] <room-specific visible evidence and its consequence> Two distinct finished dishes wait beside the missing third place and its still-unfinished dish; matching callers sharing one job is different.
```

Room placement: The reference uses a join, barrier or aggregate await across distinct required tasks whose results are needed together. Authoring limits: Show distinct outputs, the complete required set and one visibly unfinished member. shared-result has matching requests for one job; this has different jobs for one combined use. Do not infer atomic side effects, simultaneous start, all-or-nothing transactions, or that every await-all API waits after a failure. No second serving trip begins early.

Room budget: One existing human; the three result sites and outputs form one DATA group, with the unfinished vessel belonging to existing kitchen/workshop furniture or charged as one additional element.

## Retrieval check

- **Question:** Why is the ready bread and fruit still waiting on the tray?
- **Hint:** Compare the tray's complete set of places with the one distinct dish still being finished.
- **Answer:** waiting for every required distinct task before consuming their combined results
- **Near miss:** Matching callers sharing one unfinished computation
- **The near miss would require:** identical requests converging on the same output; this tray requires three different results and is missing one of them

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/all-results-join` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
