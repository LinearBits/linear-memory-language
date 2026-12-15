# LRU Cache — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Timestamp eviction scan (`timestamp-eviction-scan`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design2.ts`; source SHA-256 `313a4b9976f8642e892404b5b59f84a620f9f96266bdc6b3e74ddcb466520da7`; alternative Go snippet SHA-256 `2a5c3cd81fa0ee318f55c14dbe8b67306d6a269b812a8b2bae5fa3ae6599cd69`.
- Published runtime item ID: `lru-cache-core` (the reference-code ID is `prep-design-lru-cache`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/lru-cache-core/variants/room-implementation-v3-tail-eviction.png`.
- Candidate image: `room-implementation-v3-alt-timestamp-eviction-scan.png` (SHA-256 `e1c7944fcc303f8690e5cb747c33904141835ddaedbecaedbb425e220e4e3040`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Prof. Quest; wing: workshop-bench/open-machine.
- Major data structure: hash map of keys to value and last-used timestamp.
- Code techniques checked: hash map; logical clock; minimum timestamp scan.
- Required visual cue: The shared cabinet holds key/value/lastUsed tags; at full capacity a sweep finds the oldest timestamp.
- Worked candidate trace: Get refreshes an entry clock; a full Put scans every cabinet tag and removes the least recently touched key.
- Visible motion: A hand sweeps timestamp tags across the cabinet before lifting the oldest key.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate scans timestamped map entries, unlike the primary map plus doubly linked list.

## Causal inference

- Visual paradox: An old entry is evicted without a linked list.
- Constraint question: How can recency be recovered when there is no order chain?
- Invariant rule: Every live entry stores its latest access time, and the smallest timestamp is the eviction victim.
- Code mapping: entries[key] stores {value,lastUsed}; scan entries for minimum lastUsed on capacity overflow.
- Counterfactual: Evict the lowest key instead of the oldest timestamp: a recently used item disappears.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. A hand sweeps timestamp tags across the cabinet before lifting the oldest key. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
