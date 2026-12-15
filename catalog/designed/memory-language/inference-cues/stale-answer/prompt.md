# Stale answer — `stale-answer`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a previously saved answer invalidated by a changed dependency or request state
- **Visible evidence:** Ness holds a finished clay star above a now-widened hinged mold. The removed inner collar still fits that star exactly; its open catches and the larger exposed recess show the mold's change. The saved star leaves a broad visible gap in the new recess.
- **Inference (2 hops):** the saved star fitted the previous mold; after the mold changed, that answer no longer satisfies the current request.
- **Code idea:** Associate the cached result with its dependency revision; reuse it only when that revision still matches, otherwise invalidate it and recompute for the current state.
- **Use when:** The reference changes data on which a cached result depends, or explicitly versions a request whose earlier answer is no longer valid. Authoring limits: Show former compatibility and present mismatch together. A random wrong piece is not a stale answer; age or dust alone is not expiry. Unlike cache-carrier the stored result cannot satisfy this request. A changed dependency invalidates only the results that depend on it; do not imply that every edit clears every cache.
- **Collision guard:** Show the saved piece fitting the removed old contour but mismatching the changed request; age alone proves no invalidation.
- **Scene budget:** One existing human; the changed mold, removed fitted collar and saved star form one relationship DATA group. The bench is existing setting furniture. No second live copy or photograph.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale clay workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, holds a finished clay star over a much larger star recess in a hinged mold. A removed inner collar beside it fits the small saved star EXACTLY; its open catches and the exposed outer recess make the expansion unmistakable. A broad empty gap surrounds the old star above the new mold. Ness has raised brows, a flattened closed mouth, shoulders drawn back and weight on her rear foot, staring at the absurdly undersized answer. Keep all three contours large and unobscured. No text, numerals, arrows, clocks, extra people or diagrams.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Show the saved piece fitting the removed old contour but mismatching the changed request; age alone proves no invalidation.
[BUDGET] One existing human; the changed mold, removed fitted collar and saved star form one relationship DATA group. The bench is existing setting furniture. No second live copy or photograph.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:stale-answer] <room-specific visible evidence and its consequence> Show the saved piece fitting the removed old contour but mismatching the changed request; age alone proves no invalidation.
```

Room placement: The reference changes data on which a cached result depends, or explicitly versions a request whose earlier answer is no longer valid. Authoring limits: Show former compatibility and present mismatch together. A random wrong piece is not a stale answer; age or dust alone is not expiry. Unlike cache-carrier the stored result cannot satisfy this request. A changed dependency invalidates only the results that depend on it; do not imply that every edit clears every cache.

Room budget: One existing human; the changed mold, removed fitted collar and saved star form one relationship DATA group. The bench is existing setting furniture. No second live copy or photograph.

## Retrieval check

- **Question:** Why can this saved star no longer answer the current request?
- **Hint:** Compare the star first with the removed inner collar, then with the expanded recess.
- **Answer:** a previously saved answer invalidated by a changed dependency or request state
- **Near miss:** A valid cached answer ready to reuse
- **The near miss would require:** a stored result that still fits the current request; this star fits only the removed earlier contour

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/stale-answer` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
