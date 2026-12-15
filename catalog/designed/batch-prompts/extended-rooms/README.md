# Extended room batches

Rooms are ordered by scene-kit reuse priority from `problems/BY-SCENE.md`, 20 images per batch. Each materialized batch contains its own deduplicated `uploads/` folder with exact canonical filenames and matching `@name` prompt references. Every extended job includes its existing room.png as the edit target and writes non-destructively to variants/room-extended.png.

Build the next batch with `node catalog/designed/tools/build-room-batches.mjs <batch-number> --extended`.

| Batch | Images | Prompt | First room | Last room |
| ---: | ---: | --- | --- | --- |
| 1 | 20 | `batch-01/batch-prompt.md` | stairwell-landing/badger/imp-25-critical-connections-in-a-network | stairwell-landing/badger/prep-trees-is-symmetric |
| 2 | 20 | `batch-02/batch-prompt.md` | stairwell-landing/badger/prep-trees-longest-path-with-different-adjacent-characters | compositor-bench/buffer/prep-math-multiply-string-numbers |
| 3 | 20 | `batch-03/batch-prompt.md` | compositor-bench/buffer/prep-math-multiply-strings | compositor-bench/buffer/prep-strings-shortest-way-to-form-string |
| 4 | 20 | `batch-04/batch-prompt.md` | compositor-bench/buffer/prep-strings-strings-differ-by-one-character | workshop-bench/open-machine/prep-design-insert-delete-getrandom-o1 |
| 5 | 20 | `batch-05/batch-prompt.md` | workshop-bench/open-machine/prep-design-load-balancer | pantry-run/long-arms/prep-arrays-next-permutation |
| 6 | 20 | `batch-06/batch-prompt.md` | pantry-run/long-arms/prep-arrays-remove-duplicates-in-place | partition-maze/badger/imp-45-word-search-ii |
| 7 | 20 | `batch-07/batch-prompt.md` | partition-maze/badger/number-of-islands | chain-workshop/re-link/prep-linked-lists-insert-into-a-sorted-circular-linked-list |
| 8 | 20 | `batch-08/batch-prompt.md` | chain-workshop/re-link/prep-linked-lists-last-men-standing | pantry-run/byte-switches/prep-math-find-missing-number |
| 9 | 20 | `batch-09/batch-prompt.md` | pantry-run/byte-switches/prep-math-find-single-number | pantry-run/magnifying-glass/prep-hash-maps-find-k-closest-to-center |
| 10 | 20 | `batch-10/batch-prompt.md` | pantry-run/magnifying-glass/prep-hash-maps-find-top-k-frequent-elements | plate-tower/buffer/prep-stacks-queues-infix-to-postfix |
| 11 | 20 | `batch-11/batch-prompt.md` | plate-tower/buffer/prep-stacks-queues-prefix-to-postfix | trophy-shelf/shelf-rank/heap-sort |
| 12 | 20 | `batch-12/batch-prompt.md` | trophy-shelf/shelf-rank/imp-19-maximum-score-of-a-node-sequence | tiled-floor/big-head/edit-distance |
| 13 | 20 | `batch-13/batch-prompt.md` | tiled-floor/big-head/imp-4-floyd-city-of-blinding-lights | pantry-run/chalk-pair/prep-math-sum-of-digits |
| 14 | 20 | `batch-14/batch-prompt.md` | pantry-run/greedy-grab/prep-arrays-jump-game | compositor-bench/badger/imp-33-strobogrammatic-number-ii |
| 15 | 20 | `batch-15/batch-prompt.md` | compositor-bench/badger/imp-34-generate-parentheses | compositor-bench/greedy-grab/prep-strings-minimum-time-to-make-rope-colorful |
| 16 | 20 | `batch-16/batch-prompt.md` | compositor-bench/greedy-grab/prep-strings-text-justification | key-cabinet/byte-switches/prep-strings-count-words-obtained-after-adding-a-letter |
| 17 | 20 | `batch-17/batch-prompt.md` | nesting-drawers/buffer/prep-strings-sum-of-prefix-scores-of-strings | compositor-bench/gigabyte/imp-3-remove-invalid-parentheses |
| 18 | 20 | `batch-18/batch-prompt.md` | detective-corkboard/magnifying-glass/imp-17-maximal-network-rank | stairwell-landing/two-windows/prep-trees-lowest-common-ancestor-of-a-binary-tree-iii |
| 19 | 20 | `batch-19/batch-prompt.md` | tiled-floor/buffer/prep-matrices-check-if-word-can-be-placed-in-crossword | nesting-drawers/magnifying-glass/trie-methods-core |
| 20 | 1 | `batch-20/batch-prompt.md` | hotel-booking-board/greedy-grab/interval-scheduling | hotel-booking-board/greedy-grab/interval-scheduling |
