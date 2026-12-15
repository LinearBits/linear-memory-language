# Amount of New Area Painted Each Day — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-amount-of-new-area-painted-each-day`; code SHA-256 `6b6b3a37724c16b2eab8cf57459892e466f92fb791b1918976625fe305cebcd2`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: jump array; path compression.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-amount-of-new-area-painted-each-day/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-jump-array-new-area.png` (SHA-256 `4cc8e4e6c1211893775974032ecd93103e44e6e53b602fd1eab6de2fc3733095`).

## Physical contract

- Performer: Bruno; wing: workshop-bench/open-machine.
- Major data structure: jump array over unit cells.
- Required visual cue: blue cells 1–3 remain old, amber cell 4 is newly counted, and compressed jump links 2→5 and 3→5 show the day-two rewiring.
- Worked candidate trace: [1,4) paints cells 1,2,3. On [2,5), old jumps 2→3→4 reach fresh cell 4; code rewires 2→5 and 3→5 before counting one new cell: [3,1].
- Visible motion: Bruno paints fresh cell 4 while the now-compressed jump links from 2 and 3 point to 5.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O((n + C) log C) time · O(C) space (n days, C = largest end)

## Causal inference

- Visual paradox: A roller skips old paint yet never skips the fresh fourth cell.
- Constraint question: What lets a painted cell be crossed without recounting it?
- Invariant rule: Between days, jump[i] = 0 exactly for bare cells, and every cell in [i, jump[i]) is painted, so a hop never skips a bare cell and each cell is counted by the first day to reach it.
- Code mapping (condensed): `jump[i] == 0 → count and set jump[i]=i+1; otherwise follow old jump[i] before compressing it.`
- Counterfactual: Jump directly from 2 to the end. Cell 4 is missed and day two falsely returns 0.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the jump array over unit cells a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
