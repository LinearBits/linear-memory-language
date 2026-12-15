# Signature collision — `signature-collision`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** equal lookup signatures do not establish equality of the underlying keys
- **Visible evidence:** Leo opens two parcels with identical thick wrapping and the same large pressed scallop seal. One contains a banana and the other a small dumbbell; both same-looking exteriors remain unfolded beside their visibly different contents.
- **Inference (2 hops):** the outside signatures match while the underlying objects differ; matching signatures alone cannot prove equality.
- **Code idea:** When hash(a) = hash(b), still compare the actual keys with the reference equality rule before treating a and b as the same key.
- **Use when:** The reference handles hash collisions or uses a non-unique fingerprint as a filter before exact equality checking. Authoring limits: Both identical signatures and genuinely different underlying keys must be visible. Different values stored under the same legitimate key are not a hash collision; here the revealed objects represent the keys being compared. No claim about cryptographic security, randomness or collision probability follows from this example. Duplicate twins alone encode the duplicate modifier, not this failed equivalence.
- **Collision guard:** Equal outer signatures reveal different underlying keys; unlike duplicate twins, the actual objects differ despite their matching wrappers.
- **Scene budget:** One existing human and one comparison DATA group containing the two wrappers and their revealed contents; no independent signature board or label.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm worktable, one soft light. Canonical Leo, eight-year-old with huge round glasses, olive jacket and oversized boots, has opened two plainly identical thick paper parcels. Each wrapper carries the SAME large embossed scalloped seal and stays spread around its contents. One reveals a banana and the other a small dumbbell, unmistakably different shapes; both wrappers and seals remain visible together. Leo holds one wrapper edge in each hand, head tilted between the mismatched contents, brows high, mouth flattened closed, shoulders pulled back and weight on his heels. Make the identical exteriors and unlike interiors equally prominent. No written addresses, numbers, arrows, extra parcels or people.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Equal outer signatures reveal different underlying keys; unlike duplicate twins, the actual objects differ despite their matching wrappers.
[BUDGET] One existing human and one comparison DATA group containing the two wrappers and their revealed contents; no independent signature board or label.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:signature-collision] <room-specific visible evidence and its consequence> Equal outer signatures reveal different underlying keys; unlike duplicate twins, the actual objects differ despite their matching wrappers.
```

Room placement: The reference handles hash collisions or uses a non-unique fingerprint as a filter before exact equality checking. Authoring limits: Both identical signatures and genuinely different underlying keys must be visible. Different values stored under the same legitimate key are not a hash collision; here the revealed objects represent the keys being compared. No claim about cryptographic security, randomness or collision probability follows from this example. Duplicate twins alone encode the duplicate modifier, not this failed equivalence.

Room budget: One existing human and one comparison DATA group containing the two wrappers and their revealed contents; no independent signature board or label.

## Retrieval check

- **Question:** Why do these matching outer signatures still need a closer comparison?
- **Hint:** Compare the two seals, then compare the objects hidden beneath them.
- **Answer:** equal lookup signatures do not establish equality of the underlying keys
- **Near miss:** Matching signatures guarantee equal keys
- **The near miss would require:** equality of the underlying keys under the actual comparison rule; their matching outer marks hide visibly different objects

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/signature-collision` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
