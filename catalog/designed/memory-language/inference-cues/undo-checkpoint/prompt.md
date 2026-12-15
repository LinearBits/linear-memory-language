# Undo checkpoint — `undo-checkpoint`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** restoration of the recorded state that existed before a trial change
- **Visible evidence:** Ness presses one bent clay star back into a retained fitted mold with a matching scalloped point. A broad thumb-sized dent identifies the same altered star. A discarded bending jig beside it follows the star's trial bend; the reseated part has recovered its earlier contour, and the remaining bent point is next.
- **Inference (2 hops):** the fitted mold preserves the earlier state; reseating the same altered piece restores that checkpoint after the trial.
- **Code idea:** before = snapshot(state); try the change; on rollback restore state from before, including every field the trial changed.
- **Use when:** The reference saves and restores state around an attempted change, such as rollback or a backtracking checkpoint. Authoring limits: The unchanged mold must visibly preserve the distinctive prior shape and the same altered piece must return to it. General repair or a new lookalike piece is not rollback. Existing sad-return still names a failed branch; this cue adds the recorded state needed to restore it, never another set of footprints. Do not imply that returning an object to its location restores hidden data.
- **Collision guard:** The same distinctive altered piece re-enters its unchanged prior-state mold; a new replacement or merely returning to a location fails.
- **Scene budget:** One existing human plus the altered piece as DATA; a separate retained mold costs one element if not already part of the setting. The trial jig belongs to the same staged DATA group.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, presses ONE bent soft clay star back into its unchanged fitted mold. Show a large scalloped point matching the mold's contour and a broad thumb-sized dent identifying the same altered star. One reseated side has regained the mold's original contour; the final bent point is still outside. A discarded bending jig beside them visibly matches the attempted bend. Ness holds a closed relieved smile, shoulders relaxing as the stubborn point comically resists. No second star, new replacement, footprints, gears, labels, text or arrows.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] The same distinctive altered piece re-enters its unchanged prior-state mold; a new replacement or merely returning to a location fails.
[BUDGET] One existing human plus the altered piece as DATA; a separate retained mold costs one element if not already part of the setting. The trial jig belongs to the same staged DATA group.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:undo-checkpoint] <room-specific visible evidence and its consequence> The same distinctive altered piece re-enters its unchanged prior-state mold; a new replacement or merely returning to a location fails.
```

Room placement: The reference saves and restores state around an attempted change, such as rollback or a backtracking checkpoint. Authoring limits: The unchanged mold must visibly preserve the distinctive prior shape and the same altered piece must return to it. General repair or a new lookalike piece is not rollback. Existing sad-return still names a failed branch; this cue adds the recorded state needed to restore it, never another set of footprints. Do not imply that returning an object to its location restores hidden data.

Room budget: One existing human plus the altered piece as DATA; a separate retained mold costs one element if not already part of the setting. The trial jig belongs to the same staged DATA group.

## Retrieval check

- **Question:** What lets the detective recover the shape from before the bend?
- **Hint:** Compare the unchanged recess, its distinctive scalloped point, and the part being reseated.
- **Answer:** restoration of the recorded state that existed before a trial change
- **Near miss:** Replacement with a newly made lookalike
- **The near miss would require:** a second newly made piece while the altered original stays separate; here the same distinctive bent piece is reseated in its unchanged prior-state mold

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/undo-checkpoint` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
