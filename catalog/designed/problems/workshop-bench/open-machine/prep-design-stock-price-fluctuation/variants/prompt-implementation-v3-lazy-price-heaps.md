# Stock Price Fluctuation — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-stock-price-fluctuation`; code SHA-256 `aae35a88738f12c75d0895fde60068abf2f9d065ac0ae3d9800470a334a4260d`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: timestamp hash map; lazy max heap; lazy min heap.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-stock-price-fluctuation/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-lazy-price-heaps.png` (SHA-256 `686d5820cd28d6c0d0c4a5ac486ef45191cfc893fd3c0b8bb6a024e9dffb9c3a`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: timestamp map plus lazy max and min price heaps.
- Required visual cue: canonical cabinet corrects stale price roots in both heaps.
- Worked candidate trace: Supplemental code trace: update(1,10), update(2,5), update(1,5); records1=5,2=5; max drops stale (10,1).
- Visible motion: Dex lifts stale max-root (10,1) after record1 was corrected to5.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(log n) update, amortized O(log n) maximum/minimum, O(1) current time · O(n) space

## Causal inference

- Visual paradox: The highest heap token is visibly invalid while the current ledger still answers correctly.
- Constraint question: Which structure is the authority when heap entries disagree?
- Invariant rule: The timestamp → price map is the truth; a heap slip (price, t) is live exactly when map[t] still equals price, so a confirmed heap top is the true maximum or minimum.
- Code mapping (condensed): `while heapRoot.price != records[heapRoot.timestamp] { heap.Pop(...) }; return heapRoot.price.`
- Counterfactual: Trust a heap root without checking the timestamp map. A corrected price leaves a stale maximum in the result.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the timestamp map plus lazy max and min price heaps a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
