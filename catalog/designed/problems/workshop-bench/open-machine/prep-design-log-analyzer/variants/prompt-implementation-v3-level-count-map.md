# Log Analyzer — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-log-analyzer`; code SHA-256 `118accdf528f191c29cc9d034eebe5462303e8879616f621031f0ebc6242e412`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: level-count hash map; total counter.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-log-analyzer/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-level-count-map.png` (SHA-256 `e99588bfe0bd516dab9b8b09b96628f9f82e95c848d4552abf469e53b29050cf`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: normalized-level count map and total counter.
- Required visual cue: canonical cabinet counts normalized levels while total advances.
- Worked candidate trace: INFO,WARN,ERROR,INFO → TOTAL4, INFO2, WARN1, ERROR1.
- Visible motion: Prof. Quest routes the fourth level token to the INFO bin and presents the report.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(total characters) time · O(distinct levels) space

## Causal inference

- Visual paradox: Full log lines become only three keyed counts and one total.
- Constraint question: Which part of each line must survive parsing?
- Invariant rule: total equals the number of lines ingested, and byLevel[L] equals the number of non-blank lines whose normalized first token is L; the lines themselves are never kept.
- Code mapping (condensed): `level := strings.ToUpper(strings.TrimSuffix(firstToken,":")); counts[level]++; total++.`
- Counterfactual: Keep every full line and rescan at report time. Reports take avoidable time and normalization can split one level into two keys.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the normalized-level count map and total counter a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
