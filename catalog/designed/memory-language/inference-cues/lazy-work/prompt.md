# Lazy work — `lazy-work`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** computation begun only when its value is first requested
- **Visible evidence:** Ben rests at a clean clay bench with untouched lumps and unused molds. Tya's outstretched hand brings one empty star-shaped mold into his free hand; only the matching lump beneath that hand is newly pressed, while every unrequested lump remains smooth. His other hand still holds his donut.
- **Inference (1 hop):** the arriving request is what starts this work; the unrequested work has not been done.
- **Code idea:** Store a thunk or uninitialized slot; on first demand, evaluate the requested value. Retain it only if the reference also specifies caching.
- **Use when:** The reference uses lazy evaluation, a generator's next demand, or initialization on first use. Authoring limits: The request must physically initiate the first operation beside untouched work. Sleepiness or a person waiting alone proves nothing. This is not automatic memoization, a queued job already underway, or segment-tree lazy propagation; that existing technique keeps lazy-switch.
- **Collision guard:** The arriving request initiates the first physical change beside untouched work; waiting alone or an already-running job cannot prove this.
- **Scene budget:** Ben and the requester count as two characters and elements; request mold and untouched work are one DATA group. Reuse an existing bench and tool; no separate waiting tableau.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Ben, broad kid in navy hoodie with badge, keeps a pink donut in one hand at a clean bench of untouched smooth clay lumps. Canonical Tya, high ponytail, pink hoodie over T tee, has just placed one empty star mold into his free hand. Freeze the contact that starts the FIRST press into the one matching lump; every other lump remains smooth and every unused tool pristine. Ben's relaxed half-lidded closed smile and Tya's eager forward lean make his last-moment start funny. No finished stock, sleeping worker, gears, clocks, labels or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] The arriving request initiates the first physical change beside untouched work; waiting alone or an already-running job cannot prove this.
[BUDGET] Ben and the requester count as two characters and elements; request mold and untouched work are one DATA group. Reuse an existing bench and tool; no separate waiting tableau.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:lazy-work] <room-specific visible evidence and its consequence> The arriving request initiates the first physical change beside untouched work; waiting alone or an already-running job cannot prove this.
```

Room placement: The reference uses lazy evaluation, a generator's next demand, or initialization on first use. Authoring limits: The request must physically initiate the first operation beside untouched work. Sleepiness or a person waiting alone proves nothing. This is not automatic memoization, a queued job already underway, or segment-tree lazy propagation; that existing technique keeps lazy-switch.

Room budget: Ben and the requester count as two characters and elements; request mold and untouched work are one DATA group. Reuse an existing bench and tool; no separate waiting tableau.

## Retrieval check

- **Question:** What finally starts the work on this one piece?
- **Hint:** Follow the arriving hand to the first changed lump and compare the untouched neighbors.
- **Answer:** computation begun only when its value is first requested
- **Near miss:** A job already running before anyone asked
- **The near miss would require:** progress predating the request; here the request makes the first contact with an otherwise untouched setup

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/lazy-work` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
