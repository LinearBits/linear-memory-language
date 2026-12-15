# Problem rooms — 381 problems, nested by what they share

```
problems/<setting>/<kit>/<problem-id>/prompt.md
```

- **setting** = the room (the invariant-carrying data structure): `pantry-run`, `compositor-bench`,
  `key-cabinet`, `plate-tower`, `ticket-hallway`, `chain-workshop`, `stairwell-landing`,
  `detective-corkboard`, `partition-maze`, `tiled-floor`, `trophy-shelf`, `nesting-drawers`,
  `hotel-booking-board`, `conveyor-slot`, `gear-machine`, `lantern-corridors`, `breaker-panel`,
  `workshop-bench`, `bike-stand` — each is one asset under `../assets/settings/`.
- **kit** = the anchor: an owner (`badger` DFS · `gigabyte` BFS · `buffer` strings) or a beacon id
  (`long-arms`, `sliding-window`, `too-hot-too-cold`, `big-head`, `magnifying-glass`…). Every
  room in a kit shares the setting asset + anchor asset + most props → render them as a family
  with the same assets (character art, tools, furniture).
- Each problem folder: `prompt.md` (the problem in one breath · the five-word turn · room spec
  JSON · assets used, linked · paste-ready render prompt in §12 order · recall probe) — drop
  `room.png` there when rendered. Never overwrite a published parent or extended plate for a
  visual correction; add `variants/room-visual-cue.png` plus `variants/prompt-visual-cue.md` so
  the corrected plate can be reviewed without replacing either published room. Publication is
  default-deny: only cues marked `approved` in `visual-cue-reviews.json`, with matching file hashes
  and reviewed `metadata.mnemonic` and `metadata.enrichment`, open first. That metadata describes
  the cue itself; parent and extended rooms retain their own reviews. Rejected or unreviewed sources
  stay in the workstation but are excluded from selections.
- To correct a rejected cue, preserve its source, prompt, and review. Add
  `variants/room-visual-cue-v2.6.png` and `variants/prompt-visual-cue-v2.6.md`, then put their
  review under the original review's `replacement` key. The validator checks both candidates;
  the approved replacement becomes the selected visual cue only when its hashes and reviewed
  metadata match.

`INDEX.md` lists every room. `rooms.json` holds every spec (edit → `node ../tools/validate-rooms.mjs`
→ `node ../tools/assemble-rooms.mjs`). `problems.json` is the catalog export the encoder worked from;
`_batches/` are the encoder's input slices.

For grammar v2.15+ rooms, `textures` contains at least five `{ surface, detail }` entries.
Use `nearCue: true` on a mark beside an existing value, boundary, or action; vary at
least three surfaces among `ground`, `wall`, `architecture`, `furniture`, `asset`,
`person`, and `rug`. The assembler appends their concise details in `[TEXTURE]`.

For Arrays and Dynamic Programming rooms authored at grammar v2.17+, inspect the
designated Go solution for a real 2-D or 3-D array, including matrix inputs and
retained or rolling DP state. Add `dimensionClones` with `rank`, the original `human`,
and one `positions` entry for each visible copy. A 2-D array has the original plus
one full-size identical twin on its two index directions; a 3-D array has the
original plus three full-size identical clones on the origin and three axes.
Independent 1-D arrays, tuple-key maps, and queues of state tuples do not count.
The validator compares this field with the designated Go code, and the assembler
emits the character-copy cue in `[DIMENSIONS]`.

`pending-room-revisions.json` holds reviewed room revisions that are not published yet: each
entry keeps the revised `spec`, its assembled `roomPrompt` (a `variants/` file and hash),
and the full `visualCueReview` record that will replace the published one. `rooms.json`,
`visual-cue-reviews.json`, and every generated selection keep the published state, while
both validators check the pending entries. To release one, first publish its grammar version
and selected art through the public Big O City repository and re-pin it with `npm run
big-o-city:import`. Then move the spec and review into the published files (raising
`expectedSources`), regenerate its `prompt.md` with `node ../tools/assemble-rooms.mjs
--only-ids=<id>` (compare it with the held room prompt), and run `npm run
assets:sync-designed-rooms`. Upload the new catalog keys and measure their plate dots before
deploying.

## Gotcha — which solution is the reference

A problem's **designated reference solution is the primary one** (Go, `referenceSolution` in
`problems.json`); the Python entry is a **port** and sometimes simplifies the algorithm. A room
must be encoded from the designated reference: `prep-design-dictionary-and-spell` was first
encoded from its Python port (a `set` + `startswith`) and missed the Go trie + depth-first
suggest walk — and therefore missed Badger, whose rule that walk fires.

`tools/validate-rooms.mjs` now reads both texts and flags a room whose reference solution walks
a structure depth-first, or drains a frontier queue, without the owner that rule binds. The
`_batches/*.json` encoder inputs carry `referenceSolution` first and `portSolution` second.
