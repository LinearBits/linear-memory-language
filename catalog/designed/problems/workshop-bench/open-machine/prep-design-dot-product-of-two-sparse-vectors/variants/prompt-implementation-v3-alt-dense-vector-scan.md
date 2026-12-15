# Dot Product of Two Sparse Vectors — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Dense vector scan (`dense-vector-scan`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design2.ts`; source SHA-256 `313a4b9976f8642e892404b5b59f84a620f9f96266bdc6b3e74ddcb466520da7`; alternative Go snippet SHA-256 `905bab38958bf5e07789e043e8911cabe09e5a3d61b0d864c85ef9b5e94348a7`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-dot-product-of-two-sparse-vectors/variants/room-implementation-v3-sparse-pair-rails.png`.
- Candidate image: `room-implementation-v3-alt-dense-vector-scan.png` (SHA-256 `df4e87637b07f364e42f8901be236e9de302b10513cc38253e0bd0d9105ff8bd`).

## Physical contract

- Performer: Tya; wing: workshop-bench/open-machine.
- Major data structure: dense positional arrays for both vectors.
- Code techniques checked: dense array; index-by-index dot product.
- Required visual cue: Every index has a slot; even zero positions pass under the paired multiplication rail.
- Worked candidate trace: Two equal-length vectors meet at matching indexes; products of zero are still traversed, then summed.
- Visible motion: The performer aligns both full racks and advances one index at a time to the sum bowl.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate keeps dense arrays, whereas the primary keeps only nonzero coordinate/value pairs.

## Causal inference

- Visual paradox: A sparse result is obtained by scanning dense racks.
- Constraint question: Why are zero cells still visited?
- Invariant rule: Each coordinate contributes nums1[i] × nums2[i], including zeros, so alignment by index is preserved.
- Code mapping: for i in range(length): sum += values[i] * other.values[i].
- Counterfactual: Skip an index after shifting one rack: later nonzero products pair with the wrong coordinate.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer aligns both full racks and advances one index at a time to the sum bowl.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
