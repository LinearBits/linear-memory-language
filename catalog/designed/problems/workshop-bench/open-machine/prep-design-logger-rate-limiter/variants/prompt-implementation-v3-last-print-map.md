# Logger Rate Limiter — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-logger-rate-limiter`; code SHA-256 `eb68b1486eeb3fb4bd355aba3c387e68e3f389dc9196d25f21e7a957a82fd0fc`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: last-printed hash map; timestamp gate.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-logger-rate-limiter/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-last-print-map.png` (SHA-256 `bc57ceaa709b7cb11d7fc644fcca151ae2470dfff9c6b34018522f72f16bf167`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: last-accepted timestamp map keyed by message.
- Required visual cue: canonical cabinet holds last-print times and rejects early repeat.
- Worked candidate trace: foo@1,bar@5,foo@8,foo@9 → true,true,false,false; map foo→1,bar→5.
- Visible motion: Ness rejects foo at time 9 because the stored foo stamp remains 1.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) average per call time · O(m) space

## Causal inference

- Visual paradox: The rejected message touches the gate without moving its timestamp.
- Constraint question: Why must a refusal leave the map unchanged?
- Invariant rule: logs[m] is the timestamp of m's last printed call, which refused calls never change, so a call prints exactly when m is absent or timestamp ≥ logs[m] + 10.
- Code mapping (condensed): `if t, ok := l.logs[msg]; ok && ts < t+10 { return false }; l.logs[msg] = ts; return true.`
- Counterfactual: Stamp a rejected message. Future allowed prints are delayed by a call that never printed.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the last-accepted timestamp map keyed by message a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
