# Producer backpressure — `producer-backpressure`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** a producer pauses when bounded capacity is full until a consumer frees space
- **Visible evidence:** Tya braces with one parcel held outside a shallow rack whose three fitted delivery spaces are all occupied. Bruno grips an existing parcel to remove it, but it still occupies its space; no parcel lies discarded and no extra space is available.
- **Inference (2 hops):** there is no room to accept the next parcel; the producer must wait for the consumer to free capacity.
- **Code idea:** When the bounded buffer is full, await available capacity before accepting the next item; resume after a consumer removes one.
- **Use when:** The reference uses a bounded queue, stream demand or another explicit flow-control mechanism that slows production when downstream capacity is exhausted. Authoring limits: Show full finite capacity, the retained next item and a consumer able to release a slot. Mere slowness is aged-wait, mutual waiting is circular-wait, and overflowing or discarding items is a different policy. This cue does not assert FIFO, fairness, durability or zero total upstream allocation. No barred branch mouth or boarded door.
- **Collision guard:** All finite slots remain occupied, the next item stays held, and a consumer can free a slot; no discarding or mutual wait.
- **Scene budget:** Two existing humans are required; the parcels are one DATA group and the shallow rack must reuse the room's existing capacity-bearing furniture or cost one added element.

## Canonical references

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/tya/sheet.png, memory-language/characters/bruno/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, small warm parcel workshop, one soft light. Canonical Tya, high ponytail and pink hoodie over T tee, holds the NEXT plain parcel firmly outside a shallow wooden rack with exactly three snug spaces, ALL three occupied. Canonical Bruno, bald bearded muscular man in black UNO tee, grips one occupied parcel from the other side to remove it; freeze before it clears its space. Tya leans backward under her held parcel, brows pinched and mouth closed, eyes on the full rack; Bruno plants his feet and looks at the parcel he is pulling with level brows and closed lips. All four parcels remain supported, no spills or discarded parcels. Make finite capacity obvious. No arrows, timers, gears or readable text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] All finite slots remain occupied, the next item stays held, and a consumer can free a slot; no discarding or mutual wait.
[BUDGET] Two existing humans are required; the parcels are one DATA group and the shallow rack must reuse the room's existing capacity-bearing furniture or cost one added element.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:producer-backpressure] <room-specific visible evidence and its consequence> All finite slots remain occupied, the next item stays held, and a consumer can free a slot; no discarding or mutual wait.
```

Room placement: The reference uses a bounded queue, stream demand or another explicit flow-control mechanism that slows production when downstream capacity is exhausted. Authoring limits: Show full finite capacity, the retained next item and a consumer able to release a slot. Mere slowness is aged-wait, mutual waiting is circular-wait, and overflowing or discarding items is a different policy. This cue does not assert FIFO, fairness, durability or zero total upstream allocation. No barred branch mouth or boarded door.

Room budget: Two existing humans are required; the parcels are one DATA group and the shallow rack must reuse the room's existing capacity-bearing furniture or cost one added element.

## Retrieval check

- **Question:** What must happen before the waiting parcel can be accepted?
- **Hint:** Count the usable spaces and see whether any of them is actually empty.
- **Answer:** a producer pauses when bounded capacity is full until a consumer frees space
- **Near miss:** Dropping excess work when the buffer fills
- **The near miss would require:** an item being rejected or discarded; the producer instead retains the next parcel and waits for a consumer to free space

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/producer-backpressure` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
