# Shared result — `shared-result`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** coalescing matching simultaneous requests into one in-progress computation
- **Visible evidence:** Tya and Ben offer two identical empty scalloped molds at the same bench. Both molds point toward one half-shaped scalloped clay piece beneath one lowered press. A second unused press position is completely bare; both people lean expectantly toward the same unfinished piece, and Ben's other hand still holds his donut.
- **Inference (2 hops):** two matching requests are waiting on one unfinished job; they share its eventual result instead of starting the job twice.
- **Code idea:** if key in pending: await pending[key]; otherwise register exactly one task with the reference's concurrency-safe mechanism, let matching callers await it, and remove that same entry in guaranteed cleanup after success or failure.
- **Use when:** The reference design deduplicates overlapping work by key, such as an in-flight request or promise registry. Authoring limits: Both matching requests and exactly one visibly unfinished job must be present. A finished stored answer is cache-carrier; two people touching one object is shared-handle. No claim of result copying, caching after completion, cancellation safety or cross-process coordination without reference-code evidence.
- **Collision guard:** Two matching requests converge on exactly one unfinished job; a completed spare answer would mean cache retrieval instead.
- **Scene budget:** Two canonical human participants count as two characters and elements; the molds and their one matching workpiece form one DATA group. The bench or press must belong to the existing setting.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, friendly clay workshop, one soft light. Canonical Tya, small girl with high ponytail and pink hoodie over a T tee, and canonical Ben, broad kid in navy hoodie with badge and pink donut always in one hand, each offer one identical empty scalloped mold. Both molds converge on ONE half-shaped scalloped clay piece beneath ONE plain press, visibly unfinished. An adjacent unused work position is bare. Their eager forward leans and nearly touching noses make the shared anticipation funny; Ben keeps his donut in his other hand. No completed spare answer, duplicate job, gears, arrows, labels or readable text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Two matching requests converge on exactly one unfinished job; a completed spare answer would mean cache retrieval instead.
[BUDGET] Two canonical human participants count as two characters and elements; the molds and their one matching workpiece form one DATA group. The bench or press must belong to the existing setting.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:shared-result] <room-specific visible evidence and its consequence> Two matching requests converge on exactly one unfinished job; a completed spare answer would mean cache retrieval instead.
```

Room placement: The reference design deduplicates overlapping work by key, such as an in-flight request or promise registry. Authoring limits: Both matching requests and exactly one visibly unfinished job must be present. A finished stored answer is cache-carrier; two people touching one object is shared-handle. No claim of result copying, caching after completion, cancellation safety or cross-process coordination without reference-code evidence.

Room budget: Two canonical human participants count as two characters and elements; the molds and their one matching workpiece form one DATA group. The bench or press must belong to the existing setting.

## Retrieval check

- **Question:** Why are both people watching the same unfinished piece?
- **Hint:** Count the matching molds first, then count the jobs actually underway.
- **Answer:** coalescing matching simultaneous requests into one in-progress computation
- **Near miss:** Retrieval of an already completed cached answer
- **The near miss would require:** a finished saved answer already available; this piece is still visibly unfinished and both callers are waiting

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/shared-result` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
