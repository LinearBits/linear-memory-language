# Local recompute — `local-recompute`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** recomputing the affected part while preserving unaffected valid results
- **Visible evidence:** Ness replaces one charred muffin in a shallow serving tray with one fresh muffin. The removed burnt muffin sits directly beside its uniquely empty recess, while the other finished muffins remain untouched in their fitted places.
- **Inference (2 hops):** only this result became unusable; replacing its affected part preserves the still-valid neighboring results.
- **Code idea:** Mark the affected result and its dependency closure dirty, recompute those results, and retain unaffected results whose dependencies remain valid.
- **Use when:** The reference explicitly tracks dependencies, patches a changed subresult, or performs incremental recomputation with known unaffected work. Authoring limits: Show one damaged result, its exact replacement site and preserved good results. A generic choice from a row is greedy-grab, and a total rebuild is not local recomputation. The picture does not prove that arbitrary neighbors are independent: the reference must justify the affected dependency closure. Never promise every update touches only one cell.
- **Collision guard:** One damaged result and its exact replacement site appear beside untouched valid neighbors; replacing everything or simply choosing a best item fails.
- **Scene budget:** One existing human and one DATA group containing the tray's results and the removed/replacement pair; the tray is not a retained DP table unless the DP owner/beacon independently fires.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workbench, one soft light. Canonical Ness, long dark curls, black jacket, gold badge, lowers ONE fresh muffin into the only empty fitted recess of a shallow plain serving tray. Its one charred collapsed predecessor lies immediately beside that recess; three intact finished muffins remain untouched in their snug places. Her other hand stays clear of the good muffins. Ness has level brows, a small closed smile, shoulders relaxing, head and gaze lowered to the one precise replacement, weight leaning gently into that action. The blackened predecessor and fresh replacement make a comic pair. No oven glow, whole new batch, discarded good food, arrows, numbers or text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] One damaged result and its exact replacement site appear beside untouched valid neighbors; replacing everything or simply choosing a best item fails.
[BUDGET] One existing human and one DATA group containing the tray's results and the removed/replacement pair; the tray is not a retained DP table unless the DP owner/beacon independently fires.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:local-recompute] <room-specific visible evidence and its consequence> One damaged result and its exact replacement site appear beside untouched valid neighbors; replacing everything or simply choosing a best item fails.
```

Room placement: The reference explicitly tracks dependencies, patches a changed subresult, or performs incremental recomputation with known unaffected work. Authoring limits: Show one damaged result, its exact replacement site and preserved good results. A generic choice from a row is greedy-grab, and a total rebuild is not local recomputation. The picture does not prove that arbitrary neighbors are independent: the reference must justify the affected dependency closure. Never promise every update touches only one cell.

Room budget: One existing human and one DATA group containing the tray's results and the removed/replacement pair; the tray is not a retained DP table unless the DP owner/beacon independently fires.

## Retrieval check

- **Question:** Why are the good muffins left in place while just this one is replaced?
- **Hint:** Find the damaged result, its empty site, and the neighboring results that remain usable.
- **Answer:** recomputing the affected part while preserving unaffected valid results
- **Near miss:** Rebuilding every result after any local change
- **The near miss would require:** valid neighboring results also being discarded or remade; these remain intact and untouched while only the affected site changes

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/local-recompute` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
