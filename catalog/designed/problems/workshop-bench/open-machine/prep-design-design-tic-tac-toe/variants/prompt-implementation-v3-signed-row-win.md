# Design Tic-Tac-Toe — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-design-tic-tac-toe`; code SHA-256 `4452377dbb7fb163ffadd63cbd0e27335ac5be0241843e5ee54ac960504483a7`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: signed row and column arrays; diagonal counters.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-design-tic-tac-toe/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-signed-row-win.png` (SHA-256 `8fb4462720e3c14e4c7864fd97d849b98f5f76f45db66a572cb9d89b2d4097f3`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: signed row and column arrays plus two diagonal totals.
- Required visual cue: row, column, and diagonal totals reveal the winning line.
- Worked candidate trace: P1 at (0,0),(0,1),(0,2); P2 at (1,0),(1,1); final row +3 returns 1.
- Visible motion: Dex advances the top-row total to +3 and reveals player 1.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(1) time per move · O(n) space

## Causal inference

- Visual paradox: A win appears from four line counters while the machine stores no move grid.
- Constraint question: Why does a line reaching ±n prove one player owns it?
- Invariant rule: rows[r], cols[c], diag and anti each equal (player-1 marks − player-2 marks) on that line, so a line is entirely one player's exactly when its total is ±n.
- Code mapping (condensed): `delta := +1 for player 1 else -1; rows[row]+=delta; cols[col]+=delta; update eligible diagonals; abs(total)==n.`
- Counterfactual: Rescan the whole board or miss the anti-diagonal at row+col=n-1. A valid diagonal win is lost or a move costs more than constant time.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the signed row and column arrays plus two diagonal totals a natural physical part of the open machine; freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
