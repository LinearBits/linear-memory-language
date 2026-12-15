# Grouped by scene — one asset kit, many rooms

Every row is a **scene kit**: one setting asset + one anchor asset. Render the kit once and
every room below reuses it — only the data, the oddity and the tone change.

| Scene kit | Rooms | Shared props | Humans cast |
| --- | --- | --- | --- |
| [`stairwell-landing` / `badger`](./stairwell-landing/badger/README.md) | 35 | `next-cells-plate-tower` `landing-niche-value` `rail-end-cap` `high-water-peg` `cross-empty-slot` `list-link-size-sorted` | bruno, leo, ness, dex, prof-quest, ben, h, link, tya |
| [`compositor-bench` / `buffer`](./compositor-bench/buffer/README.md) | 31 | `string-type-case` `output-bench` `map-bare-tag-vs-keyed-tag` `bare-hook` `cross-empty-slot` `high-water-peg` | bruno, link, dex, leo, ben, ness, h, tya, prof-quest |
| [`workshop-bench` / `open-machine`](./workshop-bench/open-machine/README.md) | 31 | `bench-slot-lever-lip` `map-bare-tag-vs-keyed-tag` `output-bench` `spacer-blanks` `trie-closed-box-end-of-word` `cross-empty-slot` | prof-quest, ben, bruno, leo, link, ness, tya, dex, h |
| [`pantry-run` / `long-arms`](./pantry-run/long-arms/README.md) | 15 | `open-lids-behind` `skipped-lid` `high-water-peg` `output-bench` `under-arm-temp` `adjacent-hands` | tya, dex, ness, link, prof-quest, h, leo, bruno |
| [`partition-maze` / `badger`](./partition-maze/badger/README.md) | 12 | `skirting-bounds` `checker-chip-state` `high-water-peg` `drawer-depth-matches-trench` `trie-closed-box-end-of-word` `cross-empty-slot` | leo, h, ness, link, prof-quest, tya, bruno, dex |
| [`pantry-run` / `too-hot-too-cold`](./pantry-run/too-hot-too-cold/README.md) | 11 | `lidded-run-ahead` `high-water-peg` `cross-empty-slot` `adjacent-hands` `two-end-vessels` | ben, tya, h, bruno, leo, dex, prof-quest, link, ness |
| [`chain-workshop` / `re-link`](./chain-workshop/re-link/README.md) | 11 | `dummy-ring` `carabiner-saved-next` `list-link-size-sorted` `cross-empty-slot` `rail-end-cap` | dex, tya, h, bruno, leo, ness, link, ben |
| [`stairwell-landing` / `gigabyte`](./stairwell-landing/gigabyte/README.md) | 11 | `map-bare-tag-vs-keyed-tag` `landing-niche-value` `rail-end-cap` `cross-empty-slot` `spacer-blanks` | bruno, tya, ness, ben, h, prof-quest, link, dex |
| [`pantry-run` / `byte-switches`](./pantry-run/byte-switches/README.md) | 10 | `cross-empty-slot` `open-lids-behind` | dex, leo, h, ben, tya, ness |
| [`key-cabinet` / `magnifying-glass`](./key-cabinet/magnifying-glass/README.md) | 10 | `map-bare-tag-vs-keyed-tag` `bare-hook` `output-bench` `string-type-case` `high-water-peg` `prefix-vessel-row` | prof-quest, ness, h, ben, leo, dex, link, tya |
| [`pantry-run` / `magnifying-glass`](./pantry-run/magnifying-glass/README.md) | 9 | `open-lids-behind` `pigeonhole-bucket-rack` `map-bare-tag-vs-keyed-tag` `output-bench` `high-water-peg` `lashed-pair` | prof-quest, link, leo, dex, ben, ness |
| [`pantry-run` / `big-head`](./pantry-run/big-head/README.md) | 9 | `output-bench` `high-water-peg` `open-lids-behind` `skipped-lid` `lidded-run-ahead` `lashed-pair` | tya, h, ness, leo, bruno, prof-quest, dex, ben |
| [`plate-tower` / `buffer`](./plate-tower/buffer/README.md) | 8 | `spacer-blanks` `output-bench` `cross-empty-slot` `plate-and-lid` `high-water-peg` | leo, ben, tya, h, ness, link |
| [`pantry-run` / `badger`](./pantry-run/badger/README.md) | 8 | `open-lids-behind` `skipped-lid` `output-bench` `high-water-peg` `memo-jars-on-the-works` | leo, ness, link, bruno, ben, tya, prof-quest |
| [`compositor-bench` / `sliding-window`](./compositor-bench/sliding-window/README.md) | 7 | `map-bare-tag-vs-keyed-tag` `high-water-peg` `string-type-case` `output-bench` `spacer-blanks` `lazy-susan-ring-buffer` | leo, tya, h, ness, bruno |
| [`trophy-shelf` / `shelf-rank`](./trophy-shelf/shelf-rank/README.md) | 7 | `lashed-pair` `checker-chip-state` `high-water-peg` `skirting-bounds` `two-mirrored-shelves-median` `under-arm-temp` | h, link, tya, ness, ben, dex, bruno, leo |
| [`compositor-bench` / `big-head`](./compositor-bench/big-head/README.md) | 7 | `map-bare-tag-vs-keyed-tag` `cross-empty-slot` `spacer-blanks` | tya, dex, link, ness |
| [`hotel-booking-board` / `booking-board`](./hotel-booking-board/booking-board/README.md) | 7 | `board-loose-slat-tray` | tya, link, ben, h, leo, ness, bruno, dex |
| [`tiled-floor` / `big-head`](./tiled-floor/big-head/README.md) | 7 | `high-water-peg` `skirting-bounds` `checker-chip-state` `cross-empty-slot` `two-end-vessels` | dex, link, tya, h, ness, leo, bruno, ben |
| [`partition-maze` / `gigabyte`](./partition-maze/gigabyte/README.md) | 7 | `checker-chip-state` `cross-empty-slot` `skirting-bounds` | h, ness, ben, leo |
| [`pantry-run` / `chalk-pair`](./pantry-run/chalk-pair/README.md) | 7 | `cross-empty-slot` `high-water-peg` `skipped-lid` `lidded-run-ahead` `open-lids-behind` | dex, h, bruno, ben, link, tya |
| [`pantry-run` / `greedy-grab`](./pantry-run/greedy-grab/README.md) | 6 | `high-water-peg` `open-lids-behind` `pigeonhole-bucket-rack` `lidded-run-ahead` `output-bench` `skipped-lid` | ben, ness, bruno, tya, leo, dex, h, prof-quest |
| [`tiled-floor` / `tile-march`](./tiled-floor/tile-march/README.md) | 6 | `skirting-bounds` `output-bench` `cross-empty-slot` `high-water-peg` | bruno, leo, ness, prof-quest, link, ben, dex |
| [`pantry-run` / `rolled-sheet`](./pantry-run/rolled-sheet/README.md) | 5 | `under-arm-temp` `open-lids-behind` `high-water-peg` | tya, h, leo, prof-quest, dex, ben, ness, link, bruno |
| [`compositor-bench` / `badger`](./compositor-bench/badger/README.md) | 5 | `output-bench` | ben, prof-quest, h, dex |
| [`pantry-run` / `sliding-window`](./pantry-run/sliding-window/README.md) | 4 | `high-water-peg` | h, link, tya, bruno |
| [`pantry-run` / `taller-arrival`](./pantry-run/taller-arrival/README.md) | 3 | `high-water-peg` `output-bench` `open-lids-behind` | ness, link, h, bruno, leo |
| [`key-cabinet` / `chalk-pair`](./key-cabinet/chalk-pair/README.md) | 3 | `map-bare-tag-vs-keyed-tag` `high-water-peg` `bare-hook` | ben, ness, dex |
| [`pantry-run` / `height-lineup`](./pantry-run/height-lineup/README.md) | 3 | `adjacent-hands` `under-arm-temp` `open-lids-behind` | tya, bruno, leo, ness, ben |
| [`pantry-run` / `minions`](./pantry-run/minions/README.md) | 3 | `output-bench` | dex, prof-quest, bruno, tya |
| [`compositor-bench` / `greedy-grab`](./compositor-bench/greedy-grab/README.md) | 3 | `output-bench` `spacer-blanks` | ben, tya, dex |
| [`key-cabinet` / `buffer`](./key-cabinet/buffer/README.md) | 3 | `map-bare-tag-vs-keyed-tag` `bare-hook` `output-bench` | prof-quest, leo, link |
| [`chain-workshop` / `minions`](./chain-workshop/minions/README.md) | 3 | `dummy-ring` `list-link-size-sorted` `cross-empty-slot` `rail-end-cap` | h, prof-quest, bruno, leo, tya, link |
| [`detective-corkboard` / `family-table`](./detective-corkboard/family-table/README.md) | 3 | `drag-scuffs` `graph-clusters-components` `edge-list-on-the-desk` | bruno, h, dex, leo |
| [`bike-stand` / `gigabyte`](./bike-stand/gigabyte/README.md) | 3 | `edge-list-on-the-desk` | tya, leo |
| [`compositor-bench` / `chalk-pair`](./compositor-bench/chalk-pair/README.md) | 3 | `output-bench` | tya, bruno, leo, link, h |
| [`pantry-run` / `two-windows`](./pantry-run/two-windows/README.md) | 2 | `output-bench` `cross-empty-slot` | tya, bruno |
| [`key-cabinet` / `byte-switches`](./key-cabinet/byte-switches/README.md) | 2 | `map-bare-tag-vs-keyed-tag` `bare-hook` | tya, leo, ness |
| [`nesting-drawers` / `buffer`](./nesting-drawers/buffer/README.md) | 2 | `trie-closed-box-end-of-word` `cross-empty-slot` | bruno, ness, h, tya |
| [`chain-workshop` / `two-walkers`](./chain-workshop/two-walkers/README.md) | 2 | — | ness, bruno, leo, dex, h, prof-quest |
| [`key-cabinet` / `big-head`](./key-cabinet/big-head/README.md) | 2 | `map-bare-tag-vs-keyed-tag` `bare-hook` `high-water-peg` | tya, ness, link, ben |
| [`plate-tower` / `magnifying-glass`](./plate-tower/magnifying-glass/README.md) | 2 | `lashed-pair` | prof-quest |
| [`conveyor-slot` / `magnifying-glass`](./conveyor-slot/magnifying-glass/README.md) | 2 | `stream-k-trough` `peek-flap` `armful-batch` | dex, leo, ness |
| [`tiled-floor` / `long-arms`](./tiled-floor/long-arms/README.md) | 2 | `skirting-bounds` `checker-chip-state` | tya, ben, bruno |
| [`partition-maze` / `big-head`](./partition-maze/big-head/README.md) | 2 | `skirting-bounds` | tya, prof-quest, leo, ness |
| [`tiled-floor` / `magnifying-glass`](./tiled-floor/magnifying-glass/README.md) | 2 | `checker-chip-state` `skirting-bounds` `high-water-peg` | prof-quest, leo |
| [`key-cabinet` / `badger`](./key-cabinet/badger/README.md) | 2 | `map-bare-tag-vs-keyed-tag` `output-bench` `bare-hook` | tya, bruno |
| [`compositor-bench` / `gigabyte`](./compositor-bench/gigabyte/README.md) | 2 | `bare-hook` `output-bench` | prof-quest, leo |
| [`detective-corkboard` / `magnifying-glass`](./detective-corkboard/magnifying-glass/README.md) | 2 | `edge-list-on-the-desk` | prof-quest, ness |
| [`gear-machine` / `gear-nest`](./gear-machine/gear-nest/README.md) | 2 | — | dex, leo, h, bruno |
| [`compositor-bench` / `rolled-sheet`](./compositor-bench/rolled-sheet/README.md) | 2 | — | ness, tya, leo, ben |
| [`nesting-drawers` / `badger`](./nesting-drawers/badger/README.md) | 2 | `drawer-depth-matches-trench` `cross-empty-slot` `trie-closed-box-end-of-word` | bruno, dex |
| [`pantry-run` / `two-walkers`](./pantry-run/two-walkers/README.md) | 1 | — | leo, bruno, ben |
| [`pantry-run` / `two-end-vessels`](./pantry-run/two-end-vessels/README.md) | 1 | `output-bench` | bruno |
| [`pantry-run` / `buffer`](./pantry-run/buffer/README.md) | 1 | `adjacent-hands` `high-water-peg` | h |
| [`key-cabinet` / `family-table`](./key-cabinet/family-table/README.md) | 1 | `map-bare-tag-vs-keyed-tag` `output-bench` | bruno |
| [`chain-workshop` / `two-windows`](./chain-workshop/two-windows/README.md) | 1 | `cross-empty-slot` | ben |
| [`chain-workshop` / `magnifying-glass`](./chain-workshop/magnifying-glass/README.md) | 1 | `cross-empty-slot` | prof-quest |
| [`chain-workshop` / `badger`](./chain-workshop/badger/README.md) | 1 | `next-cells-plate-tower` | link |
| [`chain-workshop` / `gear-nest`](./chain-workshop/gear-nest/README.md) | 1 | `output-bench` `cross-empty-slot` | dex |
| [`ticket-hallway` / `taller-arrival`](./ticket-hallway/taller-arrival/README.md) | 1 | — | bruno, leo |
| [`stairwell-landing` / `minions`](./stairwell-landing/minions/README.md) | 1 | `rail-end-cap` `landing-niche-value` | ben, h |
| [`stairwell-landing` / `split-staircase`](./stairwell-landing/split-staircase/README.md) | 1 | `high-water-peg` `landing-niche-value` `rail-end-cap` | ness, leo |
| [`stairwell-landing` / `two-windows`](./stairwell-landing/two-windows/README.md) | 1 | `rail-end-cap` | prof-quest, link |
| [`tiled-floor` / `buffer`](./tiled-floor/buffer/README.md) | 1 | `cross-empty-slot` `skirting-bounds` | h, dex |
| [`tiled-floor` / `two-windows`](./tiled-floor/two-windows/README.md) | 1 | — | ness |
| [`tiled-floor` / `chalk-pair`](./tiled-floor/chalk-pair/README.md) | 1 | `under-arm-temp` | dex, ben |
| [`gear-machine` / `badger`](./gear-machine/badger/README.md) | 1 | — | leo |
| [`compositor-bench` / `sad-return`](./compositor-bench/sad-return/README.md) | 1 | `spacer-blanks` `output-bench` | ness, link |
| [`tiled-floor` / `sad-return`](./tiled-floor/sad-return/README.md) | 1 | — | dex, leo |
| [`tiled-floor` / `gigabyte`](./tiled-floor/gigabyte/README.md) | 1 | `skirting-bounds` | dex |
| [`compositor-bench` / `family-table`](./compositor-bench/family-table/README.md) | 1 | `drag-scuffs` | dex |
| [`bike-stand` / `badger`](./bike-stand/badger/README.md) | 1 | `edge-list-on-the-desk` | link |
| [`lantern-corridors` / `lamp-carrier`](./lantern-corridors/lamp-carrier/README.md) | 1 | — | ness, h |
| [`detective-corkboard` / `shortest-rope`](./detective-corkboard/shortest-rope/README.md) | 1 | `edge-list-on-the-desk` | link, leo |
| [`compositor-bench` / `too-hot-too-cold`](./compositor-bench/too-hot-too-cold/README.md) | 1 | `high-water-peg` | ness, link |
| [`pantry-run` / `gear-nest`](./pantry-run/gear-nest/README.md) | 1 | `lidded-run-ahead` | prof-quest, ben |
| [`hotel-booking-board` / `too-hot-too-cold`](./hotel-booking-board/too-hot-too-cold/README.md) | 1 | `board-loose-slat-tray` `high-water-peg` | h, tya |
| [`gear-machine` / `big-head`](./gear-machine/big-head/README.md) | 1 | `memo-jars-on-the-works` | tya, ness |
| [`hotel-booking-board` / `chalk-pair`](./hotel-booking-board/chalk-pair/README.md) | 1 | — | ben, link |
| [`hotel-booking-board` / `big-head`](./hotel-booking-board/big-head/README.md) | 1 | `board-loose-slat-tray` | leo, prof-quest, ness |
| [`pantry-run` / `shuffled-deck`](./pantry-run/shuffled-deck/README.md) | 1 | — | dex, tya |
| [`key-cabinet` / `shuffled-deck`](./key-cabinet/shuffled-deck/README.md) | 1 | `map-bare-tag-vs-keyed-tag` `bare-hook` | ness, bruno |
| [`nesting-drawers` / `magnifying-glass`](./nesting-drawers/magnifying-glass/README.md) | 1 | `trie-closed-box-end-of-word` `cross-empty-slot` | h |
| [`hotel-booking-board` / `greedy-grab`](./hotel-booking-board/greedy-grab/README.md) | 1 | `board-loose-slat-tray` | ben, link |

## Rooms per kit

### `bike-stand` / `badger` — The bike assembly stand
- [Topological sort (DFS post-order)](./bike-stand/badger/topological-sort/prompt.md) — _Mount only after children finish_

### `bike-stand` / `gigabyte` — The bike assembly stand
- [Course Schedule](./bike-stand/gigabyte/course-schedule/prompt.md) — _Two finish; three stay locked_
- [Find All Possible Recipes from Given Supplies](./bike-stand/gigabyte/imp-15-find-all-possible-recipes-from-given-supplies/prompt.md) — _Zero strings pulling means buildable._
- [Alien Dictionary](./bike-stand/gigabyte/imp-2-alien-dictionary/prompt.md) — _First difference gives one edge._

### `chain-workshop` / `badger` — Chain workshop
- [Flatten doubly linked list](./chain-workshop/badger/prep-linked-lists-flatten-doubly-linked-list/prompt.md) — _Child first; tail becomes prev_

### `chain-workshop` / `gear-nest` — Chain workshop
- [Print from end](./chain-workshop/gear-nest/prep-linked-lists-print-from-end/prompt.md) — _unwinding prints the tail first_

### `chain-workshop` / `magnifying-glass` — Chain workshop
- [Find node](./chain-workshop/magnifying-glass/prep-linked-lists-find-node/prompt.md) — _Walk until it matches; stop_

### `chain-workshop` / `minions` — Chain workshop
- [Merge K sorted lists](./chain-workshop/minions/prep-linked-lists-merge-k-sorted-lists/prompt.md) — _merge pairs, halve the pile_
- [Sort linked list](./chain-workshop/minions/prep-linked-lists-sort-linked-list/prompt.md) — _cut the middle, merge back_
- [Convert sorted linked list to BST](./chain-workshop/minions/prep-trees-convert-sorted-linked-list-to-bst/prompt.md) — _Build left, then take head._

### `chain-workshop` / `re-link` — Chain workshop
- [Add two numbers](./chain-workshop/re-link/prep-linked-lists-add-two-numbers/prompt.md) — _Sum past ten carries forward_
- [Copy List with Random Pointer](./chain-workshop/re-link/prep-linked-lists-copy-list-with-random-pointer/prompt.md) — _Copy hangs right after original_
- [Delete every Kth node in DLL](./chain-workshop/re-link/prep-linked-lists-delete-every-kth-node-in-dll/prompt.md) — _Unclip both sides; neighbours rejoin_
- [Delete node](./chain-workshop/re-link/prep-linked-lists-delete-node/prompt.md) — _Become your successor, skip it_
- [Insert into a Sorted Circular Linked List](./chain-workshop/re-link/prep-linked-lists-insert-into-a-sorted-circular-linked-list/prompt.md) — _the big-to-small seam still fits_
- [Last men standing](./chain-workshop/re-link/prep-linked-lists-last-men-standing/prompt.md) — _the count wraps the ring_
- [Merge two sorted lists](./chain-workshop/re-link/prep-linked-lists-merge-two-sorted-lists/prompt.md) — _leftover chain clips on whole_
- [Reverse linked list](./chain-workshop/re-link/prep-linked-lists-reverse-linked-list/prompt.md) — _hold next before you flip_
- [Reverse Nodes in k-Group](./chain-workshop/re-link/prep-linked-lists-reverse-nodes-in-k-group/prompt.md) — _fewer than k stays put_
- [Convert binary tree to doubly linked list](./chain-workshop/re-link/prep-trees-convert-binary-tree-to-doubly/prompt.md) — _The in-order walk sets order._
- [Reverse linked list](./chain-workshop/re-link/reverse-linked-list/prompt.md) — _old tail becomes the head_

### `chain-workshop` / `two-walkers` — Chain workshop
- [Linked list cycle](./chain-workshop/two-walkers/linked-list-cycle/prompt.md) — _Fast laps slow, they meet_
- [Detect loop](./chain-workshop/two-walkers/prep-linked-lists-detect-loop/prompt.md) — _Reset slow; lockstep finds entry_

### `chain-workshop` / `two-windows` — Chain workshop
- [Find intersection of two lists](./chain-workshop/two-windows/prep-linked-lists-find-intersection-of-two-lists/prompt.md) — _Swap heads; the lengths equalize_

### `compositor-bench` / `badger` — Compositor's bench
- [All Length-K Strings from a Character Set](./compositor-bench/badger/imp-28-combination-of-subset-strings/prompt.md) — _same letters reused every slot_
- [Expression Add Operators](./compositor-bench/badger/imp-31-expression-add-operators/prompt.md) — _multiply undoes the last add_
- [Strobogrammatic Number II](./compositor-bench/badger/imp-33-strobogrammatic-number-ii/prompt.md) — _fill both ends as mirrors_
- [Generate Parentheses](./compositor-bench/badger/imp-34-generate-parentheses/prompt.md) — _close only what is open_
- [Permutations (string)](./compositor-bench/badger/imp-43-permutations/prompt.md) — _every leaf is one ordering_

### `compositor-bench` / `big-head` — Compositor's bench
- [Check if An Original String Exists Given Two Encoded Strings](./compositor-bench/big-head/imp-57-check-if-an-original-string-exists-given-two-enc/prompt.md) — _Digits are debt, not letters._
- [Longest Palindromic Subsequence](./compositor-bench/big-head/imp-67-longest-palindromic-subsequence/prompt.md) — _Matching ends add two inside._
- [Distinct Subsequences](./compositor-bench/big-head/imp-76-distinct-subsequences/prompt.md) — _Skip it, or use it._
- [Regular Expression Matching](./compositor-bench/big-head/imp-82-regular-expression-matching/prompt.md) — _Star means skip or consume_
- [Valid Palindrome III](./compositor-bench/big-head/imp-85-valid-palindrome-iii/prompt.md) — _Keep the longest palindromic subsequence_
- [Minimum Insertions to Form a Palindrome](./compositor-bench/big-head/prep-strings-min-insertions-to-form-palin/prompt.md) — _matching ends add two inside_
- [Word break](./compositor-bench/big-head/prep-strings-word-break/prompt.md) — _Reachable cut plus dictionary word_

### `compositor-bench` / `buffer` — Compositor's bench
- [Add binary](./compositor-bench/buffer/prep-math-add-binary/prompt.md) — _the carry outlives both rails_
- [Add two big string numbers](./compositor-bench/buffer/prep-math-add-two-big-string-numbers/prompt.md) — _nines cascade into fresh place_
- [Convert string to integer](./compositor-bench/buffer/prep-math-convert-string-to-integer/prompt.md) — _stop one digit before overflowing_
- [Is strobogrammatic number](./compositor-bench/buffer/prep-math-is-strobogrammatic-number/prompt.md) — _Each pair must survive rotation._
- [Multiply string numbers](./compositor-bench/buffer/prep-math-multiply-string-numbers/prompt.md) — _each product knows its slot_
- [Multiply Strings](./compositor-bench/buffer/prep-math-multiply-strings/prompt.md) — _carries ripple left, digits stay_
- [Minimum Deletions to Make Character Frequencies Unique](./compositor-bench/buffer/prep-sorting-minimum-deletions-to-make-character-frequencies-unique/prompt.md) — _No two heights may match._
- [Decode String](./compositor-bench/buffer/prep-stacks-queues-decode-string/prompt.md) — _close bracket multiplies, then appends_
- [Add Spaces Around Parentheses in a String](./compositor-bench/buffer/prep-streams-io-add-spaces-around-parentheses-in/prompt.md) — _Pad both sides, squeeze runs._
- [Check palindrome in stream](./compositor-bench/buffer/prep-streams-io-check-palindrome-in-stream/prompt.md) — _Every mirrored pair must match._
- [Count words in file](./compositor-bench/buffer/prep-streams-io-count-words-in-file/prompt.md) — _Each gap ends one word._
- [Custom Sort String](./compositor-bench/buffer/prep-strings-custom-sort-string/prompt.md) — _Ordered letters first, leftovers after_
- [Find and Replace in String](./compositor-bench/buffer/prep-strings-find-and-replace-in-string/prompt.md) — _Rebuild anew; indices never shift_
- [Is anagram](./compositor-bench/buffer/prep-strings-is-anagram/prompt.md) — _Adds and removes cancel out_
- [Is isomorphic](./compositor-bench/buffer/prep-strings-is-isomorphic/prompt.md) — _Each letter keeps one partner_
- [Longest common prefix](./compositor-bench/buffer/prep-strings-longest-common-prefix/prompt.md) — _Stop at first column mismatch_
- [Longest palindromic substring](./compositor-bench/buffer/prep-strings-longest-palindromic-substring/prompt.md) — _grow outward from every centre_
- [Minimum Add to Make Parentheses Valid](./compositor-bench/buffer/prep-strings-minimum-add-to-make-parentheses-valid/prompt.md) — _stranded close needs an open_
- [Minimum Remove to Make Valid Parentheses](./compositor-bench/buffer/prep-strings-minimum-remove-to-make-valid-parentheses/prompt.md) — _unmatched brackets are erased_
- [Number of Steps to Reduce a Number in Binary to One](./compositor-bench/buffer/prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation/prompt.md) — _odd bit costs two, carry rides_
- [Reverse words](./compositor-bench/buffer/prep-strings-reverse-words/prompt.md) — _reverse all, then each word_
- [Reverse Words in a String](./compositor-bench/buffer/prep-strings-reverse-words-in-a-string/prompt.md) — _split, reverse words, rejoin_
- [Rotate string](./compositor-bench/buffer/prep-strings-rotate-string/prompt.md) — _The rotation hides inside s+s_
- [Run length encoding](./compositor-bench/buffer/prep-strings-run-length-encoding/prompt.md) — _Same run grows, change flushes_
- [Shortest Way to Form String](./compositor-bench/buffer/prep-strings-shortest-way-to-form-string/prompt.md) — _Restart source, keep target place_
- [Strings Differ by One Character](./compositor-bench/buffer/prep-strings-strings-differ-by-one-character/prompt.md) — _Mask one column, find repeat_
- [Swap Adjacent in LR String](./compositor-bench/buffer/prep-strings-swap-adjacent-in-lr-string/prompt.md) — _L slides left, R right_
- [Swap even odd](./compositor-bench/buffer/prep-strings-swap-even-odd/prompt.md) — _Swap pairs, stride by two_
- [Valid Number](./compositor-bench/buffer/prep-strings-valid-number/prompt.md) — _After e, digits start over_
- [Longest repeated substring](./compositor-bench/buffer/prep-tries-longest-repeated-substring/prompt.md) — _Sorted neighbours share the most._
- [Valid palindrome](./compositor-bench/buffer/valid-palindrome-core/prompt.md) — _Ends match, step both inward_

### `compositor-bench` / `chalk-pair` — Compositor's bench
- [Base 26 encoding](./compositor-bench/chalk-pair/prep-math-base-26-encoding/prompt.md) — _subtract one before every remainder_
- [Fizzbuzz](./compositor-bench/chalk-pair/prep-math-fizzbuzz/prompt.md) — _Fifteen must be tested first._
- [Integer to English Words](./compositor-bench/chalk-pair/prep-math-integer-to-english-words/prompt.md) — _Chunk by thousands, name each._

### `compositor-bench` / `family-table` — Compositor's bench
- [Similar String Groups](./compositor-bench/family-table/imp-9-similar-string-groups/prompt.md) — _Two differences still one family_

### `compositor-bench` / `gigabyte` — Compositor's bench
- [Word Ladder](./compositor-bench/gigabyte/imp-10-word-ladder/prompt.md) — _one letter changes per level_
- [Remove Invalid Parentheses](./compositor-bench/gigabyte/imp-3-remove-invalid-parentheses/prompt.md) — _First valid level ends everything_

### `compositor-bench` / `greedy-grab` — Compositor's bench
- [Longest Happy String](./compositor-bench/greedy-grab/prep-strings-longest-happy-string/prompt.md) — _Best unless it makes three_
- [Minimum Time to Make Rope Colorful](./compositor-bench/greedy-grab/prep-strings-minimum-time-to-make-rope-colorful/prompt.md) — _in each colour run keep biggest_
- [Text Justification](./compositor-bench/greedy-grab/prep-strings-text-justification/prompt.md) — _Pack greedily, spread slack leftmost_

### `compositor-bench` / `rolled-sheet` — Compositor's bench
- [Minimum Deletions to Make String Balanced](./compositor-bench/rolled-sheet/imp-75-minimum-deletions-to-make-string-balanced/prompt.md) — _One a versus all b's._
- [Decode Ways](./compositor-bench/rolled-sheet/imp-78-decode-ways/prompt.md) — _One digit, or two together._

### `compositor-bench` / `sad-return` — Compositor's bench
- [Restore IP Addresses](./compositor-bench/sad-return/imp-40-restore-ip-addresses/prompt.md) — _three dots, four legal octets_

### `compositor-bench` / `sliding-window` — Compositor's bench
- [Sentence Screen Fitting](./compositor-bench/sliding-window/imp-83-sentence-screen-fitting/prompt.md) — _Advance one endless looping sentence_
- [Longest substring w/o repeat](./compositor-bench/sliding-window/longest-substring/prompt.md) — _left jumps past the repeat_
- [Minimum window substring](./compositor-bench/sliding-window/minimum-window-substring-core/prompt.md) — _Shrink left while still valid._
- [Find anagram substring indices](./compositor-bench/sliding-window/prep-strings-find-anagram-substring-indices/prompt.md) — _All counts zero means anagram_
- [Find repeated substrings size K](./compositor-bench/sliding-window/prep-strings-find-repeated-substrings-size-k/prompt.md) — _Second sighting means a repeat_
- [Longest substring with unique characters](./compositor-bench/sliding-window/prep-strings-longest-substring-with-unique/prompt.md) — _left edge jumps past duplicate_
- [Min window substring](./compositor-bench/sliding-window/prep-strings-min-window-substring/prompt.md) — _grow until covered, then shrink_

### `compositor-bench` / `too-hot-too-cold` — Compositor's bench
- [Find Smallest Letter Greater Than Target](./compositor-bench/too-hot-too-cold/imp-48-find-smallest-letter-greater-than-target/prompt.md) — _Record the candidate, keep left._

### `conveyor-slot` / `magnifying-glass` — Conveyor — the parcel slot
- [File line iterator](./conveyor-slot/magnifying-glass/file-line-iterator-core/prompt.md) — _Each Next serves one line._
- [Find moving average in sliding window](./conveyor-slot/magnifying-glass/prep-stacks-queues-find-moving-average-in-sliding/prompt.md) — _what falls off leaves sum_

### `detective-corkboard` / `family-table` — Detective case room
- [The Earliest Moment When Everyone Become Friends](./detective-corkboard/family-table/imp-14-the-earliest-moment-when-everyone-become-friends/prompt.md) — _One family left — that timestamp._
- [Number of Good Paths](./detective-corkboard/family-table/imp-18-number-of-good-paths/prompt.md) — _Join upward; count equal endpoints._
- [Merging Communities](./detective-corkboard/family-table/imp-8-merging-communities/prompt.md) — _Only the root knows size_

### `detective-corkboard` / `magnifying-glass` — Detective case room
- [Maximal Network Rank](./detective-corkboard/magnifying-glass/imp-17-maximal-network-rank/prompt.md) — _Their shared road counts once._
- [Find Degree of Vertex](./detective-corkboard/magnifying-glass/imp-22-find-degree-of-vertex/prompt.md) — _Degree is arrowheads both ways._

### `detective-corkboard` / `shortest-rope` — Detective case room
- [Union-Find · Kruskal MST](./detective-corkboard/shortest-rope/union-find/prompt.md) — _Cheapest rope unless it loops_

### `gear-machine` / `badger` — Gears inside a real functioning machine
- [Generate Binary Strings](./gear-machine/badger/imp-32-generate-binary-strings/prompt.md) — _two branches, zero or one_

### `gear-machine` / `big-head` — Gears inside a real functioning machine
- [Sort Integers by The Power Value](./gear-machine/big-head/prep-sorting-sort-integers-by-the-power-value/prompt.md) — _Remembered chains never walk twice._

### `gear-machine` / `gear-nest` — Gears inside a real functioning machine
- [Binary search (recursive)](./gear-machine/gear-nest/binary-search-recursive/prompt.md) — _Each call halves, then returns._
- [Pow(x, n)](./gear-machine/gear-nest/powx-n-core/prompt.md) — _square the half, halve exponent_

### `hotel-booking-board` / `big-head` — Hotel booking board
- [Weighted job scheduler](./hotel-booking-board/big-head/prep-intervals-weighted-job-scheduler/prompt.md) — _Take it, or skip it._

### `hotel-booking-board` / `booking-board` — Hotel booking board
- [Merge intervals](./hotel-booking-board/booking-board/merge-intervals-core/prompt.md) — _Overlapping bookings fuse into one._
- [Find year with most population](./hotel-booking-board/booking-board/prep-hash-maps-find-year-with-most-population/prompt.md) — _Births add, deaths subtract, peak_
- [Count intervals range](./hotel-booking-board/booking-board/prep-intervals-count-intervals-range/prompt.md) — _A one-groove gap still touches._
- [Draw skyline](./hotel-booking-board/booking-board/prep-intervals-draw-skyline/prompt.md) — _Emit when the maximum changes._
- [Insert interval](./hotel-booking-board/booking-board/prep-intervals-insert-interval/prompt.md) — _One slat swallows every overlap._
- [Meeting Rooms II](./hotel-booking-board/booking-board/prep-intervals-meeting-rooms-ii/prompt.md) — _Count what the sweep crosses._
- [Schedule meetings](./hotel-booking-board/booking-board/prep-intervals-schedule-meetings/prompt.md) — _One overlap and everything fails._

### `hotel-booking-board` / `chalk-pair` — Hotel booking board
- [Is overlapped](./hotel-booking-board/chalk-pair/prep-intervals-is-overlapped/prompt.md) — _Both axes must overlap positively._

### `hotel-booking-board` / `greedy-grab` — Hotel booking board
- [Interval scheduling (activity selection)](./hotel-booking-board/greedy-grab/interval-scheduling/prompt.md) — _Earliest finish leaves most room._

### `hotel-booking-board` / `too-hot-too-cold` — Hotel booking board
- [Find Right Interval](./hotel-booking-board/too-hot-too-cold/imp-50-find-right-interval/prompt.md) — _Record it, then search right._

### `key-cabinet` / `badger` — Entry-hall key cabinet
- [Decode Numbers](./key-cabinet/badger/imp-30-decode-numbers/prompt.md) — _match a key, jump ahead_
- [Cartesian Product of Multiple Arrays](./key-cabinet/badger/imp-42-cartesian-product-of-multiple-arrays/prompt.md) — _each finished path hangs once_

### `key-cabinet` / `big-head` — Entry-hall key cabinet
- [Longest String Chain](./key-cabinet/big-head/imp-68-longest-string-chain/prompt.md) — _Drop one letter, find predecessor._
- [Deep copy random pointers](./key-cabinet/big-head/prep-linked-lists-deep-copy-random-pointers/prompt.md) — _Seen before? Reuse its copy_

### `key-cabinet` / `buffer` — Entry-hall key cabinet
- [Find top K tweet words in a recent window](./key-cabinet/buffer/prep-hash-maps-find-top-k-tweet-words-in-last/prompt.md) — _Recent words only, tallest piles first_
- [Number of Matching Subsequences](./key-cabinet/buffer/prep-strings-number-of-matching-subsequences/prompt.md) — _words wait at next letter_
- [Ransom note](./key-cabinet/buffer/prep-strings-ransom-note/prompt.md) — _every note letter spends one_

### `key-cabinet` / `byte-switches` — Entry-hall key cabinet
- [Cinema Seat Allocation](./key-cabinet/byte-switches/prep-math-cinema-seat-allocation/prompt.md) — _left and right free: two_
- [Count Words Obtained After Adding a Letter](./key-cabinet/byte-switches/prep-strings-count-words-obtained-after-adding-a-letter/prompt.md) — _Drop one letter, then lookup_

### `key-cabinet` / `chalk-pair` — Entry-hall key cabinet
- [Task scheduler](./key-cabinet/chalk-pair/prep-arrays-task-scheduler/prompt.md) — _hottest task lays the grid_
- [Continuous Subarray Sum](./key-cabinet/chalk-pair/prep-prefix-sum-continuous-subarray-sum/prompt.md) — _Equal remainders bracket a multiple._
- [Group Shifted Strings](./key-cabinet/chalk-pair/prep-strings-group-shifted-strings/prompt.md) — _Same letter gaps, wrapped round_

### `key-cabinet` / `family-table` — Entry-hall key cabinet
- [Remove duplicate contacts](./key-cabinet/family-table/prep-hash-maps-remove-duplicate-contacts/prompt.md) — _One shared email, one family_

### `key-cabinet` / `magnifying-glass` — Entry-hall key cabinet
- [Build a frequency table](./key-cabinet/magnifying-glass/frequency-counts-core/prompt.md) — _Same value, same hook, pile_
- [Two sum](./key-cabinet/magnifying-glass/prep-arrays-two-sum/prompt.md) — _complement already on its hook_
- [Find most popular cost books](./key-cabinet/magnifying-glass/prep-hash-maps-find-most-popular-cost-books/prompt.md) — _Tallest pile's hook names answer_
- [Object as key](./key-cabinet/magnifying-glass/prep-hash-maps-object-as-key/prompt.md) — _Whole pair is one key_
- [Sort pairs](./key-cabinet/magnifying-glass/prep-hash-maps-sort-pairs/prompt.md) — _Head is never anyone's value_
- [Is square](./key-cabinet/magnifying-glass/prep-intervals-is-square/prompt.md) — _Four equal sides, two diagonals._
- [Find all subset words](./key-cabinet/magnifying-glass/prep-strings-find-all-subset-words/prompt.md) — _No letter beyond text's count_
- [Find first unique character](./key-cabinet/magnifying-glass/prep-strings-find-first-unique-character/prompt.md) — _Count all, then first singleton_
- [Group anagrams](./key-cabinet/magnifying-glass/prep-strings-group-anagrams/prompt.md) — _Same letter counts, same hook_
- [Subarray sum equals k](./key-cabinet/magnifying-glass/subarray-sum-k-core/prompt.md) — _The complement prefix already hangs._

### `key-cabinet` / `shuffled-deck` — Entry-hall key cabinet
- [Random number not in array](./key-cabinet/shuffled-deck/prep-math-random-number-not-in-array/prompt.md) — _count the free hooks first_

### `lantern-corridors` / `lamp-carrier` — Lantern corridor junction
- [Find Shortest Path with Dijkstra's](./lantern-corridors/lamp-carrier/dijkstra/prompt.md) — _Nearest unsettled corridor settles next_

### `nesting-drawers` / `badger` — Wall of tiny nesting drawers
- [Clean directories recursively](./nesting-drawers/badger/prep-streams-io-clean-directories-recursively/prompt.md) — _Children first, then the parent._
- [Find Distinct Palindromic Substrings](./nesting-drawers/badger/prep-tries-find-distinct-palindromic-sub/prompt.md) — _Paths that read both ways._

### `nesting-drawers` / `buffer` — Wall of tiny nesting drawers
- [Sum of Prefix Scores of Strings](./nesting-drawers/buffer/prep-strings-sum-of-prefix-scores-of-strings/prompt.md) — _Each drawer counts passing words_
- [Trie (prefix tree)](./nesting-drawers/buffer/trie/prompt.md) — _The box, not the drawer._

### `nesting-drawers` / `magnifying-glass` — Wall of tiny nesting drawers
- [Implement trie methods](./nesting-drawers/magnifying-glass/trie-methods-core/prompt.md) — _Shared prefix means shared drawers._

### `pantry-run` / `badger` — Pantry / locker wall / shoe-cubby wall
- [Subset Component](./pantry-run/badger/imp-1-subset-component/prompt.md) — _include or exclude, then union_
- [Combinations](./pantry-run/badger/imp-27-combinations/prompt.md) — _increasing picks, collect at k_
- [Combination Sum II](./pantry-run/badger/imp-29-combination-sum-ii/prompt.md) — _sorted, skip twins, stop early_
- [Letter Combinations of a Phone Number](./pantry-run/badger/imp-36-letter-combinations-of-a-phone-number/prompt.md) — _one letter per digit, branch_
- [Maximum Length of a Concatenated String with Unique Characters](./pantry-run/badger/imp-37-maximum-length-of-a-concatenated-string-with-uni/prompt.md) — _overlapping letters close that branch_
- [Permutations](./pantry-run/badger/imp-41-permutations/prompt.md) — _swap in, recurse, swap back_
- [Maximum AND Sum of Array](./pantry-run/badger/imp-72-maximum-and-sum-of-array/prompt.md) — _Different paths, identical packed state._
- [Subsets](./pantry-run/badger/subsets/prompt.md) — _take it or skip it_

### `pantry-run` / `big-head` — Pantry / locker wall / shoe-cubby wall
- [Climbing Stairs](./pantry-run/big-head/climbing-stairs/prompt.md) — _Each stair sums two below_
- [Coin Change](./pantry-run/big-head/imp-59-coin-change/prompt.md) — _Fewest coins reach back one._
- [Coin Change II](./pantry-run/big-head/imp-60-coin-change-ii/prompt.md) — _One empty way seeds everything._
- [Filling Bookcase Shelves](./pantry-run/big-head/imp-62-filling-bookcase-shelves/prompt.md) — _A shelf costs its tallest._
- [0/1 Knapsack](./pantry-run/big-head/imp-63-0-1-knapsack/prompt.md) — _Go backwards; use each once._
- [Perfect Squares](./pantry-run/big-head/imp-64-perfect-squares/prompt.md) — _Peel one square, ask again._
- [Maximal Rectangle](./pantry-run/big-head/imp-70-maximal-rectangle/prompt.md) — _Ones grow; shorter arrivals pop._
- [Unique Paths](./pantry-run/big-head/imp-77-unique-paths/prompt.md) — _The slot already holds above._
- [Word wrap](./pantry-run/big-head/prep-strings-word-wrap/prompt.md) — _Slack costs squared, last free_

### `pantry-run` / `buffer` — Pantry / locker wall / shoe-cubby wall
- [Minimum Time Difference](./pantry-run/buffer/prep-strings-minimum-time-difference/prompt.md) — _the clock wraps past midnight_

### `pantry-run` / `byte-switches` — Pantry / locker wall / shoe-cubby wall
- [Find duplicate and missing](./pantry-run/byte-switches/prep-arrays-find-duplicate-and-missing/prompt.md) — _one set bit splits pairs_
- [Count set bits in number](./pantry-run/byte-switches/prep-math-count-set-bits-in-number/prompt.md) — _n and n-1 drops lowest_
- [Find missing number](./pantry-run/byte-switches/prep-math-find-missing-number/prompt.md) — _pairs cancel, the gap remains_
- [Find single number](./pantry-run/byte-switches/prep-math-find-single-number/prompt.md) — _Pairs cancel; the loner survives._
- [Hamming distance](./pantry-run/byte-switches/prep-math-hamming-distance/prompt.md) — _Differing bits are the distance._
- [Is power of two](./pantry-run/byte-switches/prep-math-is-binary/prompt.md) — _One bit set, nothing else._
- [Is odd number](./pantry-run/byte-switches/prep-math-is-odd-number/prompt.md) — _Only the last bit matters._
- [Log two](./pantry-run/byte-switches/prep-math-log-two/prompt.md) — _Count the halvings until one._
- [Power of two](./pantry-run/byte-switches/prep-math-power-two/prompt.md) — _one switch alone means power_
- [Power X of Y](./pantry-run/byte-switches/prep-math-power-x-of-y/prompt.md) — _bits pick which squares multiply_

### `pantry-run` / `chalk-pair` — Pantry / locker wall / shoe-cubby wall
- [Missing Number](./pantry-run/chalk-pair/imp-52-missing-number/prompt.md) — _Whole total minus the parts._
- [Factorial number](./pantry-run/chalk-pair/prep-math-factorial-number/prompt.md) — _multiply everything into one accumulator_
- [Minimum Cost to Set Cooking Time](./pantry-run/chalk-pair/prep-math-minimum-cost-to-set-cooking-time/prompt.md) — _one target, two digit spellings_
- [Minimum Moves to Equal Array Elements](./pantry-run/chalk-pair/prep-math-minimum-moves-to-equal-array-elements/prompt.md) — _everyone drops to the shortest_
- [Prime number](./pantry-run/chalk-pair/prep-math-prime-number/prompt.md) — _divisors pair across the root_
- [Reverse number](./pantry-run/chalk-pair/prep-math-reverse-number/prompt.md) — _last digit becomes first digit_
- [Sum of digits](./pantry-run/chalk-pair/prep-math-sum-of-digits/prompt.md) — _each digit drops, sum rises_

### `pantry-run` / `gear-nest` — Pantry / locker wall / shoe-cubby wall
- [Kth Largest Element in an Array](./pantry-run/gear-nest/imp-49-kth-largest-element-in-an-array/prompt.md) — _Recurse only into one side._

### `pantry-run` / `greedy-grab` — Pantry / locker wall / shoe-cubby wall
- [Jump game](./pantry-run/greedy-grab/prep-arrays-jump-game/prompt.md) — _reach only ever stretches forward_
- [Convert Integer to Roman Numeral](./pantry-run/greedy-grab/prep-math-convert-integer-to-roman-numeral/prompt.md) — _take the largest that fits_
- [Maximum Split of Positive Even Integers](./pantry-run/greedy-grab/prep-math-maximum-split-of-positive-even-integers/prompt.md) — _Take smallest evens, absorb leftover._
- [Maximum Swap](./pantry-run/greedy-grab/prep-math-maximum-swap/prompt.md) — _Swap the last-largest digit forward._
- [Equal Sum Arrays with Minimum Number of Operations](./pantry-run/greedy-grab/prep-sorting-equal-sum-arrays-with-minimum-number-of-operations/prompt.md) — _Spend the biggest gains first._
- [Top K Frequent Elements](./pantry-run/greedy-grab/prep-sorting-top-k-frequent-elements/prompt.md) — _Counts become the shelf index._

### `pantry-run` / `height-lineup` — Pantry / locker wall / shoe-cubby wall
- [Bubble sort](./pantry-run/height-lineup/bubble-sort/prompt.md) — _largest floats to the end_
- [Insertion sort](./pantry-run/height-lineup/insertion-sort/prompt.md) — _shift larger right, drop key in_
- [Selection sort](./pantry-run/height-lineup/selection-sort/prompt.md) — _find the minimum, swap it in_

### `pantry-run` / `long-arms` — Pantry / locker wall / shoe-cubby wall
- [Squares of a Sorted Array](./pantry-run/long-arms/imp-56-squares-of-a-sorted-array/prompt.md) — _Bigger absolute value goes last._
- [Move all zeros to end](./pantry-run/long-arms/prep-arrays-move-all-zeros-to-end/prompt.md) — _non-zeros rake forward, zeros trail_
- [Next permutation](./pantry-run/long-arms/prep-arrays-next-permutation/prompt.md) — _swap the dip, flip tail_
- [Remove duplicates in place](./pantry-run/long-arms/prep-arrays-remove-duplicates-in-place/prompt.md) — _write only when value changes_
- [Reverse array](./pantry-run/long-arms/prep-arrays-reverse-array/prompt.md) — _swap the ends, step inward_
- [Rotate array](./pantry-run/long-arms/prep-arrays-rotate-array/prompt.md) — _reverse whole, then each piece_
- [Trap most water](./pantry-run/long-arms/prep-arrays-trap-most-water/prompt.md) — _width times shorter; move shorter_
- [Trap rain water](./pantry-run/long-arms/prep-arrays-trap-rain-water/prompt.md) — _lower side-max decides the water_
- [Is palindromic number](./pantry-run/long-arms/prep-math-is-palindromic-number/prompt.md) — _Reversed half meets remaining front._
- [Next Greater Element III](./pantry-run/long-arms/prep-math-next-greater-element-iii/prompt.md) — _swap the pivot, reverse tail_
- [Min distance of meeting point](./pantry-run/long-arms/prep-matrices-min-distance-of-meeting-point/prompt.md) — _Outer pairs sum the distance._
- [Trapping Rain Water](./pantry-run/long-arms/prep-stacks-queues-trapping-rain-water/prompt.md) — _The shorter side's max decides_
- [Reverse content of file in place](./pantry-run/long-arms/prep-streams-io-reverse-content-of-file-in-place/prompt.md) — _Swap the ends, step inward._
- [3Sum](./pantry-run/long-arms/three-sum-core/prompt.md) — _Sorted, two hands converge inward._
- [Two sum II (sorted)](./pantry-run/long-arms/two-sum-sorted/prompt.md) — _sum too big, right steps in_

### `pantry-run` / `magnifying-glass` — Pantry / locker wall / shoe-cubby wall
- [Department top three salaries](./pantry-run/magnifying-glass/department-salaries-core/prompt.md) — _Rank inside each department separately._
- [Find majority element](./pantry-run/magnifying-glass/prep-arrays-find-majority-element/prompt.md) — _rivals cancel, survivor is majority_
- [Find K closest to center](./pantry-run/magnifying-glass/prep-hash-maps-find-k-closest-to-center/prompt.md) — _Sort by distance, keep first k_
- [Find top K frequent elements](./pantry-run/magnifying-glass/prep-hash-maps-find-top-k-frequent-elements/prompt.md) — _Count becomes the bin's address_
- [Distance of nearest stores](./pantry-run/magnifying-glass/prep-intervals-distance-of-nearest-stores/prompt.md) — _Measure all; keep the smallest._
- [Convert decimal to base N](./pantry-run/magnifying-glass/prep-math-convert-decimal-to-base-n/prompt.md) — _each remainder is one digit_
- [K Closest Points to Origin](./pantry-run/magnifying-glass/prep-math-k-closest-points-to-origin/prompt.md) — _Order by distance, keep k._
- [The Number of Weak Characters in the Game](./pantry-run/magnifying-glass/prep-sorting-the-number-of-weak-characters-in-the-game/prompt.md) — _Weak means below the best._
- [Buildings With an Ocean View](./pantry-run/magnifying-glass/prep-stacks-queues-buildings-with-an-ocean-view/prompt.md) — _taller than all seaward sees_

### `pantry-run` / `minions` — Pantry / locker wall / shoe-cubby wall
- [Different Ways to Add Parentheses](./pantry-run/minions/imp-39-different-ways-to-add-parentheses/prompt.md) — _split anywhere, combine both sides_
- [Merge sort](./pantry-run/minions/merge-sort/prompt.md) — _merge neighbours, widths double each pass_
- [Quick sort](./pantry-run/minions/quick-sort/prompt.md) — _pivot seated, sides sorted apart_

### `pantry-run` / `rolled-sheet` — Pantry / locker wall / shoe-cubby wall
- [Student Attendance Record II](./pantry-run/rolled-sheet/imp-84-student-attendance-record-ii/prompt.md) — _Six running counts remember everything_
- [Max product of subarray](./pantry-run/rolled-sheet/prep-arrays-max-product-of-subarray/prompt.md) — _a negative swaps high, low_
- [Max profit selling stocks](./pantry-run/rolled-sheet/prep-arrays-max-profit-selling-stocks/prompt.md) — _cheapest buy follows behind you_
- [Fibonacci number](./pantry-run/rolled-sheet/prep-math-fibonacci-number/prompt.md) — _keep only the last two_
- [Array Manipulation](./pantry-run/rolled-sheet/prep-prefix-sum-array-manipulation/prompt.md) — _Mark the ends, sweep once._

### `pantry-run` / `shuffled-deck` — Pantry / locker wall / shoe-cubby wall
- [Random number](./pantry-run/shuffled-deck/prep-math-random-number/prompt.md) — _every slot equally within reach_

### `pantry-run` / `sliding-window` — Pantry / locker wall / shoe-cubby wall
- [Max subarray sum (size k)](./pantry-run/sliding-window/max-subarray-sum-k/prompt.md) — _add entering, subtract leaving, keep max_
- [Max sum of subarray size K](./pantry-run/sliding-window/prep-arrays-max-sum-of-subarray-size-k/prompt.md) — _add entering, drop the leaving_
- [Maximum Number of Visible Points](./pantry-run/sliding-window/prep-math-maximum-number-of-visible-points/prompt.md) — _Duplicate the circle, slide once._
- [Shortest subarray with sum at least target](./pantry-run/sliding-window/prep-strings-shortest-subarray-contains-all/prompt.md) — _Shrink while the sum holds_

### `pantry-run` / `taller-arrival` — Pantry / locker wall / shoe-cubby wall
- [Max rectangle in histogram](./pantry-run/taller-arrival/prep-arrays-max-rectangle-in-histogram/prompt.md) — _each pop settles its rectangle_
- [Max Chunks To Make Sorted II](./pantry-run/taller-arrival/prep-sorting-max-chunks-to-make-sorted-ii/prompt.md) — _Each chunk keeps its maximum._
- [Find max in sliding window](./pantry-run/taller-arrival/prep-stacks-queues-find-max-in-sliding-window/prompt.md) — _shorter before taller never wins_

### `pantry-run` / `too-hot-too-cold` — Pantry / locker wall / shoe-cubby wall
- [Binary search](./pantry-run/too-hot-too-cold/binary-search/prompt.md) — _Test middle; discard impossible half._
- [Search in Rotated Sorted Array](./pantry-run/too-hot-too-cold/imp-46-search-in-rotated-sorted-array/prompt.md) — _One half is always sorted._
- [Maximum Length of Ribbon Cut](./pantry-run/too-hot-too-cold/imp-47-maximum-length-of-ribbon-cut/prompt.md) — _Binary search the answer itself._
- [Missing Number in Arithmetic Progression](./pantry-run/too-hot-too-cold/imp-51-missing-number-in-arithmetic-progression/prompt.md) — _Where the pattern first breaks._
- [Find First and Last Position of Element in Sorted Array](./pantry-run/too-hot-too-cold/imp-53-find-first-and-last-position-of-element-in-sorte/prompt.md) — _Two bounds; the gap counts._
- [Find Peak Element](./pantry-run/too-hot-too-cold/imp-54-find-peak-element/prompt.md) — _Always climb toward the higher._
- [Longest Increasing Subsequence](./pantry-run/too-hot-too-cold/imp-66-longest-increasing-subsequence/prompt.md) — _Replace, don't append; length holds._
- [Partition Array Into Two Arrays to Minimize Sum Difference](./pantry-run/too-hot-too-cold/imp-79-partition-array-into-two-arrays-to-minimize-sum-/prompt.md) — _Halve it, binary-search the complement_
- [Find Kth largest](./pantry-run/too-hot-too-cold/prep-hash-maps-find-kth-largest/prompt.md) — _Discard a side, never revisit_
- [Find X to make array sum to K](./pantry-run/too-hot-too-cold/prep-hash-maps-find-x-to-make-array-sum-to-k/prompt.md) — _Raise the cap, sum only rises_
- [Square root](./pantry-run/too-hot-too-cold/prep-math-square-root/prompt.md) — _keep the last passing midpoint_

### `pantry-run` / `two-end-vessels` — Pantry / locker wall / shoe-cubby wall
- [Self exclude product](./pantry-run/two-end-vessels/prep-arrays-self-exclude-product/prompt.md) — _everything except me, two passes_

### `pantry-run` / `two-walkers` — Pantry / locker wall / shoe-cubby wall
- [Find duplicate number](./pantry-run/two-walkers/prep-arrays-find-duplicate-number/prompt.md) — _ring entrance is the duplicate_

### `pantry-run` / `two-windows` — Pantry / locker wall / shoe-cubby wall
- [Find intersection of two sorted arrays](./pantry-run/two-windows/prep-arrays-find-intersection-of-two-sorted/prompt.md) — _tie takes, else advance smaller_
- [Merge two sorted arrays](./pantry-run/two-windows/prep-arrays-merge-two-sorted-arrays/prompt.md) — _fill from back, larger first_

### `partition-maze` / `badger` — Partition maze
- [Clone Graph](./partition-maze/badger/imp-0-02-clone-graph/prompt.md) — _copy first, then recurse in_
- [Graph Traversal](./partition-maze/badger/imp-0-04-graph-traversal/prompt.md) — _each run marks nodes once_
- [Print All Paths from Source to Destination](./partition-maze/badger/imp-0-06-print-all-paths-from-source-to-destination/prompt.md) — _snapshot at the end, backtrack_
- [Robot Room Cleaner](./partition-maze/badger/imp-13-robot-room-cleaner/prompt.md) — _Walk relative; always walk back._
- [Detonate the Maximum Bombs](./partition-maze/badger/imp-16-detonate-the-maximum-bombs/prompt.md) — _Start over from every bomb._
- [Detect Cycle](./partition-maze/badger/imp-23-detect-cycle/prompt.md) — _A gray node closes the loop._
- [Word Search](./partition-maze/badger/imp-44-word-search/prompt.md) — _mark, recurse, unmark on return_
- [Word Search II](./partition-maze/badger/imp-45-word-search-ii/prompt.md) — _no child drawer, no corridor_
- [Number of Islands](./partition-maze/badger/number-of-islands/prompt.md) — _Each new start counts one_
- [Find path between cells](./partition-maze/badger/prep-matrices-find-path-between-cells/prompt.md) — _The path pops on failure._
- [Max region](./partition-maze/badger/prep-matrices-max-region/prompt.md) — _Diagonal corners join one region._
- [Word search on board](./partition-maze/badger/prep-matrices-word-search-on-board/prompt.md) — _Mark, descend, unmark on failure._

### `partition-maze` / `big-head` — Partition maze
- [Longest increasing path](./partition-maze/big-head/prep-matrices-longest-increasing-path/prompt.md) — _Each cell remembers its best._
- [Longest Increasing Path in a Matrix](./partition-maze/big-head/prep-matrices-longest-increasing-path-in-a-matrix/prompt.md) — _Known answers stop the walk._

### `partition-maze` / `gigabyte` — Partition maze
- [BFS Shortest Reach](./partition-maze/gigabyte/imp-0-01-bfs-shortest-reach/prompt.md) — _each ring costs exactly six_
- [Find Shortest Path with BFS](./partition-maze/gigabyte/imp-0-03-find-shortest-path-with-bfs/prompt.md) — _walk back the parent trail_
- [Has Path from Source to Destination](./partition-maze/gigabyte/imp-0-05-has-path-from-source-to-destination/prompt.md) — _true the moment it's reached_
- [Shortest Path in a Grid with Obstacles Elimination](./partition-maze/gigabyte/imp-11-shortest-path-in-a-grid-with-obstacles-eliminati/prompt.md) — _the state carries remaining eliminations_
- [Shortest Path in Binary Matrix](./partition-maze/gigabyte/imp-12-shortest-path-in-binary-matrix/prompt.md) — _corners count as one step_
- [Race Car](./partition-maze/gigabyte/imp-80-race-car/prompt.md) — _Overshoot, reverse, arrive in fewest_
- [Is Graph Bipartite?](./partition-maze/gigabyte/is-bipartite/prompt.md) — _Same-ring neighbours break it_

### `plate-tower` / `buffer` — A plain tower of stacked plates or trays
- [Longest Valid Parentheses](./plate-tower/buffer/imp-69-longest-valid-parentheses/prompt.md) — _Span measured from surviving base._
- [Basic Calculator II](./plate-tower/buffer/prep-math-basic-calculator-ii/prompt.md) — _resolve times into the top_
- [Basic Calculator](./plate-tower/buffer/prep-stacks-queues-basic-calculator/prompt.md) — _outer sign flips whole inner sum_
- [Calculate infix](./plate-tower/buffer/prep-stacks-queues-calculate-infix/prompt.md) — _pending times beats arriving plus_
- [Infix to postfix](./plate-tower/buffer/prep-stacks-queues-infix-to-postfix/prompt.md) — _Stronger-or-equal waiters leave first_
- [Prefix to postfix](./plate-tower/buffer/prep-stacks-queues-prefix-to-postfix/prompt.md) — _Operator fuses the top two_
- [Simplify Path](./plate-tower/buffer/prep-stacks-queues-simplify-path/prompt.md) — _Dot-dot drops the latest folder_
- [Validate parentheses](./plate-tower/buffer/validate-parentheses-core/prompt.md) — _Closer must match the top_

### `plate-tower` / `magnifying-glass` — A plain tower of stacked plates or trays
- [Calculate postfix](./plate-tower/magnifying-glass/prep-stacks-queues-calculate-postfix/prompt.md) — _operator folds top two into one_
- [Implement stack with min](./plate-tower/magnifying-glass/prep-stacks-queues-implement-stack-with-min/prompt.md) — _Every plate remembers its min_

### `stairwell-landing` / `badger` — Stairwell landing
- [Critical Connections in a Network](./stairwell-landing/badger/imp-25-critical-connections-in-a-network/prompt.md) — _No back-rope means a bridge._
- [Nested List Weight Sum](./stairwell-landing/badger/imp-38-nested-list-weight-sum/prompt.md) — _depth multiplies each integer's weight_
- [Binary tree in-order iterator](./stairwell-landing/badger/prep-streams-io-binary-tree-in-order-iterator/prompt.md) — _Stack lefts; pop, then right._
- [Find files size larger than 5M](./stairwell-landing/badger/prep-streams-io-find-files-size-larger-than-5m/prompt.md) — _Walk all; keep only heavy._
- [Binary Search Tree Iterator](./stairwell-landing/badger/prep-trees-binary-search-tree-iterator/prompt.md) — _The stack holds paused landings._
- [Binary Tree Maximum Path Sum](./stairwell-landing/badger/prep-trees-binary-tree-maximum-path-sum/prompt.md) — _Return one side, count both._
- [Binary Tree Right Side View](./stairwell-landing/badger/prep-trees-binary-tree-right-side-view/prompt.md) — _First seen at each depth._
- [Binary tree traversal iteratively](./stairwell-landing/badger/prep-trees-binary-tree-traversal-iteratively/prompt.md) — _Popping is when you visit._
- [Convert Binary Search Tree to Sorted Doubly Linked List](./stairwell-landing/badger/prep-trees-convert-binary-search-tree-to-sorted-doubly-linked-list/prompt.md) — _Last clips back to first._
- [Count Good Nodes in Binary Tree](./stairwell-landing/badger/prep-trees-count-good-nodes-in-binary-tree/prompt.md) — _The maximum resets going back._
- [Find distance of two nodes](./stairwell-landing/badger/prep-trees-find-distance-of-two-nodes/prompt.md) — _Both depths counted from LCA_
- [Find Kth largest in BST](./stairwell-landing/badger/prep-trees-find-kth-largest-in-bst/prompt.md) — _Right first, count down k_
- [Find Leaves of Binary Tree](./stairwell-landing/badger/prep-trees-find-leaves-of-binary-tree/prompt.md) — _Height names the leaf layer_
- [Flip tree](./stairwell-landing/badger/prep-trees-flip-tree/prompt.md) — _Swap the two children everywhere_
- [Get diameter](./stairwell-landing/badger/prep-trees-get-diameter/prompt.md) — _Left height plus right height_
- [Get height](./stairwell-landing/badger/prep-trees-get-height/prompt.md) — _One more than the taller_
- [Is balanced](./stairwell-landing/badger/prep-trees-is-balanced/prompt.md) — _Minus one means give up_
- [Is BST](./stairwell-landing/badger/prep-trees-is-bst/prompt.md) — _Every node inside its window_
- [Is subtree](./stairwell-landing/badger/prep-trees-is-subtree/prompt.md) — _Try a full match everywhere_
- [Is symmetric](./stairwell-landing/badger/prep-trees-is-symmetric/prompt.md) — _Left must mirror the right_
- [Longest Path With Different Adjacent Characters](./stairwell-landing/badger/prep-trees-longest-path-with-different-adjacent-characters/prompt.md) — _same letter breaks the chain_
- [Lowest Common Ancestor of a Binary Tree](./stairwell-landing/badger/prep-trees-lowest-common-ancestor-of-a-binary-tree/prompt.md) — _both sides return — you're it_
- [N-ary tree diameter](./stairwell-landing/badger/prep-trees-nary-tree-diameter/prompt.md) — _two tallest children, joined through_
- [N-ary tree height](./stairwell-landing/badger/prep-trees-nary-tree-height/prompt.md) — _one plus the tallest child_
- [Find lowest common ancestor](./stairwell-landing/badger/prep-trees-nary-tree-lowest-common-ancestor/prompt.md) — _two children report; stop here_
- [Monarchy succession order](./stairwell-landing/badger/prep-trees-nary-tree-monarchy-succession/prompt.md) — _heir first, then their descendants_
- [N-ary tree traversal iteratively](./stairwell-landing/badger/prep-trees-nary-tree-traversal-iteratively/prompt.md) — _pop, emit, push children reversed_
- [Path sum to K](./stairwell-landing/badger/prep-trees-path-sum-to-k/prompt.md) — _subtract an earlier prefix, count_
- [Print all root to leaf paths](./stairwell-landing/badger/prep-trees-print-all-root-to-leaf-paths/prompt.md) — _Snapshot at the leaf, pop._
- [Print leaves](./stairwell-landing/badger/prep-trees-print-leaves/prompt.md) — _Capped both sides means leaf._
- [Recover Binary Search Tree](./stairwell-landing/badger/prep-trees-recover-binary-search-tree/prompt.md) — _In-order must climb; two don't._
- [Serialize and Deserialize Binary Tree](./stairwell-landing/badger/prep-trees-serialize-and-deserialize-binary-tree/prompt.md) — _Preorder with nulls rebuilds exactly._
- [Step-By-Step Directions From a Binary Tree Node to Another](./stairwell-landing/badger/prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another/prompt.md) — _Cancel the shared head tiles._
- [Sum of nodes](./stairwell-landing/badger/prep-trees-sum-of-nodes/prompt.md) — _Value plus both children's totals._
- [Tree traversals](./stairwell-landing/badger/tree-traversals/prompt.md) — _Deep first, or level first._

### `stairwell-landing` / `gigabyte` — Stairwell landing
- [Binary Tree Vertical Order Traversal](./stairwell-landing/gigabyte/prep-trees-binary-tree-vertical-order-traversal/prompt.md) — _Columns, not levels, group them._
- [Binary Tree Zigzag Level Order Traversal](./stairwell-landing/gigabyte/prep-trees-binary-tree-zigzag-level-order-traversal/prompt.md) — _Only the writing order flips._
- [Is complete](./stairwell-landing/gigabyte/prep-trees-is-complete/prompt.md) — _After a gap, nothing allowed_
- [Level order](./stairwell-landing/gigabyte/prep-trees-level-order/prompt.md) — _one whole level per snapshot_
- [N-ary tree distance of two nodes](./stairwell-landing/gigabyte/prep-trees-nary-tree-distance-of-two-nodes/prompt.md) — _count rings down from ancestor_
- [N-ary tree level order](./stairwell-landing/gigabyte/prep-trees-nary-tree-level-order/prompt.md) — _the whole frontier at once_
- [Populate next pointers to right](./stairwell-landing/gigabyte/prep-trees-populate-next-pointers-to-right/prompt.md) — _This level wires the next._
- [Print side view](./stairwell-landing/gigabyte/prep-trees-print-side-view/prompt.md) — _Keep each ring's last landing._
- [Print vertical](./stairwell-landing/gigabyte/prep-trees-print-vertical/prompt.md) — _Each node carries its column._
- [Serialize and deserialize](./stairwell-landing/gigabyte/prep-trees-serialize-and-deserialize/prompt.md) — _Record the gaps; shape survives._
- [Vertical Order Traversal of a Binary Tree](./stairwell-landing/gigabyte/prep-trees-vertical-order-traversal-of-a-binary-tree/prompt.md) — _Same column: row, then value._

### `stairwell-landing` / `minions` — Stairwell landing
- [Convert sorted array to BST](./stairwell-landing/minions/prep-trees-convert-sorted-array-to-bst/prompt.md) — _The middle becomes the root._

### `stairwell-landing` / `split-staircase` — Stairwell landing
- [Inorder Successor in BST](./stairwell-landing/split-staircase/prep-trees-inorder-successor-in-bst/prompt.md) — _Keep the last left-turn candidate_

### `stairwell-landing` / `two-windows` — Stairwell landing
- [Lowest Common Ancestor of a Binary Tree III](./stairwell-landing/two-windows/prep-trees-lowest-common-ancestor-of-a-binary-tree-iii/prompt.md) — _swap starts; the depths equalize_

### `ticket-hallway` / `taller-arrival` — Ticket hallway
- [Implement queue with max](./ticket-hallway/taller-arrival/prep-stacks-queues-implement-queue-with-max/prompt.md) — _Taller newcomer erases shorter predecessors_

### `tiled-floor` / `big-head` — Tiled floor room
- [Edit Distance](./tiled-floor/big-head/edit-distance/prompt.md) — _Equal letters take the diagonal_
- [Floyd City of Blinding Lights](./tiled-floor/big-head/imp-4-floyd-city-of-blinding-lights/prompt.md) — _One middleman shortens every pair_
- [Longest Common Subsequence](./tiled-floor/big-head/imp-65-longest-common-subsequence/prompt.md) — _Matched ends extend the diagonal._
- [Maximal Square](./tiled-floor/big-head/imp-71-maximal-square/prompt.md) — _Square side from three neighbours._
- [Maximum Number of Points with Cost](./tiled-floor/big-head/imp-73-maximum-number-of-points-with-cost/prompt.md) — _Best from left, best right._
- [Minimum Path Sum](./tiled-floor/big-head/imp-74-minimum-path-sum/prompt.md) — _Each cell adds cheaper neighbour._
- [Longest Line of Consecutive One in Matrix](./tiled-floor/big-head/prep-matrices-longest-line-of-consecutive-one-in-matrix/prompt.md) — _Four counts, from four neighbours._

### `tiled-floor` / `buffer` — Tiled floor room
- [Check if Word Can Be Placed In Crossword](./tiled-floor/buffer/prep-matrices-check-if-word-can-be-placed-in-crossword/prompt.md) — _Runs between walls, either direction._

### `tiled-floor` / `chalk-pair` — Tiled floor room
- [Rotate matrix by 90 degrees](./tiled-floor/chalk-pair/prep-matrices-rotate-matrix-by-90-degrees/prompt.md) — _Each ring turns one quarter._

### `tiled-floor` / `gigabyte` — Tiled floor room
- [Shortest Distance from All Buildings](./tiled-floor/gigabyte/imp-0-07-shortest-distance-from-all-buildings/prompt.md) — _reached by all, total smallest_

### `tiled-floor` / `long-arms` — Tiled floor room
- [Search a 2D Matrix II](./tiled-floor/long-arms/prep-matrices-search-a-2d-matrix-ii/prompt.md) — _From the corner, eliminate lines._
- [Search a sorted matrix](./tiled-floor/long-arms/sorted-matrix-search-core/prompt.md) — _Each step deletes a line._

### `tiled-floor` / `magnifying-glass` — Tiled floor room
- [Range Sum Query 2D - Immutable](./tiled-floor/magnifying-glass/imp-81-range-sum-query-2d-immutable/prompt.md) — _Four corners answer any rectangle_
- [Nearest bikes](./tiled-floor/magnifying-glass/prep-matrices-nearest-bikes/prompt.md) — _Rows plus columns, no diagonals._

### `tiled-floor` / `sad-return` — Tiled floor room
- [N-Queens](./tiled-floor/sad-return/n-queens/prompt.md) — _one queen per row, undo_

### `tiled-floor` / `tile-march` — Tiled floor room
- [Leftmost Column with at Least a One](./tiled-floor/tile-march/imp-55-leftmost-column-with-at-least-a-one/prompt.md) — _Left on ones, down otherwise._
- [Battleships in a Board](./tiled-floor/tile-march/prep-matrices-battleships-in-a-board/prompt.md) — _Only corners count as ships._
- [Diagonal Traverse](./tiled-floor/tile-march/prep-matrices-diagonal-traverse/prompt.md) — _At the wall, reverse diagonal._
- [Fill rows and columns with 1s](./tiled-floor/tile-march/prep-matrices-fill-rows-and-columns-with-1s/prompt.md) — _The border remembers for you._
- [Print matrix in spiral order](./tiled-floor/tile-march/prep-matrices-print-matrix-in-spiral-order/prompt.md) — _Peel a ring, shrink bounds._
- [Spiral Matrix](./tiled-floor/tile-march/prep-matrices-spiral-matrix/prompt.md) — _Four bounds close each lap._

### `tiled-floor` / `two-windows` — Tiled floor room
- [Remove All Ones With Row and Column Flips](./tiled-floor/two-windows/prep-matrices-remove-all-ones-with-row-and-column-flips/prompt.md) — _Every row mirrors row zero._

### `trophy-shelf` / `shelf-rank` — Trophy shelf
- [Heap operations](./trophy-shelf/shelf-rank/heap-operations/prompt.md) — _Repair one ancestor path only._
- [Heap sort](./trophy-shelf/shelf-rank/heap-sort/prompt.md) — _the heap lives inside the array_
- [Maximum Score of a Node Sequence](./trophy-shelf/shelf-rank/imp-19-maximum-score-of-a-node-sequence/prompt.md) — _Three neighbours are always enough._
- [Swim in Rising Water](./trophy-shelf/shelf-rank/imp-5-swim-in-rising-water/prompt.md) — _Highest step crossed becomes answer_
- [Find Kth largest in stream](./trophy-shelf/shelf-rank/prep-streams-io-find-kth-largest-in-stream/prompt.md) — _Keep k best; smallest answers._
- [Find median in stream](./trophy-shelf/shelf-rank/prep-streams-io-find-median-in-stream/prompt.md) — _Balanced halves; the tops answer._
- [Merge K sorted streams in one](./trophy-shelf/shelf-rank/prep-streams-io-merge-k-sorted-streams-in-one/prompt.md) — _Pop smallest, refill its stream._

### `workshop-bench` / `open-machine` — Workshop bench
- [LRU cache](./workshop-bench/open-machine/lru-cache-core/prompt.md) — _Touched key jumps to front_
- [Amount of New Area Painted Each Day](./workshop-bench/open-machine/prep-design-amount-of-new-area-painted-each-day/prompt.md) — _Painted cells jump you forward_
- [Expression Tree / Design an Expression Tree](./workshop-bench/open-machine/prep-design-design-an-expression-tree-with-evaluate-function/prompt.md) — _Leaves hold numbers, roots combine_
- [Design In-Memory File System](./workshop-bench/open-machine/prep-design-design-in-memory-file-system/prompt.md) — _Every path part is a drawer_
- [Design Parking System](./workshop-bench/open-machine/prep-design-design-parking-system/prompt.md) — _Right row empty means no_
- [Design Tic-Tac-Toe](./workshop-bench/open-machine/prep-design-design-tic-tac-toe/prompt.md) — _Three on one line wins_
- [Detect Squares](./workshop-bench/open-machine/prep-design-detect-squares/prompt.md) — _Diagonal fixes the other corners_
- [Dictionary and spell](./workshop-bench/open-machine/prep-design-dictionary-and-spell/prompt.md) — _One drawer holds every completion_
- [Dot Product of Two Sparse Vectors](./workshop-bench/open-machine/prep-design-dot-product-of-two-sparse-vectors/prompt.md) — _Only shared indices can multiply_
- [Exclusive Time of Functions](./workshop-bench/open-machine/prep-design-exclusive-time-of-functions/prompt.md) — _Child runs, parent's clock pauses_
- [Find Median from Data Stream](./workshop-bench/open-machine/prep-design-find-median-from-data-stream/prompt.md) — _Balanced halves; median sits atop._
- [Find Servers That Handled Most Number of Requests](./workshop-bench/open-machine/prep-design-find-servers-that-handled-most-number-of-requests/prompt.md) — _Next free hook, going round._
- [Guess the Word](./workshop-bench/open-machine/prep-design-guess-the-word/prompt.md) — _Each score deletes disagreeing words._
- [Insert Delete GetRandom O(1)](./workshop-bench/open-machine/prep-design-insert-delete-getrandom-o1/prompt.md) — _Fill the hole with last._
- [Load balancer](./workshop-bench/open-machine/prep-design-load-balancer/prompt.md) — _Index wraps; everyone serves equally._
- [Log analyzer](./workshop-bench/open-machine/prep-design-log-analyzer/prompt.md) — _First field decides the pile._
- [Logger Rate Limiter](./workshop-bench/open-machine/prep-design-logger-rate-limiter/prompt.md) — _Same message waits ten ticks._
- [Meeting Rooms III](./workshop-bench/open-machine/prep-design-meeting-rooms-iii/prompt.md) — _Delayed meeting keeps full duration._
- [My Calendar I](./workshop-bench/open-machine/prep-design-my-calendar-i/prompt.md) — _Overlap anywhere means refuse it._
- [Phone directory](./workshop-bench/open-machine/prep-design-phone-directory/prompt.md) — _Descend digits, return stored names._
- [Random Pick Index](./workshop-bench/open-machine/prep-design-random-pick-index/prompt.md) — _Later matches can steal it_
- [Random Pick with Weight](./workshop-bench/open-machine/prep-design-random-pick-with-weight/prompt.md) — _Random ticket lands by width_
- [Range Module](./workshop-bench/open-machine/prep-design-range-module/prompt.md) — _Touching ranges stitch themselves whole_
- [Read N Characters Given Read4 II - Call Multiple Times](./workshop-bench/open-machine/prep-design-read-n-characters-given-read4-ii-call-multiple-times/prompt.md) — _Leftovers wait for next call_
- [RLE Iterator](./workshop-bench/open-machine/prep-design-rle-iterator/prompt.md) — _Spend the run, then skip_
- [Sequentially Ordinal Rank Tracker](./workshop-bench/open-machine/prep-design-sequentially-ordinal-rank-tracker/prompt.md) — _Rank order frozen, index advances_
- [Snapshot Array](./workshop-bench/open-machine/prep-design-snapshot-array/prompt.md) — _History appends, search finds predecessor_
- [Stock Price Fluctuation](./workshop-bench/open-machine/prep-design-stock-price-fluctuation/prompt.md) — _Correction must un-count the old_
- [Tiny URL](./workshop-bench/open-machine/prep-design-tiny-url/prompt.md) — _Counter becomes code, both ways_
- [Version control snapshot](./workshop-bench/open-machine/prep-design-version-control-snapshot/prompt.md) — _Each write copies the whole_
- [Rate limiter iterator](./workshop-bench/open-machine/prep-streams-io-rate-limiter-iterator/prompt.md) — _Time refills tokens; spend one._
