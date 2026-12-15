# Find majority element — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Arrays · pattern: Boyer-Moore voting · O(n)
> Folder: `problems/pantry-run/magnifying-glass/prep-arrays-find-majority-element/` · legacy plate: `memory-scenes/problems/arrays/find-majority-element.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums of length n in which one value occurs more than n/2 times, return that value.
- **Idea:** Crowd brawl: each rival cancels one vote; last one standing is the majority.
- **Recipe:** count==0 picks new cand; +1 if same else -1
- **Tags:** array · **Shared code:** hashmap-count

## The turn (five words)
**rivals cancel, survivor is majority**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "prep-arrays-find-majority-element",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "A greengrocer's deep back pantry: seven fruit bins run along a whitewashed wall beneath a low stone ceiling, with a walkable aisle from the near rug to the far shelves.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "At the first cancellation in [2,2,1,1,1,2,2], a red 2 vote and green 1 vote crush together under the lens; candidate 2 keeps one vote after count falls from 2 to 1. The guaranteed majority of the full array is 2.",
    "face": "Detail fascination: Quest leans over the dinner-plate lens, head craned, lids wide, mouth slightly open, brush paused, weight forward."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "Link stands one pace inside the entry with an empty crate on his hip, turning toward the vote-token collision.",
    "face": "wince: shoulders raised, teeth showing, head turned to the cancellation, body flinching back"
  },
  "null_marker": null,
  "data": "Seven fixed bin fronts read [2,2,1,1,1,2,2] left to right. Red apples stand for 2 and green apples for 1; each of the first three open bins still contains its apple, with four closed bins ahead. After reading [2,2,1], candidate 2 has count 1; four of the seven input values are 2, so the guaranteed final majority is 2.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "first two processed bins open and full, third current bin open and full, four future bins closed; one lid boundary at Quest's hip between bins three and four"
    }
  ],
  "turn": "rivals cancel, survivor is majority",
  "oddity": "Under the lens, a separate red 2 vote token and green 1 vote token crush to dust while all seven source apples remain in their bins; one red vote peg survives beside the candidate 2 medallion.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm doorway daylight crosses the green foreground rug and middle bin run; soft shadows recede toward far pantry shelves and the single dim door recess, with deep focus.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "One human-height boarded doorway stands ajar at the near entry flank, tiny Destiny peeking behind its leaf; a cabinet of hanging counting tags inside shows a valid frequency-map route that spends O(n) extra space instead of the O(1) vote.",
  "probe": {
    "room": "the deep greengrocer's pantry with seven numbered fruit bins and a green one-stripe rug",
    "who": "Prof. Quest holds a plate-sized clear lens over colliding vote tokens, brush paused; Link winces with an empty crate",
    "impossible": "opposing 2 and 1 vote tokens crush away while their source apples stay in full bins and one red vote peg remains",
    "means": "When the count is zero, choose the current value; add one for a match, subtract one for a rival. At this third input the 2 vote count falls from 2 to 1. The problem guarantees a majority, so the final candidate is 2 without a verification pass."
  },
  "notes": "Boyer-Moore voting with candidate and count, O(n) time and O(1) auxiliary space. Input [2,2,1,1,1,2,2] has four 2s. Freeze after indices 0..2: candidate 2 and count 1. Continue: the next 1 takes count to 0; the following 1 becomes candidate with count 1; the next 2 cancels it to 0; the final 2 becomes candidate with count 1. The guarantee makes final candidate 2 the answer; no second-pass verification occurs. All seven values remain on fixed bin fronts. First three bins open and full, four ahead closed, boundary at Quest's hip. The lens encloses the physical vote-token cancellation and casts no light; brush paused. Quest fascinates, Link alone winces. A splintered chip in the third current bin's face beside its 1 and a frayed cut in the plain rug field are the two bold textures; both leave values and Easy stripe clear. One green Easy rug has one cream stripe, a small unlettered stair picture on an interior wall of the 3D room cues linear time, and one boarded door holds Destiny and the frequency-map space-cost trap. Near rug, middle action and far pantry establish walkable depth. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — small unlettered stair picture for O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

A cinematic stylized 3D still inside a greengrocer's low-ceiling whitewashed back pantry. Keep a human-scale, walkable near/middle/far route: green Easy rug with exactly one cream stripe in the foreground, one row of seven honey-pine bins and the characters in the middle, and receding shelves in the far pantry. Warm daylight enters beside the near doorway; the back shelves and trap recess sit in soft shadow. One small framed picture of plain ascending steps hangs visibly on the far wall to cue **O(n)** time, with no writing or arrow inside the picture. No diagram overlay, caption, or lens beam.

Exactly seven identical bins stand in one left-to-right run. Their fixed lower front panels carry the large, crisp numerals **2, 2, 1, 1, 1, 2, 2** in that order; hinged lids have no numbers. Red apples mean 2, green apples mean 1. The first two processed bins are open and each still holds one red apple. The third, current bin is open and still holds one green apple. The four future bins have closed lids, with all four front numerals readable. The single open/closed lid boundary falls at Prof. Quest's hip between bins three and four. Do not remove source fruit or leave any open bin empty.

Freeze after processing the first three values **[2,2,1]**. Under Quest's dinner-plate brass-rimmed clear magnifying glass, a separate red 2 vote token and green 1 vote token press together and pulverize; the seven source apples stay in their bins. A small candidate tray holds a red medallion marked **2** and one remaining red vote peg, because the count has just fallen from **2 to 1**. Quest wears his canonical goggles, white hair and beard, khaki explorer clothes and giant backpack; he leans forward with wide lids, slightly open mouth, and paused brush in his other hand. The glass must magnify the cancellation directly and cast no light. Link, a small dark-haired boy in a green jacket with goggles up and chains clipped at his belt, holds an empty crate and visibly winces: raised shoulders, bared teeth and a flinching lean away from the collision.

At the near entry flank, one human-height boarded door stands ajar. Tiny red-haired, horned Destiny peeks from behind its leaf. A cabinet dense with hanging counting tags sits inside its dim recess: frequency counting would work but uses extra space. Keep it secondary. No second trap, extra numbered bins, loose source apples, additional characters or surreal action.

Texture: a jagged splintered chip in the third current bin's wooden face beside its `1`, and a frayed diagonal cut in the plain green rug field, clear of its one cream stripe. Both read at room scale without hiding the vote-token collision. The step picture hangs on an interior wall; the pantry remains a 3D scene.

## Recall probe

What did the lens show? A 2 vote and a 1 vote cancel. After **[2,2,1]**, candidate **2** still has count **1**. When count reaches zero, the next value becomes candidate; equal values add one and rivals subtract one. The candidate can change during this example, but the final candidate is **2** because the input guarantees a strict majority: four 2s in seven values. The voting pass is **O(n)** time and **O(1)** auxiliary space. Verifying a majority without the guarantee would require another pass.

## Encoder notes

The local review plate is `variants/room-audit-scene-texture-v1.png`. This scene replaces the earlier five-bin red/green art as the room's seven-value review candidate. The exact count trace for `[2,2,1,1,1,2,2]` is candidate/count **2/1, 2/2, 2/1, 2/0, 1/1, 1/0, 2/1**. The trap's frequency map is valid but uses **O(n)** extra space in the worst case; it is a space-cost detour, not an incorrect answer. The published art is separate from this local candidate.
