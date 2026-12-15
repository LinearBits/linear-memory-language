# Characters — the cast of Big O City (v2.0)

One folder per character. Each holds the canon spec (generated from the grammar doc) and is
where the art lives: `portrait.png`, `sheet.png`, `pose-*.png`. **Four non-humans own a
technique; nine humans own nothing** and are cast for emotion, body and variety. Destiny
is the fixed trap-door inhabitant, outside those cast slots.

## Owners
- [Badger](./badger/badger.md) — owner · Depth-first search
- [Gigabyte](./gigabyte/gigabyte.md) — owner · Breadth-first search
- [Buffer](./buffer/buffer.md) — owner · Strings
- [Mr. Null](./mr-null/mr-null.md) — owner · Invalidity

## Free cast
- [Prof. Quest](./prof-quest/prof-quest.md) — free cast · scholarly delight (curiosity), fluster; the weary explorer
- [H](./h/h.md) — free cast · appraisal, dry skepticism, patience
- [Ness](./ness/ness.md) — free cast · suspicion, hunting intent, wry skepticism; sadness reads well
- [Tya](./tya/tya.md) — free cast · crisp focus, eagerness, quick shock
- [Leo](./leo/leo.md) — free cast · recognition, pondering, shy wonder, dejection
- [Ben](./ben/ben.md) — free cast · decisive joy, appetite, wide-eyed surprise
- [Link](./link/link.md) — free cast · craft calm, wince, relief
- [Bruno](./bruno/bruno.md) — free cast · warmth, protectiveness, strength, steadiness
- [Dex](./dex/dex.md) — free cast · wonder, mischief, chance, sheepishness

## Trap-door inhabitant
- [Destiny](./destiny/destiny.md) — the small trap devil who peeks from behind every canonical trap door; no technique ownership or free-cast slot

## The state-emotion vocabulary every human can perform (§8a(a))
- **Success / value returned** — A subproblem returns; the target is found; the check passes
  - recipe: Laughing: brows up, eyes crescent, mouth open wide, corners up, chin up, arms up or basket held out in both hands at arm's length, stride long, weight forward on the front foot
  - carried by: `minion-basket`; the finder at the end of any search when the target is in hand
- **Failure / dead end** — A recursive branch fails; undo the latest choice and backtrack
  - recipe: Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, weight back on the heels, walking back over their own out-and-back footprints
  - carried by: `sad-return`; any human backing out of a dead branch (Badger keeps his fixed determination — the dead end reads in the tunnel)
- **Comparison — midpoint** — Test `mid`; too high / too low
  - recipe: "Too hot": head jerked back, brows up, mouth open, shoulders up · "too cold": leaning in, brows knotted, lips pursed, hand cupped toward it; the testing hand stays ON the midpoint; the other hand already pushing the discarded half away, weight shifting off the rejected side
  - carried by: `too-hot-too-cold`
- **Comparison — landing** — Compare at the node; choose a subtree
  - recipe: Squint-and-choose: one eye narrowed to a slit with the cheek pushed up, chin tucked, head tilted from the landing's value to the chosen flight, facing down the well, one boot on the chosen flight, a flat palm toward the discarded flight
  - carried by: `split-staircase`
- **Comparison — appraisal** — Pick the cheaper edge
  - recipe: One knee down, one eye narrowed to a slit, cheek pushed up, head tilted toward the ropes, fingers pinching two lengths, lips pressed
  - carried by: `shortest-rope` only
- **Comparison — two fronts** — Pick the smaller head of two runs
  - recipe: Standing, two held items at chest height, eyes on the smaller of the two, lips pressed, brows level, the chosen hand already lowering
  - carried by: the `minions` combiner at the merge instant; the `re-link` merge (spec notes "appraisal instant")
- **Invalidity** — The validity check fails; skip this choice
  - recipe: Mr. Null's blank stare through the doorway; the human's invalidity recoil — brows up, lids wide, mouth pulled tight, head pulled back, the piece held back against the chest in the withdrawn hand, weight back and away from the doorway
  - carried by: `null-doorway` (+ the performer at the candidate)
- **Yielding / popped** — Pop while the top is smaller than the newcomer
  - recipe: Resigned step-aside: brows soft, lids down, mouth flat, shoulders down, hands at the sides palms in, standing, a half-turn away, weight on the outside foot; the arrival chest out, chin up
  - carried by: the shorter people of `taller-arrival`; any data-person leaving a structure
- **Remembering / cache hit** — The sub-answer is already known; reuse it
  - recipe: Calm "already know it": brows level and relaxed, lids half-lowered, small closed smile, head tilted toward the earlier answer, finger already resting on it
  - carried by: `big-head`, `rolled-sheet`
- **Waiting in order** — Queue: first in, first served
  - recipe: Patient line posture: brows level, lids relaxed, mouth closed, hands clasped low in front or hanging at the sides, weight even, facing the front of the line
  - carried by: queue-room data-people; minions waiting their turn; unyielded lineup figures
- **Taking the best now** — Greedy: take the locally best, never revisit
  - recipe: Decisive grab: brows high, open grin, chest out, weight on the front foot, one hand closed on the item, a GAP left in the row, eyes on the item not the row
  - carried by: `greedy-grab` only
- **Keeping only the top** — Heap push/pop; `if len > k: pop`; pop the best in order
  - recipe: Gatekeeper's appraisal: brows drawn down, chin tucked, lips pursed, eyes on the watched slot, one hand lifting the newcomer to its slot, the other nudging the loser over the shelf edge into the bin (or lifting the top trophy off onto the output row)
  - carried by: `shelf-rank` only
- **Cut before entering** — Bound fails; the branch is never visited
  - recipe: Lowering the bar while turning away: brows level, mouth closed and firm, gaze past the barrier to the next open branch, no footprints beyond the bar
  - carried by: `barrier`
- **Been here before** — Visited-set hit; fast meets slow
  - recipe: Stopped mid-stride, head down at the old print under the boot, brows up, mouth slightly open, weight caught on the back foot
  - carried by: `looping-footprints`; the slow walker of `two-walkers`
- **Held breath (searching)** — The instant before the find; the next candidate chosen
  - recipe: Lids wide, mouth closed, head turned to the next candidate, weight on the toes, hands low
  - carried by: `lamp-carrier`; any searcher the instant before the find
