# Consumed token — `consumed-token`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a permission that becomes unusable after one successful redemption
- **Visible evidence:** Ness holds the two matching torn halves of a stiff wooden admission tab at a whole-tab-shaped entrance slot. The delivered clay prize already rests in the outlet below; neither separate half spans the slot's two widely spaced contact catches.
- **Inference (2 hops):** the completed redemption consumed the tab's usable whole form; its remnants cannot authorize another redemption.
- **Code idea:** Accept a token only while it is unspent, then consume it as part of successful redemption; later attempts with that token fail the unspent check. Use the reference's atomic mechanism when concurrent redemption is possible.
- **Use when:** The reference implements a one-use capability, redemption code, nonce or permission whose spent state is checked on every attempt. Authoring limits: Show completed redemption, matching spent remnants and the unmet whole-token requirement. An ordinary reusable key or merely broken object is insufficient. This depicts the one-use contract, not the atomic mechanism, authentication strength, expiry or resistance to copied physical credentials. The tab is no hash-map numbered tag or booking-board brass key.
- **Collision guard:** Show a completed redemption, matching spent halves and a whole-token slot neither half can satisfy; an ordinary reusable key is insufficient.
- **Scene budget:** One existing human; the two token halves and delivered result form one relationship DATA group. The whole-tab slot and outlet belong to existing setting furniture or cost one mechanism element.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop, one soft light. Canonical Ness, long dark curls, black jacket, gold lapel badge, holds two visibly matching jagged halves of ONE thick plain wooden tab, one half in each hand. In front of her, a whole-tab-shaped admission slot has two broad catches at opposite ends; neither separated half can bridge them. One completed clay prize already rests in the outlet below, showing the tab was redeemed. Ness's brows lift, mouth stays flat and closed, shoulders sink and gaze follows the useless halves toward the too-wide slot. Show the break and required whole shape large. No printed ticket, numbers, keys, arrows, coins, extra people or text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Show a completed redemption, matching spent halves and a whole-token slot neither half can satisfy; an ordinary reusable key is insufficient.
[BUDGET] One existing human; the two token halves and delivered result form one relationship DATA group. The whole-tab slot and outlet belong to existing setting furniture or cost one mechanism element.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:consumed-token] <room-specific visible evidence and its consequence> Show a completed redemption, matching spent halves and a whole-token slot neither half can satisfy; an ordinary reusable key is insufficient.
```

Room placement: The reference implements a one-use capability, redemption code, nonce or permission whose spent state is checked on every attempt. Authoring limits: Show completed redemption, matching spent remnants and the unmet whole-token requirement. An ordinary reusable key or merely broken object is insufficient. This depicts the one-use contract, not the atomic mechanism, authentication strength, expiry or resistance to copied physical credentials. The tab is no hash-map numbered tag or booking-board brass key.

Room budget: One existing human; the two token halves and delivered result form one relationship DATA group. The whole-tab slot and outlet belong to existing setting furniture or cost one mechanism element.

## Retrieval check

- **Question:** Why can these pieces no longer authorize another prize?
- **Hint:** Match the torn edges, then compare either piece with the whole shape required by the slot.
- **Answer:** a permission that becomes unusable after one successful redemption
- **Near miss:** A reusable permission that stays valid after use
- **The near miss would require:** an intact credential still satisfying the acceptance condition after redemption; these spent halves no longer meet it

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/consumed-token` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
