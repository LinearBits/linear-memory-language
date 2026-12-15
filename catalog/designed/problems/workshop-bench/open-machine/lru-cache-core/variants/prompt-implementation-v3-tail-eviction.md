# LRU Cache — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-lru-cache`; code SHA-256 `f433056571fb74ca98dc3420aa48fa691223f0b11b9c0d41edab566d6083517e`).
- Published runtime item ID: `lru-cache-core` (the reference-code ID is `prep-design-lru-cache`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: node hash map; doubly linked list; tail eviction.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/lru-cache-core/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-tail-eviction.png` (SHA-256 `3845ad867647b72956534cb413ae561867f88b42d9774b74c17323ecd57d296f`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: key-to-node map plus doubly linked list with sentinels.
- Required visual cue: canonical cabinet keys point to doubly linked nodes; tail is evicted.
- Worked candidate trace: Capacity3, before LRU→MRU [1,2,3]; put4 evicts1 and leaves [2,3,4].
- Visible motion: Prof. Quest reaches the least-recent node 1 as incoming key 4 approaches a full cache.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) time per get/put · O(capacity) space

## Causal inference

- Visual paradox: One key tag and one linked node must leave together.
- Constraint question: How can eviction know the least recent key without scanning the map?
- Invariant rule: Between calls, the map and the list hold exactly the same keys, and the list runs from most to least recently used, so the node at tail.prev is always the key to evict.
- Code mapping (condensed): `victim := tail.prev; detach(victim); delete(nodes,victim.key); attachAfterHead(newNode).`
- Counterfactual: Evict only the list node and leave its map entry. A future get returns a detached stale value.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the key-to-node map plus doubly linked list with sentinels a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
