# RLE Iterator — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Expanded value buffer (`expanded-value-buffer`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design2.ts`; source SHA-256 `313a4b9976f8642e892404b5b59f84a620f9f96266bdc6b3e74ddcb466520da7`; alternative Go snippet SHA-256 `35949794efe91f6f2ffde547524b56ede9999545834a0a5ec68d226891aba2ce`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-rle-iterator/variants/room-implementation-v3-run-pair-cursor.png`.
- Candidate image: `room-implementation-v3-alt-expanded-value-buffer.png` (SHA-256 `31613619d60ca89cca07e992a0f07f4f07eca515a673e0648ace2d72b76646ca`).

## Physical contract

- Performer: Leo; wing: workshop-bench/open-machine.
- Major data structure: fully expanded run values in a linear buffer.
- Code techniques checked: run expansion; expanded array; forward cursor.
- Required visual cue: `(3,0),(2,2),(1,1)` expand to six tiles `[0,0,0,2,2,1]`, then the forward cursor consumes four and two.
- Worked candidate trace: Encoding `[3,0,2,2,1,1]` expands to `[0,0,0,2,2,1]`; `next(4)` returns 2, then `next(2)` returns 1.
- Visible motion: Leo moves a cursor across the first four expanded tiles, then touches the final 1 after consuming the last two.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate materializes all values, while the primary consumes compressed runs in place.

## Causal inference

- Visual paradox: A single count/value pair becomes many physical values before any read.
- Constraint question: Where is the repeated work paid?
- Invariant rule: The expanded buffer has one tile per decoded value; the cursor identifies the next unread tile.
- Code mapping: append value count times during construction; next(n) moves the index n slots.
- Counterfactual: Advance only one slot for next(n): the returned tile no longer matches the requested nth value.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. The performer first expands the run into individual tiles and then slides a cursor over them.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
