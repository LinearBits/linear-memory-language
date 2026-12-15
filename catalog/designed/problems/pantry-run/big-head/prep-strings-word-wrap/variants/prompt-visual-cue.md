# Word Wrap — example-aligned visual cue

Grammar v2.2. This variant uses Learn Example 1: `words = ["aaa", "bb", "cc", "ddddd"]`, `maxWidth = 6`, and the minimum-cost lines `["aaa", "bb cc", "ddddd"]`. The parent room retains the trial-tray mnemonic; the selected extended room and this cue show the full accepted layout.

## Semantic contract

- Four input bins read exactly `aaa`, `bb`, `cc`, `ddddd` from left to right, once each. The width marker is `6`.
- The three result shelves read exactly `aaa` plus three blank spaces, `bb cc` plus one blank space, and `ddddd` plus one blank space. Words remain in input order, and words on a line are separated by one space.
- Their cost markers are `9`, `1`, and `0`; the last shelf is labelled `last free`. The total is `10` because `3² + 1² + 0 = 10`. Greedy packing as `aaa bb` / `cc` / `ddddd` would cost `16`, so greed is the trap, not the algorithm.
- Keep Buffer, Tya, H, the white pantry, lamp, boarded door, and red two-border rug. Tya has the bottom-up grammar silhouette: waist-to-shoes legs about three times her crown-to-waist upper body, with feet grounded on the rug.
- The algorithm is dynamic programming over line breaks, O(n²) candidate line checks. A line exceeding width 6 is never a candidate; an overlong word has no layout.

## Regeneration prompt

Edit the prior Word Wrap cue as a wide polished 3D memory-room still. Preserve the white pantry, four rear bins, Buffer, Tya, H, lamp, door, and rug. Place an unobstructed three-shelf result board in the center. Use exactly the four bin labels, three result lines, blank-space counts, cost markers, width marker, and total stated above. Make the labels and the `last free` rule legible at thumbnail size. Keep Tya's lower-to-upper body silhouette near 3:1. Do not introduce extra word strips, letters, lines, costs, or alternate results.

Generated with built-in ImageGen from the previous rejected cue, followed by focused silhouette edits. The cue and selected extended PNG use the same final scene, normalized to 1376 × 768 with Sharp.
