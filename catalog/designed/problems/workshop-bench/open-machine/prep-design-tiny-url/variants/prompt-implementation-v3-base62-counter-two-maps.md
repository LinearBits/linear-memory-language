# Tiny URL — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-tiny-url`; code SHA-256 `1993d2f9b3e2be249708cb32a9f4840ca5ac683e41c14cd792f68fd9e9f75b2d`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: base62 counter; long-to-short hash map; short-to-long hash map.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-tiny-url/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-base62-counter-two-maps.png` (SHA-256 `b51fabd6888cdf617d8e4e37be5abf900627ba5a7f403c20cbdbee2d1cfde06d`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: base62 counter and two inverse URL maps.
- Required visual cue: counter prints base62 token into two inverse canonical cabinets.
- Worked candidate trace: First new long URL maps to host /1 in both maps; repeating it reuses /1.
- Visible motion: Prof. Quest increments the counter to1 and places one short key in both direction drawers.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) per encode and decode (plus hashing the URL) time · O(urls) space

## Causal inference

- Visual paradox: A tiny token opens the long ribbon again without decoding the ribbon itself.
- Constraint question: How can encode reuse a key and decode reverse it?
- Invariant rule: The counter only climbs, so every new URL gets a code no URL has held, and toShort (long → link) and toLong (link → long) stay exact inverses.
- Code mapping (condensed): `nextID++; short=base+"/"+base62(nextID); toShort[long]=short; toLong[short]=long.`
- Counterfactual: Use only one direction map or an unchecked collision-prone hash. Reverse lookup or stable re-encoding fails.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the base62 counter and two inverse URL maps a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
