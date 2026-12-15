# Robot Room Cleaner — visual cue provenance

Room ID: `imp-13-robot-room-cleaner`. Grammar v2.2. The visual cue follows the current room specification and published example; parent and extended plates are preserved.

## Exact submitted ImageGen prompts

### Pass 1 — 2026-10-11T15:59:00.212Z

Edit the supplied cinematic 3D room-cleaner memory scene. Preserve miner Badger, teen detective Ness, child Leo, doorway view, wall art, boarded trap door, and deep red three-stripe rug. Make the teaching floor a precise THREE-by-THREE room grid for published Robot Room Cleaner Example 1: row0 '1 1 1'; row1 '1 0 1'; row2 '1 1 1'. In THIS problem, 1 means open/cleanable and 0 means blocked. Show eight cleanable 1 cells visibly swept/bright, with the single center 0 cell a solid blocked wall. Place a small robot marker at start coordinate (1,0), the middle-left cell. Include a clean clear board on back wall or floor key: '1 = OPEN', '0 = WALL', 'START (1,0)', '8 CELLS CLEANED'. Four small direction arrows up/right/down/left by Badger may cue DFS and backtracking, but no route may cross the center wall. No extra maze cells, no claim that 0 is open, no wrong count. The 3×3 grid must be unmistakable and exact.

The final result was normalized to a 1376 × 768 PNG with Sharp. The room specification in `problems/rooms.json` is the semantic contract.
