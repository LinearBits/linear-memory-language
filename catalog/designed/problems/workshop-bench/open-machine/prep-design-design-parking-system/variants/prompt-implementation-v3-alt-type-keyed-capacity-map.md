# Design Parking System — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Type-keyed capacity map (`type-keyed-capacity-map`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design.ts`; source SHA-256 `bb99df885b81d41c2450e2dab37e191172d096a8491ee1de9a04534b4c3d8e47`; alternative Go snippet SHA-256 `86cc389831850f054b2e2c9cf50e2f969654acdf536e2afb2388f31f32717089`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-parking-system/variants/room-implementation-v3-capacity-array.png`.
- Candidate image: `room-implementation-v3-alt-type-keyed-capacity-map.png` (SHA-256 `29e1d122b35cc2991ca3fd401b546aa7f219966c3a392606b37059bb85fea253`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: hash map keyed by parking-space type.
- Code techniques checked: type-keyed hash map; capacity decrement.
- Required visual cue: With the medium gate open, the shared cabinet's hanging tags read map[1]=0, map[2]=0, map[3]=0. Tya holds the removed old 2→1 tag beside the new 2→0 tag, and the type-2 counter shows 1→0; the other gates stay closed.
- Worked candidate trace: With capacities {1:0,2:1,3:0}, AddCar(2) returns true and decrements only map[2] to 0.
- Visible motion: Tya removes the old 2→1 capacity tag as its 2→0 replacement hangs in the cabinet and the yellow car passes through the open medium gate.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate uses a type-keyed map rather than the primary fixed counter array.

## Causal inference

- Visual paradox: Three parking types share one cabinet yet never spend one another’s spaces.
- Constraint question: What stops a small car from consuming a large-only count?
- Invariant rule: For each type, the map value is remaining capacity for exactly that type and never goes below zero.
- Code mapping: capacity[carType] > 0 permits entry; then capacity[carType]--.
- Counterfactual: Use one global total: an exhausted type appears available because another type still has space.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The hanging type-2 map tag must show the decremented 2→0 state when the medium gate opens; the old 2→1 tag stays in Tya's hand. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
