# Pigeonhole overflow — `pigeonhole-overflow`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** more items than exclusive slots make a one-item-per-slot placement impossible
- **Visible evidence:** Ness and Bruno each fill one of exactly two narrow single-person chairs. Tya hovers in a half-squat between them, trying to sit, but there is no third chair or spare seat width. All three people and both occupied seats remain visible.
- **Inference (2 hops):** three people need three exclusive seats but only two exist; at least one must remain unseated or share a slot.
- **Code idea:** With n items and m slots, n > m rules out an injective assignment. If all n items are assigned anyway, at least one slot contains more than one item.
- **Use when:** The reference uses a counting argument about finite slots, duplicate values, collisions or impossibility of distinct placement. Authoring limits: Count every item and every usable slot. This does not identify which pair collides or claim failure when sharing is allowed. The chairs are slots and these are three ordinary cast participants, not a height-sorted people-as-data lineup. No impossible fourth human may be added to accommodate an anchor or witness.
- **Collision guard:** Exactly three people face two occupied single-person chairs; every item and exclusive slot must be visible, with no hidden spare capacity.
- **Scene budget:** Exactly three distinct canonical humans use all three character slots and three elements; the two chairs are one capacity DATA group. This cue normally belongs on its standalone card; omit it from any room requiring another character.

## Canonical references

- [ness character sheet](../../../memory-language/characters/ness/sheet.png)
- [tya character sheet](../../../memory-language/characters/tya/sheet.png)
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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/ness/sheet.png, memory-language/characters/tya/sheet.png, memory-language/characters/bruno/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm small sitting room, one soft light. Exactly THREE canonical humans and exactly TWO narrow single-person wooden chairs. Ness with dark curls, black jacket and gold badge completely occupies one chair; Bruno, bald bearded muscular man in black UNO tee, completely occupies the other. Tya, high ponytail and pink hoodie over T tee, hovers in an awkward half-squat in the small gap between the chairs, feet planted, arms braced outward without touching either person. Tya has raised brows and a small open mouth aimed at the absent seat; Ness and Bruno hold level brows and closed mouths, gazes on their fully occupied seats. Keep both chair silhouettes and every body unobscured. No extra seats, bench, height lineup, numerals, arrows or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Exactly three people face two occupied single-person chairs; every item and exclusive slot must be visible, with no hidden spare capacity.
[BUDGET] Exactly three distinct canonical humans use all three character slots and three elements; the two chairs are one capacity DATA group. This cue normally belongs on its standalone card; omit it from any room requiring another character.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:pigeonhole-overflow] <room-specific visible evidence and its consequence> Exactly three people face two occupied single-person chairs; every item and exclusive slot must be visible, with no hidden spare capacity.
```

Room placement: The reference uses a counting argument about finite slots, duplicate values, collisions or impossibility of distinct placement. Authoring limits: Count every item and every usable slot. This does not identify which pair collides or claim failure when sharing is allowed. The chairs are slots and these are three ordinary cast participants, not a height-sorted people-as-data lineup. No impossible fourth human may be added to accommodate an anchor or witness.

Room budget: Exactly three distinct canonical humans use all three character slots and three elements; the two chairs are one capacity DATA group. This cue normally belongs on its standalone card; omit it from any room requiring another character.

## Retrieval check

- **Question:** Can all three people each have their own seat here?
- **Hint:** Count people and count single-person seats, including whether either seat has spare capacity.
- **Answer:** more items than exclusive slots make a one-item-per-slot placement impossible
- **Near miss:** A distinct slot available for every item
- **The near miss would require:** at least three usable single-person slots or fewer people; this scene has three people and only two exclusive seats

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/pigeonhole-overflow` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
