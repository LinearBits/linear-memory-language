# Exclusive access — `exclusive-access`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** only one participant may use a protected shared resource at a time
- **Visible evidence:** Ness operates the only work surface inside a small open-front workshop booth whose side entrance is latched from inside. Bruno waits outside with an unfinished piece that needs that same surface, while Ness remains free to finish her work and release the latch.
- **Inference (2 hops):** the shared workspace is already in use by one holder; another participant must wait until that holder releases access.
- **Code idea:** Acquire the mutex before the critical section and release it in guaranteed cleanup; only its holder may access the protected operation while it is locked.
- **Use when:** The reference explicitly protects shared state with mutual exclusion or grants one exclusive resource lease at a time. Authoring limits: Show one actual holder working, the same needed resource and another blocked entrant. circular-wait additionally requires a closed resource dependency cycle, absent here. No fairness, FIFO admission, deadlock freedom, reentrancy or cross-process guarantee follows from a lone lock. The latch is not a striped pruning barrier, trap door or map key.
- **Collision guard:** One holder freely works inside the latched shared workspace while another waits outside; the holder needs no resource from that waiter.
- **Scene budget:** Two existing humans plus their work as one DATA group; the booth must be the room's existing structure furniture or cost one element. Its small latch is integral, not a second signature prop.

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
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop, one soft light. A small open-front wooden workshop booth clearly reveals its ONE work surface. Canonical Ness, dark curls, black jacket and gold badge, is inside actively shaping one clay piece; the booth's side entrance is latched from inside by a plain short bolt. Canonical Bruno, bald bearded muscular man in black UNO tee, stands outside that side entrance holding an unfinished clay piece that needs the occupied surface. Ness has level brows, closed lips and shoulders forward over her free-moving hands; Bruno's lips are flat, brows lifted, shoulders lowered and gaze on the working holder. She needs no object from him to finish. No padlock keys, chains, boards, striped bars, second workstation or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] One holder freely works inside the latched shared workspace while another waits outside; the holder needs no resource from that waiter.
[BUDGET] Two existing humans plus their work as one DATA group; the booth must be the room's existing structure furniture or cost one element. Its small latch is integral, not a second signature prop.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:exclusive-access] <room-specific visible evidence and its consequence> One holder freely works inside the latched shared workspace while another waits outside; the holder needs no resource from that waiter.
```

Room placement: The reference explicitly protects shared state with mutual exclusion or grants one exclusive resource lease at a time. Authoring limits: Show one actual holder working, the same needed resource and another blocked entrant. circular-wait additionally requires a closed resource dependency cycle, absent here. No fairness, FIFO admission, deadlock freedom, reentrancy or cross-process guarantee follows from a lone lock. The latch is not a striped pruning barrier, trap door or map key.

Room budget: Two existing humans plus their work as one DATA group; the booth must be the room's existing structure furniture or cost one element. Its small latch is integral, not a second signature prop.

## Retrieval check

- **Question:** What must the waiting worker obtain before using this same workspace?
- **Hint:** Identify the current holder, the occupied resource, and who can release its entrance.
- **Answer:** only one participant may use a protected shared resource at a time
- **Near miss:** Deadlock between workers holding each other's needed resources
- **The near miss would require:** the current holder also waiting for a resource held by the outside worker; she can finish and release access without him

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/exclusive-access` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
