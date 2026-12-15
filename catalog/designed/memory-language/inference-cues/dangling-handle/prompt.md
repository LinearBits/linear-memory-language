# Dangling handle — `dangling-handle`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a surviving reference no longer identifies a live usable target
- **Visible evidence:** H raises a detached suitcase handle whose broken mounting stubs match the torn holes in a collapsed suitcase below. His lifting hand holds only the handle while the ruined case and its contents remain on the floor.
- **Inference (2 hops):** the handle survived the loss of its usable target; trying to use that handle cannot access the original intact object.
- **Code idea:** After the referent's lifetime ends, do not dereference the retained handle; validate its lifetime or generation, clear it, or obtain a fresh valid reference as the reference design requires.
- **Use when:** The reference explicitly discusses freed objects, expired resource handles or lifetime validation. Authoring limits: The detached handle and destroyed target connection must both be visible. A still-live but outdated result is stale-answer. Do not generalize manual-memory dangling pointers to strong references in garbage-collected systems, or claim every stale handle causes a crash. Broken transport alone is not an algorithm until its lifetime relation is supplied.
- **Collision guard:** The raised handle's broken attachments match the destroyed target below; a live but merely outdated result is a different relationship.
- **Scene budget:** One existing human; the detached handle, collapsed case and its contents are one relationship DATA group. No second character or replacement case.

## Canonical references

- [h character sheet](../../../memory-language/characters/h/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/h/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale entry room, one soft light. Canonical H, the tallest dad in the cast, navy shirt and gold star badge on a chain, has confidently lifted only a detached suitcase handle. Its two broken mounting stubs visibly match torn openings in the collapsed unusable suitcase lying below; the case and its contents remain fully on the floor. Keep a broad air gap between the raised handle and ruined case. H's brows are raised, mouth closed and flat, head and chest turned down toward the fallen target, one hand paused high and weight shifted onto his heels. The useless handle is the whole joke. No intact second suitcase, magical floating contents, pointer arrows, labels or text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] The raised handle's broken attachments match the destroyed target below; a live but merely outdated result is a different relationship.
[BUDGET] One existing human; the detached handle, collapsed case and its contents are one relationship DATA group. No second character or replacement case.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:dangling-handle] <room-specific visible evidence and its consequence> The raised handle's broken attachments match the destroyed target below; a live but merely outdated result is a different relationship.
```

Room placement: The reference explicitly discusses freed objects, expired resource handles or lifetime validation. Authoring limits: The detached handle and destroyed target connection must both be visible. A still-live but outdated result is stale-answer. Do not generalize manual-memory dangling pointers to strong references in garbage-collected systems, or claim every stale handle causes a crash. Broken transport alone is not an algorithm until its lifetime relation is supplied.

Room budget: One existing human; the detached handle, collapsed case and its contents are one relationship DATA group. No second character or replacement case.

## Retrieval check

- **Question:** Why does lifting this surviving handle no longer lift the intended object?
- **Hint:** Trace the handle's broken attachment points to the target that used to support them.
- **Answer:** a surviving reference no longer identifies a live usable target
- **Near miss:** A valid reference to an intact usable object
- **The near miss would require:** a live target still connected through a valid attachment; this handle remains while that target's usable connection is gone

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/dangling-handle` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
