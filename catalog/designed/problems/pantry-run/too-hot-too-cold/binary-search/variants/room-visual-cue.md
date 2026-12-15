# Binary search — v2.5 visual-cue review variant

Output: `room-visual-cue.png` (16:9). Preserve `room.png`, `room-extended.png` and `room-v2.png`.

References: `../room.png`, `../../../../../memory-language/characters/ben/sheet.png`, `../../../../../memory-language/characters/ness/sheet.png`.

## Room spec

- **Reference:** `binary-search`; compare the middle of a sorted array and keep only the half that can contain the target. Time `O(log n)` for `n` sorted values; iterative auxiliary space `O(1)`.
- **Preserved identity:** Ben tests the middle of a frost-to-steam pantry jar run; Ness witnesses the narrowing walls. Keep Ben's pink donut in his free hand and both characters' canonical clothing and appearance.
- **Anchor and data:** exactly seven jars in one graded run, with Ben's bare palm touching jar four. The middle jar is too hot; the hot side beyond it is discarded, leaving the cooler half. Earlier partition grooves show that the active interval has already shrunk.
- **Impossible turn:** floor grooves cut themselves into a newly half-width pair as the hot-side wall slides toward Ben. Ness alone recoils at the self-cutting grooves; Ben keeps his working hot-comparison face. The old `lidded-run-ahead` cue is omitted because no successful early return is occurring in this instant.
- **Tone and channels:** quiet suspense with one cool light deep down the corridor. Neutral undyed rug with one complete border stripe (Easy). Verified `O(log n)` appears as a few cool drafts and a small moving-dust patch near one opening, distinct from the partition grooves. No framed complexity picture, optional inference cue or trap door.
- **Density:** Ben 1, Ness 1, graded jars as one DATA group 1, oddity 1, rug 1, environmental danger 1 = **6**.
- **Recall:** maintain `lo` and `hi`, test `mid`, set `hi = mid - 1` for this too-hot example; return the matching index or stop when the interval becomes empty.

## Render prompt

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable pantry corridor with seven glass jars on one waist-high run, sliding side partitions and nested floor grooves.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.
[BEACON:too-hot-too-cold performed by BEN] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — His bare palm presses the fourth of seven jars, visibly steaming; the cooler left half remains open, the hot right half slides shut, and older grooves show earlier halves. Head jerked back, brows up, mouth open, shoulders raised; palm stays on the jar, donut stays in his free hand.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — One pace inside against the side wall, hands free; she snaps her head and shoulders toward the self-cutting grooves, brows high, eyes wide, mouth open, weight rocked back.

[MODIFIERS] Sorting: the seven jars grade visibly from frost at the left to steam at the right. The discarded hot half is beyond the right partition.
[DATA] Exactly seven jars in one run; Ben touches the fourth, the exact midpoint of the current interval.
[ODDITY] The newest pair of floor grooves cuts itself inward to half the previous width while the hot-side partition moves, close enough to make Ness jump.
[TONE] Quiet suspense, medium: one cool pool of primary light from deep in the pantry; deep-source exception. Only Ness reacts, mouth open; Ben keeps his too-hot recoil with his palm on the middle jar.
[RUG] Neutral undyed rug underfoot with one complete, clear border stripe; no difficulty color.
[DANGER] Verified `O(log n)` in the `n` sorted jars: a few cool drafts and a small patch of moving dust near one existing opening. The corridor stays open and the jars stay clear; no framed chart or climb.
```
