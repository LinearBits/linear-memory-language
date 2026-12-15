# Edit Distance — v2.15 five-texture visual cue

## Source and reference

- Designated source: the Go `editDistance` implementation in `problems.json`.
- Canonical characters: Link and Buffer character sheets under `catalog/designed/memory-language/characters/`.
- Prior selected cue: `room-visual-cue-v2.6.png`; the new room was restaged from the character sheets to align the worked cell and open the workshop depth.
- Full v2.15 room spec and assembled render prompt: `../../../../pending-room-revisions.json` and `prompt-room-pending.md`.

## Final generation brief

Make a realistic, walkable 16:9 3D checkerboard workshop viewed at eye level from the doorway. Near foreground: a quiet undyed rug with exactly two countable border stripes for Medium. In the middle: one floor DP grid with HORSE on five top rail tiles and ROS on three left rail tiles. Behind it: receding benches and a visible open far doorway, all in focus. One Link, with the bottom-up compact upper body and dominant long waist-to-sole legs, attends to the O/O cell. Two calm Buffers finish the letter rails with blank spare tiles; no duplicate input letters appear in their hands.

The top-left empty-prefix corner is 0. The adjacent H/R, O/R, H/O, and O/O cells form the exact square `1 2 / 2 1`; thin guide lines from the two O tiles meet at O/O. A solved H/R chip tips itself along the diagonal to the equal-letter O/O chip, so the value stays 1. The final S/E cell holds 3. All remaining cells may be plain floor tiles. A continuous green route through floor seams encodes O(m·n) work over total table cells, without covering data. Do not add an equation, sign, extra value, alternate runtime chart, or another impossible action.

Place at least five small lived-in marks: branched side-wall plaster crack; chipped grid divider beside the active O/O value; bandage on one Buffer's knee; frayed near-left rug corner; short floor scuff in front of the rug. Keep the marks below the cell update in salience.

## Image edit record

The first render was corrected to put the `1 2 / 2 1` square under H/O and R/O, move the 3 into the lower-right result area, replace a held duplicate E with a blank tile, change the corner chip to 0, reshape Link into the long-leg bottom-up pose, uncover the top O, strengthen the wood chip and floor scuff, and replace a held duplicate R with a blank tile. The reviewed source is `room-audit-v2.15-five-textures-v2.png` (1672×941). Catalog sync and asset publication are still required before it is live.
