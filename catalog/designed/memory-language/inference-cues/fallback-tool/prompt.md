# Fallback tool — `fallback-tool`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** switching to an available alternative when the preferred operation fails
- **Visible evidence:** Leo finishes mixing batter with a fork while a visibly broken whisk lies beside the same bowl. The whisk's detached wires cannot stir, while the fork is immersed in the batter and leaves the active mixing furrow.
- **Inference (2 hops):** the preferred tool cannot complete the job; the working alternative continues the same required task.
- **Code idea:** Attempt the primary operation; on the documented recoverable failure, run the compatible fallback. Propagate failures outside that fallback contract.
- **Use when:** The reference explicitly provides an alternate implementation, resource or recovery path that still satisfies the task after a defined primary failure. Authoring limits: Show a failed primary and a functioning substitute on the same job. A retry uses the original operation; an unrelated second task is not fallback. No promise of equal speed, quality or side-effect safety follows unless the reference provides it; account for partial primary effects before retrying or switching.
- **Collision guard:** A visibly broken primary tool lies unused while a different working tool continues the same task; another attempt with the broken tool fails.
- **Scene budget:** One existing human; failed and active tools plus the bowl are one relationship DATA group on existing furniture. No extra helper human.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm kitchen workshop, one soft light. Canonical Leo, eight-year-old with huge round glasses, olive jacket and oversized boots, uses an ordinary fork to stir thick batter in one bowl. A broken whisk lies immediately beside the SAME bowl: its detached bent wire head sits visibly separate from its useless handle. The working fork is immersed, pulling one clear mixing furrow through the batter. Leo has level brows, relaxed lids, a small closed smile, head lowered to the useful fork, shoulders unbunched and weight leaning steadily into the substitute tool. The tiny successful fork beside the grand failed whisk makes the joke. No second bowl, working replacement whisk, arrows, labels or extra people.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] A visibly broken primary tool lies unused while a different working tool continues the same task; another attempt with the broken tool fails.
[BUDGET] One existing human; failed and active tools plus the bowl are one relationship DATA group on existing furniture. No extra helper human.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:fallback-tool] <room-specific visible evidence and its consequence> A visibly broken primary tool lies unused while a different working tool continues the same task; another attempt with the broken tool fails.
```

Room placement: The reference explicitly provides an alternate implementation, resource or recovery path that still satisfies the task after a defined primary failure. Authoring limits: Show a failed primary and a functioning substitute on the same job. A retry uses the original operation; an unrelated second task is not fallback. No promise of equal speed, quality or side-effect safety follows unless the reference provides it; account for partial primary effects before retrying or switching.

Room budget: One existing human; failed and active tools plus the bowl are one relationship DATA group on existing furniture. No extra helper human.

## Retrieval check

- **Question:** How can the job continue after the whisk breaks?
- **Hint:** Find the failed preferred tool and the different tool now doing its actual work.
- **Answer:** switching to an available alternative when the preferred operation fails
- **Near miss:** Retrying the same failed primary operation unchanged
- **The near miss would require:** another attempt with the original tool; the broken whisk remains unused while a different functioning tool takes over

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/fallback-tool` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
