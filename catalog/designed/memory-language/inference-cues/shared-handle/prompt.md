# Shared handle — `shared-handle`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** two references aliasing one mutable object, so a mutation is visible through both
- **Visible evidence:** Tya and Ben each grip a different broad handle molded into one continuous squishy clay ring. Tya's pull stretches the same ring all the way to Ben's handle; the unbroken material and one distinctive scalloped dent are visible between them. Ben keeps his donut safely in his other hand and leans back from the stretch.
- **Inference (2 hops):** both handles belong to the same object; changing it through one handle changes what the other holder sees.
- **Code idea:** b = a; mutate a; b observes the same mutation because a and b refer to one object.
- **Use when:** Object identity, references, shared mutable state or a shallow-copy pitfall is part of the reference explanation. Authoring limits: Show one continuous object with two attachment points, not two lookalike copies or a cord tying different objects. Handles are physical grips, never pointer arrows. No claim about threads, locks, ownership transfer, returned promises or deep-copy semantics beyond the shared object actually shown.
- **Collision guard:** Both handles belong to one continuous mutable body; two separate lookalikes or a connecting rope do not prove aliasing.
- **Scene budget:** Two existing human participants cost two characters and elements; the single object and its integral handles are one DATA group. No duplicate bodies or additional prop vocabulary.

## Canonical references

- [tya character sheet](../../../memory-language/characters/tya/sheet.png)
- [ben character sheet](../../../memory-language/characters/ben/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/tya/sheet.png, memory-language/characters/ben/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, bright human-scale workshop, one soft light. Canonical Tya with high ponytail and pink hoodie over T tee grips one broad handle of ONE continuous squishy clay ring. Canonical Ben, broad kid in navy hoodie with badge, grips its other integral handle with his free hand and keeps his pink donut in the other. Tya's one pull comically stretches the same visible unbroken ring into Ben's grip; one scalloped dent stays visible on the shared material. Tya looks intent; Ben leans back, mouth open toward the stretching ring. No second ring, ropes, arrows, gears, labels or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Both handles belong to one continuous mutable body; two separate lookalikes or a connecting rope do not prove aliasing.
[BUDGET] Two existing human participants cost two characters and elements; the single object and its integral handles are one DATA group. No duplicate bodies or additional prop vocabulary.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:shared-handle] <room-specific visible evidence and its consequence> Both handles belong to one continuous mutable body; two separate lookalikes or a connecting rope do not prove aliasing.
```

Room placement: Object identity, references, shared mutable state or a shallow-copy pitfall is part of the reference explanation. Authoring limits: Show one continuous object with two attachment points, not two lookalike copies or a cord tying different objects. Handles are physical grips, never pointer arrows. No claim about threads, locks, ownership transfer, returned promises or deep-copy semantics beyond the shared object actually shown.

Room budget: Two existing human participants cost two characters and elements; the single object and its integral handles are one DATA group. No duplicate bodies or additional prop vocabulary.

## Retrieval check

- **Question:** Why does the pull reach the other person's grip immediately?
- **Hint:** Trace the material between the two handles without lifting your eyes from it.
- **Answer:** two references aliasing one mutable object, so a mutation is visible through both
- **Near miss:** Two independent copies
- **The near miss would require:** two separate objects with no shared material; this scene shows a single continuous body joining both grips

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/shared-handle` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
