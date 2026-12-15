# Deadline stop — `deadline-stop`

> Generated from `web/content/big-o-city-release/grammar.md` §3.7 (v2.19). Amend the canonical grammar, then run `npm --prefix web run build-memory-language-inference-assets`; do not edit this brief independently.

## Meaning and inference

- **One stable meaning:** unfinished work stops when its allotted deadline is reached
- **Visible evidence:** Beside Bruno's unfinished clay press, a fixed hourglass-shaped sand reservoir has emptied into a separate lower receiving cup. That cup visibly weighs down a broad lever whose opposite end has stopped the press handle; a half-shaped piece remains under the arrested plate.
- **Inference (2 hops):** the available interval has expired and triggers the physical stop; the remaining work is cancelled before completion.
- **Code idea:** Set a deadline, detect its expiry, and have cooperative work or a cancellation-aware operation stop when that deadline is reached. Merely timing out the caller does not prove the underlying work stopped.
- **Use when:** The reference both observes a timeout or deadline and actually cancels or halts the unfinished operation; a caller giving up alone is insufficient. Authoring limits: Show elapsed timer, causal stop and unfinished work together. aged-wait proves elapsed delay without cancellation; normal completion leaves no unfinished task. This cue does not imply instant interruption, rollback, reclaimed side effects or cancellation of every child task. The timer has no recursion gears or numeric duration. Its upper reservoir is fixed and its lower receiving cup moves independently: a sealed hourglass has constant total weight and cannot trigger this lever merely by redistributing its sand.
- **Collision guard:** An emptied fixed reservoir fills an independent cup that trips a visible stop against unfinished work; elapsed time without stopping is insufficient.
- **Scene budget:** One existing human and unfinished DATA group; the sand timer with independently supported receiving cup and directly linked stop costs one mechanism element unless already part of the setting. It never substitutes for environmental Big-O danger.

## Canonical references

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

[REFERENCE] Use the supplied canonical sheets: memory-language/characters/bruno/sheet.png. Preserve character identity exactly.
[SUBJECT] handcrafted 1:12 miniature diorama stop-motion still, 4:3, deep focus, warm clay workshop, one soft light. Canonical Bruno, bald bearded muscular man in black UNO tee, holds a plain lever press arrested above a visibly HALF-shaped clay star. Beside the handle, an hourglass-shaped timer has a fixed EMPTY upper sand reservoir with an open narrow neck, clearly separated from an independent lower receiving cup now FULL of sand. The cup sits on one end of a broad pivoted wooden lever; its gained sand weight lowers that end and raises the opposite stop into solid contact with the press handle. Show the fixed reservoir, air gap, independent cup and short linkage clearly, no hidden gearwork. Bruno has raised brows, closed flat mouth, shoulders pulled back, feet braced and eyes on the blocked handle while unfinished clay stays untouched. No clock numerals, fire, arrows, extra people or text beyond canonical costume text.
[READABILITY] One dominant scene, frozen mid-action. Every clue needed for the inference stays visible together at 200 px and in grayscale. Silhouette, contact, and visible before/after evidence carry the meaning. Do not add explanatory labels or repeated panels.
[GUARD] An emptied fixed reservoir fills an independent cup that trips a visible stop against unfinished work; elapsed time without stopping is insufficient.
[BUDGET] One existing human and unfinished DATA group; the sand timer with independently supported receiving cup and directly linked stop costs one mechanism element unless already part of the setting. It never substitutes for environmental Big-O danger.
[NEGATIVE] No captions, titles, legends, filenames, arrows added as explanation, glow, anonymous replacement characters, or decorative props. Only canonical costume text and explicitly permitted intrinsic glyphs may appear.
```

## RENDER PROMPT — in-situ plate

For a new 16:9 v2.19 problem room, keep its setting, anchor, DATA, difficulty rug stripes and runtime danger. Author one `inferences` entry with this id, visible `evidence`, its `consequence`, and explicitly counted `participants`. The room assembler quotes only that evidence, consequence, any new participant's canonical look, and the following guard within 80 words; it never pastes the standalone 4:3 study-card scene into a room. Give each participant one context-supported face and a body posture aimed at the physical evidence; the face never substitutes for the relationship.

```text
[INFERENCE:deadline-stop] <room-specific visible evidence and its consequence> An emptied fixed reservoir fills an independent cup that trips a visible stop against unfinished work; elapsed time without stopping is insufficient.
```

Room placement: The reference both observes a timeout or deadline and actually cancels or halts the unfinished operation; a caller giving up alone is insufficient. Authoring limits: Show elapsed timer, causal stop and unfinished work together. aged-wait proves elapsed delay without cancellation; normal completion leaves no unfinished task. This cue does not imply instant interruption, rollback, reclaimed side effects or cancellation of every child task. The timer has no recursion gears or numeric duration. Its upper reservoir is fixed and its lower receiving cup moves independently: a sealed hourglass has constant total weight and cannot trigger this lever merely by redistributing its sand.

Room budget: One existing human and unfinished DATA group; the sand timer with independently supported receiving cup and directly linked stop costs one mechanism element unless already part of the setting. It never substitutes for environmental Big-O danger.

## Retrieval check

- **Question:** Why has the press stopped while the clay piece is still unfinished?
- **Hint:** Trace the emptied fixed reservoir, separate filled cup, and lever touching the stopped handle.
- **Answer:** unfinished work stops when its allotted deadline is reached
- **Near miss:** A long wait during which the task remains able to continue
- **The near miss would require:** ongoing work without a deadline-triggered stop; here the elapsed timer has physically arrested the unfinished operation

## Asset contract

Save the approved scene as `sheet.png` in this directory. Its corresponding `spec.json` records this complete rule, references, and authored-art key. Add a crop and accurate alternative text under `inference/deadline-stop` in Learn's `cipherArtCrops.json`, then run `build-memory-language-cipher-art`. A complete check requires the original PNG and the generated card/full-sheet WebP pair; generation alone does not approve the scene's meaning.
