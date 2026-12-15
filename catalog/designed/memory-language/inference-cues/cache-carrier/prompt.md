# Cache carrier — `cache-carrier`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** retrieval of a completed saved answer for the same request instead of computing it again
- **Visible evidence:** An uncostumed floppy-eared golden dog carries a shallow fitted tray with several completed clay pieces in differently shaped recesses. Ness holds an empty scalloped mold toward it; the dog's nose is already under the one finished scalloped piece that fits, while the unused lump and shaping tool stay untouched beside her.
- **Inference (2 hops):** this exact request matches a finished answer already carried; retrieve that answer and skip the work.
- **Code idea:** if key in cache: return cache[key]; otherwise compute, save cache[key] = result, then return result.
- **Use when:** The reference solution reuses a completed result keyed by the same input or state. Top-down DP still requires its big-head beacon; general caching does not become DP. Authoring limits: Show the matching request, completed answer and untouched recomputation together. Carrying arbitrary goods proves transport only. No basket, graduated vessel, owner costume, human minion or unfinished job; the fitted tray is not a DP table by itself. Cache expiry, eviction and cache-miss behavior require their own evidence.
- **Collision guard:** Show an exact matching request, a finished saved answer and untouched recomputation; a generic load proves only transport.
- **Scene budget:** The helper dog costs one character and one element including its fitted tray; its completed answers cost one DATA element, total two before the requester. Reuse an existing requester; a separate request group counts if not part of the existing work.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm workshop, one soft light. Canonical Ness, teen detective with long dark curls, black jacket and gold lapel badge, holds an empty scalloped clay mold in one hand. An uncostumed floppy-eared golden dog presents a shallow fitted back tray with three finished clay shapes in separate matching recesses. Its nose nudges the exact scalloped piece toward her matching mold. Untouched clay and an unused shaping tool sit beside her. Her knowing closed smile and the dog's eager whole-body lean make the ready answer funny. No basket, jars, labels, text, numbers, arrows, extra animals or extra pictures.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Show an exact matching request, a finished saved answer and untouched recomputation; a generic load proves only transport.
[BUDGET] The helper dog costs one character and one element including its fitted tray; its completed answers cost one DATA element, total two before the requester. Reuse an existing requester; a separate request group counts if not part of the existing work.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:cache-carrier] <room-specific visible evidence and its consequence> Show an exact matching request, a finished saved answer and untouched recomputation; a generic load proves only transport.
```

Room placement: The reference solution reuses a completed result keyed by the same input or state. Top-down DP still requires its big-head beacon; general caching does not become DP. Authoring limits: Show the matching request, completed answer and untouched recomputation together. Carrying arbitrary goods proves transport only. No basket, graduated vessel, owner costume, human minion or unfinished job; the fitted tray is not a DP table by itself. Cache expiry, eviction and cache-miss behavior require their own evidence.

Room budget: The helper dog costs one character and one element including its fitted tray; its completed answers cost one DATA element, total two before the requester. Reuse an existing requester; a separate request group counts if not part of the existing work.

## Retrieval check

- **Question:** Why can the detective leave the clay and tool untouched?
- **Hint:** Compare her empty shape with the finished pieces already on the dog's tray.
- **Answer:** retrieval of a completed saved answer for the same request instead of computing it again
- **Near miss:** Transport of unrelated objects
- **The near miss would require:** a load unrelated to the request; here the exact request-to-answer match and untouched recomputation show why this particular saved piece is returned

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/cache-carrier` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
