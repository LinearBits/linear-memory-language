# Design Tic-Tac-Toe — alternative implementation Memory Room candidate

Publication state: candidate. The approved room remains selected.

## Evidence

- Alternative: Board line scan (`board-line-scan`).
- Reference Go code: `packages/anim-animations/src/imported/alternativeApproaches.design2.ts`; source SHA-256 `313a4b9976f8642e892404b5b59f84a620f9f96266bdc6b3e74ddcb466520da7`; alternative Go snippet SHA-256 `331bc3624bf02de0ee10461215472da2a2d04788fad84a427f7b6f01d9438d83`.
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Primary candidate: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-tic-tac-toe/variants/room-implementation-v3-signed-row-win.png`.
- Candidate image: `room-implementation-v3-alt-board-line-scan.png` (SHA-256 `3c81d1be5775a975639564e2da8eb34461ecb5202a62bf0712011fbb146953c8`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: two-dimensional board of played marks.
- Code techniques checked: board array; row scan; column scan; diagonal scan.
- Required visual cue: The new mark occupies a board cell; the win test visibly scans crossing lines on the actual board.
- Worked candidate trace: After a mark, inspect its row, column, and applicable diagonals for a complete player line.
- Visible motion: A player places one tile and checks each physical line that can pass through that tile.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Reason for a separate room: The alternate stores the board and scans lines, unlike the primary row, column, and diagonal counters.

## Causal inference

- Visual paradox: A player can win without maintaining running row-count dials.
- Constraint question: Which lines must be checked after one move?
- Invariant rule: Only lines through the latest cell can become newly complete; their board cells are the source of truth.
- Code mapping: board[row][col] = player; scan row, column, and diagonals for n matching marks.
- Counterfactual: Ignore the newly completed diagonal: the board shows a win while the method returns false.

## Render direction

Show the named structure as a working prop in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Keep the established cast and Palace Wing architecture. A player places one tile and checks each physical line that can pass through that tile.

## Review focus

Inspect the image at full size and card size for the exact data, action, performer, and code mechanism. This local candidate requires owner review before it replaces an approved image.
