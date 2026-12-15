# Circular wait — `circular-wait`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** deadlock caused by each blocked worker holding a resource that the other needs
- **Visible evidence:** Ness grips the only wooden mallet while her cloth-cutting task needs Bruno's shears. Bruno grips those shears while his raised peg needs Ness's mallet. Each free hand reaches for the other's still-clenched tool; both unfinished tasks remain within reach on their shared bench.
- **Inference (2 hops):** each worker keeps the resource needed by the other and waits for the other's resource; neither task can advance while both keep holding.
- **Code idea:** Worker A holds resource X and waits for Y while worker B holds Y and waits for X; with exclusive resources and no release or preemption, both remain blocked.
- **Use when:** The reference trace actually contains exclusive resource ownership and a closed wait cycle, rather than ordinary contention or a merely slow task. Authoring limits: Both held resources, both pending needs and both refused releases must be visible. One busy tool with one waiter is exclusive-access, not deadlock. This cue identifies a blocking cycle; it does not choose an unshown remedy, prove general deadlock freedom, or encode Floyd cycle detection. No circular footprints, chains or pointer arrows.
- **Collision guard:** Show both exclusive tools held, both opposite tools needed, both tasks unfinished, and neither grip releasing; one holder plus a waiter is insufficient.
- **Scene budget:** Exactly two necessary human participants cost two characters and elements; their two tools and visibly unfinished tasks form one relationship DATA group on existing furniture. A third existing participant is permitted only with a defined evidence role.

## Canonical references

- [ness character sheet](../../../memory-language/characters/ness/sheet.png)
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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/ness/sheet.png, memory-language/characters/bruno/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm workshop, one soft light. Canonical Ness, dark curls, black jacket, gold badge, firmly grips the ONLY wooden mallet; directly before her is cloth with one broad unfinished cut. Canonical Bruno, bald muscular man with beard and black UNO tee, firmly grips the ONLY blunt shears; directly before him is a wooden peg visibly protruding from its hole. Ness's free open hand reaches toward his shears while Bruno's free open hand reaches toward her mallet. Both tool-holding fists stay stubbornly closed and far apart, neither tool touches a task. Both lean forward with pinched brows and closed flat mouths, eyes on the unavailable tool. Show both tasks clearly. No chains, clocks, footprints, arrows, extra tools or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Show both exclusive tools held, both opposite tools needed, both tasks unfinished, and neither grip releasing; one holder plus a waiter is insufficient.
[BUDGET] Exactly two necessary human participants cost two characters and elements; their two tools and visibly unfinished tasks form one relationship DATA group on existing furniture. A third existing participant is permitted only with a defined evidence role.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:circular-wait] <room-specific visible evidence and its consequence> Show both exclusive tools held, both opposite tools needed, both tasks unfinished, and neither grip releasing; one holder plus a waiter is insufficient.
```

Room placement: The reference trace actually contains exclusive resource ownership and a closed wait cycle, rather than ordinary contention or a merely slow task. Authoring limits: Both held resources, both pending needs and both refused releases must be visible. One busy tool with one waiter is exclusive-access, not deadlock. This cue identifies a blocking cycle; it does not choose an unshown remedy, prove general deadlock freedom, or encode Floyd cycle detection. No circular footprints, chains or pointer arrows.

Room budget: Exactly two necessary human participants cost two characters and elements; their two tools and visibly unfinished tasks form one relationship DATA group on existing furniture. A third existing participant is permitted only with a defined evidence role.

## Retrieval check

- **Question:** Why can neither worker finish even though both necessary tools are here?
- **Hint:** Follow what each fist holds, then what that person's other hand is waiting for.
- **Answer:** deadlock caused by each blocked worker holding a resource that the other needs
- **Near miss:** Ordinary waiting for one shared tool
- **The near miss would require:** one holder able to finish and release the resource; here each holder also waits on the other, completing the blocking cycle

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/circular-wait` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
