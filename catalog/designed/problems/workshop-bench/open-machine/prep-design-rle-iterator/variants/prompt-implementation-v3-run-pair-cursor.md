# RLE Iterator — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-rle-iterator`; code SHA-256 `cb81f32839066768615098e6e939068aa375139383f72fb75317417628d598a4`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: count/value run pairs; even-index cursor.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-rle-iterator/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-run-pair-cursor.png` (SHA-256 `ac5a1792f654db1e9c64feee94b82796d6877f7f8ab680b3976f01f8ef795a5d`).

## Physical contract

- Performer: Leo; wing: workshop-bench/open-machine.
- Major data structure: alternating count/value run array and even-index cursor.
- Required visual cue: Upper (3,0),(2,2),(1,1) reels are marked BEFORE next(4); current idx 0 still stores (3,0) behind the cursor because skipped runs are not zeroed, while active idx 2 stores (1,2) and future next(2) reaches the final 1.
- Worked candidate trace: [3,0,2,2,1,1]; next4 returns2 leaving one2; next2 returns1.
- Visible motion: Leo leaves the active cursor on idx 2 with one 2 remaining; the future `next(2)` path then drains that 2 and the final 1.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(pairs + calls) total time · O(1) extra space

## Causal inference

- Visual paradox: A whole compressed run disappears without expanding its elements.
- Constraint question: When does next(n) move to the next pair?
- Invariant rule: The pair under idx still owns encoding[idx] unconsumed copies of encoding[idx+1], and every pair before idx is fully spent — one index plus one decremented count record all progress.
- Code mapping (condensed): `if encoding[i] < n { n -= encoding[i]; i += 2 } else { encoding[i] -= n; return encoding[i+1] }.`
- Counterfactual: Expand every pair into a flat list. Memory grows with the decoded stream length.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the alternating count/value run array and even-index cursor a natural physical part of the open machine. Label the upper reels BEFORE next(4); in the lower current-state panel keep idx 0 at (3,0) behind the cursor because the Go code skips it without zeroing, while idx 2 is (1,2); freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
