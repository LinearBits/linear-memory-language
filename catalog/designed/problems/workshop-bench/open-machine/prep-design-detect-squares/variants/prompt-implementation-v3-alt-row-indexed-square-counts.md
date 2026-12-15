# Detect Squares — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Row-indexed square counts (`row-indexed-square-counts`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design3.ts`; source SHA-256 `2177a09b39564aab25c1064b673d0e22ac79890eb7fa3a1ebefbff685105c03e`; alternative Go snippet SHA-256 `96e4d781c562db969ab6d9d898c822a216aff5d93e5947a5c82fb567409b861b`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-detect-squares/variants/room-implementation-v3-point-counts-square.png`.
- Candidate image: `room-implementation-v3-alt-row-indexed-square-counts.png` (SHA-256 `013003d13a066480afe6370829fdd99d3afab8ccc3ff860a79b27a906fe57ccb`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: H; wing: workshop-bench/open-machine.
- Major data structure: row-indexed point-frequency maps.
- Code techniques checked: nested hash maps; same-row candidate scan; square corners.
- Required visual cue: Nested canonical cabinets hold y0:{x0→1,x1→1} and y1:{x0→1}; the lower-right (1,1) query is a hollow amber ring, distinct from the three stored blue corners, and Count(1,1) yields 1.
- Worked candidate trace: After adding (0,0), (1,0), and (0,1), query Count(1,1) = 1 without adding the query point; row y=1 supplies x=0, and row y=0 supplies the other two corners.
- Visible motion: H points to the hollow query ring; the y=1 cabinet supplies x=0 and the y=0 cabinet supplies x=0 and x=1.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate uses nested row-to-column count maps, whereas the primary uses one map keyed by whole (x,y) coordinate pairs.

## Causal inference

- Visual paradox: A query corner absent from both row cabinets still completes one counted square.
- Constraint question: Which row supplies the query’s horizontal neighbor, and where must the other two corners lie?
- Invariant rule: A square with horizontal side length d requires both points on the row y±d at the query and neighbor columns.
- Code mapping: rowCounts[y][x] tracks multiplicity; count scans same-row x values and multiplies three corner frequencies.
- Counterfactual: Require the query point itself to be stored: Count(1,1) incorrectly returns 0 even though the other three corners are stored.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. H points to the hollow query ring; the y=1 cabinet supplies x=0 and the y=0 cabinet supplies x=0 and x=1. Any hash map uses the shared Two Sum cedar-and-brass cabinet shape. Draw the query as a hollow amber ring and keep it absent from both nested row cabinets.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
