# Snapshot Array — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Full-state snapshots (`full-state-snapshots`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design2.ts`; source SHA-256 `313a4b9976f8642e892404b5b59f84a620f9f96266bdc6b3e74ddcb466520da7`; alternative Go snippet SHA-256 `faa20a1c4ba008394a731bef0f1b0f4f49c20967228ff0cbd9a6110a9986d7ac`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-snapshot-array/variants/room-implementation-v3-per-index-version-history.png`.
- Candidate image: `room-implementation-v3-alt-full-state-snapshots.png` (SHA-256 `4728cc41b3d4588664526f160ef4a1c3496bf8a5a57c2ff81f0d6fff61a5a2e4`).

## Physical contract

- Performer: Ness; wing: workshop-bench/open-machine.
- Major data structure: array of complete copied states.
- Code techniques checked: full-array copy; snapshot list; indexed retrieval.
- Required visual cue: The saved [5,0,0] tray remains intact while the current tray changes to [6,0,0].
- Worked candidate trace: Set index 0 to 5, snap the full [5,0,0] state, then set current index 0 to 6; get(0,snap0) still returns 5.
- Visible motion: A character seals a full-state tray and then changes only the current tray.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate copies full arrays, whereas the primary stores per-index version histories.

## Causal inference

- Visual paradox: An old value survives even though the live array has changed.
- Constraint question: Where was the old value preserved?
- Invariant rule: Each snapshot is a complete copy, so later writes cannot mutate earlier trays.
- Code mapping: snapshots.append(copy(current)); get(index,snapId) reads snapshots[snapId][index].
- Counterfactual: Save a reference instead of a copy: the old snapshot changes from 5 to 6.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. A character seals a full-state tray and then changes only the current tray.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
