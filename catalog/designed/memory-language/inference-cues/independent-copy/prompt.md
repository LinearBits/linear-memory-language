# Independent copy — `independent-copy`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** changing one independently stored object leaves its separate copy unchanged
- **Visible evidence:** Tya stretches one soft clay star by a point while a separate matching star stands intact beside it. A wide clear gap separates their material, and the untouched star retains the same distinctive scalloped point as the original shape.
- **Inference (2 hops):** these are separate objects; the visible mutation affects only the one being held.
- **Code idea:** Make a separate copy of the state shown; mutating the original does not mutate that copied state.
- **Use when:** The reference contrasts separate object storage with aliasing, or deliberately copies the pictured mutable value before changing it. Authoring limits: The air gap, matching starting form and unchanged copy must be visible. shared-handle has one continuous mutable object. This scene proves independence only for the displayed state; it cannot prove that a shallow copy's nested references are independent or that every possible descendant was deeply copied.
- **Collision guard:** Show two separate matching objects with a clear air gap; only the held object changes, unlike one continuous shared body.
- **Scene budget:** One existing human; both clay objects form one comparison DATA group. Their separation must remain visible without another workstation or participant.

## Canonical references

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/tya/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Tya, small girl with high ponytail and pink hoodie over T tee, uses both hands to stretch ONE soft clay star by its scalloped point. Beside it, a SECOND matching clay star with the same distinctive scalloped point remains perfectly intact on the bench. Keep a wide, plainly visible air gap between the two objects; no material or handles join them. Tya's brows lift, her closed mouth curves slightly, head tilts toward the stubbornly unchanged second star, shoulders rotate toward it while hands hold only the first. The stretched and untouched silhouettes must read immediately. No cords, minions, third star, arrows or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] Show two separate matching objects with a clear air gap; only the held object changes, unlike one continuous shared body.
[BUDGET] One existing human; both clay objects form one comparison DATA group. Their separation must remain visible without another workstation or participant.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:independent-copy] <room-specific visible evidence and its consequence> Show two separate matching objects with a clear air gap; only the held object changes, unlike one continuous shared body.
```

Room placement: The reference contrasts separate object storage with aliasing, or deliberately copies the pictured mutable value before changing it. Authoring limits: The air gap, matching starting form and unchanged copy must be visible. shared-handle has one continuous mutable object. This scene proves independence only for the displayed state; it cannot prove that a shallow copy's nested references are independent or that every possible descendant was deeply copied.

Room budget: One existing human; both clay objects form one comparison DATA group. Their separation must remain visible without another workstation or participant.

## Retrieval check

- **Question:** Why does the neighboring star keep its shape when the first is stretched?
- **Hint:** Trace whether any shared material connects the changed object to its neighbor.
- **Answer:** changing one independently stored object leaves its separate copy unchanged
- **Near miss:** Two references to the same mutable object
- **The near miss would require:** one shared body connecting both views or grips; here two distinct objects remain separated by open air

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/independent-copy` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
