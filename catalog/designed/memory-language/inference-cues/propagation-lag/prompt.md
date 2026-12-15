# Propagation lag — `propagation-lag`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** asynchronous update delivery temporarily leaves another replica on an older state
- **Visible evidence:** Ness's nearer workstation has a newly fitted star-shaped insert, while Tya's farther matching workstation still uses an old round insert. A second matching star insert travels between them on one plain transport tray, with the old removed round insert beside Ness's updated station.
- **Inference (2 hops):** the new state has reached one station but its update is still in transit to the other; the other station temporarily exposes the old state.
- **Code idea:** After one replica accepts revision r+1, another may still serve revision r until that update is delivered and applied; eventual convergence requires the reference's delivery and conflict-resolution assumptions.
- **Use when:** The reference permits asynchronous replication, delayed synchronization or temporarily stale reads while an update propagates. Authoring limits: Show matched stations, the former state, one applied change and the same change in transit. Different unrelated tasks prove no lag. lazy-switch stores a deliberate deferred tree update, whereas this is delivery delay between replicas. Do not promise a time bound, read-your-writes, automatic conflict resolution or guaranteed convergence without its assumptions. No phantom message labels or invisible network links.
- **Collision guard:** Matched stations show one applied star update, one older round state and the same star update still in transit; unrelated jobs are insufficient.
- **Scene budget:** Two existing humans and one comparative DATA group; the two matched workstations must reuse the room's structure furniture. If their connection and update cannot remain legible within seven elements, keep this as a standalone study card.

## Canonical references

- [ness character sheet](../../../memory-language/characters/ness/sheet.png)
- [tya character sheet](../../../memory-language/characters/tya/sheet.png)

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/ness/sheet.png, memory-language/characters/tya/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm human-scale workshop with two matching workstations in near-to-far depth, one soft light. Canonical Ness, dark curls, black jacket and gold badge, works at the nearer station with its newly installed STAR-shaped insert; the removed old ROUND insert lies right beside it. Canonical Tya, high ponytail and pink hoodie over T tee, still uses the identical ROUND insert at the farther matching station. A second STAR insert, exactly matching Ness's installed one, sits visibly midway between them on a single plain delivery tray sliding along their connecting bench. Ness keeps level brows, closed smile and hands at her updated station; Tya keeps level brows, closed lips and hands at the old station, gaze on her current work. No messenger, arrows, letters, clocks, third station or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Matched stations show one applied star update, one older round state and the same star update still in transit; unrelated jobs are insufficient.
[BUDGET] Two existing humans and one comparative DATA group; the two matched workstations must reuse the room's structure furniture. If their connection and update cannot remain legible within seven elements, keep this as a standalone study card.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:propagation-lag] <room-specific visible evidence and its consequence> Matched stations show one applied star update, one older round state and the same star update still in transit; unrelated jobs are insufficient.
```

Room placement: The reference permits asynchronous replication, delayed synchronization or temporarily stale reads while an update propagates. Authoring limits: Show matched stations, the former state, one applied change and the same change in transit. Different unrelated tasks prove no lag. lazy-switch stores a deliberate deferred tree update, whereas this is delivery delay between replicas. Do not promise a time bound, read-your-writes, automatic conflict resolution or guaranteed convergence without its assumptions. No phantom message labels or invisible network links.

Room budget: Two existing humans and one comparative DATA group; the two matched workstations must reuse the room's structure furniture. If their connection and update cannot remain legible within seven elements, keep this as a standalone study card.

## Retrieval check

- **Question:** Why does the farther station still expose the old shape?
- **Hint:** Compare both current inserts, then find where the matching update has reached.
- **Answer:** asynchronous update delivery temporarily leaves another replica on an older state
- **Near miss:** An update already applied everywhere at once
- **The near miss would require:** every replica displaying the new state; one station still uses the old round insert while its new star insert remains in transit

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/propagation-lag` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
