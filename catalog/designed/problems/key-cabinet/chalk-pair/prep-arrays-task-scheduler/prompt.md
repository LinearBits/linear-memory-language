# Task scheduler — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Frequency Counting + Greedy Formula · O(n)
> Folder: `problems/key-cabinet/chalk-pair/prep-arrays-task-scheduler/` · legacy plate: `memory-scenes/problems/arrays/task-scheduler.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of task letters (A–Z) and a cooldown n, return the minimum number of CPU intervals, idle ones included, needed to run every task (one task per interval) when two runs of the same letter must have at least n intervals between them.
- **Idea:** Count task frequencies; the most frequent tasks define cooldown frames, and the answer is the larger of the task count and frame size.
- **Recipe:** frame=(maxF-1)*(n+1)+countMax; answer=max(len(tasks),frame)
- **Equation:** frame = (maxF - 1) * (n + 1) + countMax
- **Tags:** array, math · **Shared code:** hashmap-count

## The turn (five words)
**hottest tasks set the frame**

## Room spec
```json
{
  "id": "prep-arrays-task-scheduler",
  "setting": "key-cabinet",
  "kit": "chalk-pair",
  "settingLine": "Walkable Victorian entry hall with a modest free-standing open-lattice key cabinet at mid-left, a chest-high slate-topped table beside it, and a green floor route through an open arch into a distinct far indoor hall.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "ben",
    "action": "Ben raises one chalk stub above a chest-high slate-topped table. On the slate, one bold chalk arrow transforms six small task tiles [A,A,A,B,B,B] into one eight-slot physical schedule strip [A,B,empty,A,B,empty,A,B]; the strip lifts at one edge like a thin comb without duplicating its tiles.",
    "face": "wide-eyed surprise, round mouth, brows high, chalk held above the table and pink donut in his other hand"
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Learn Example 1: six task tiles [A,A,A,B,B,B], cooldown n=2 on a small token fixed to the table front, and exactly eight equal schedule slots [A,B,empty,A,B,empty,A,B]. The cabinet has two anonymous numeric task-type keys 1 and 2, each with three identical pale-cream tags on one hook, so maxF=3 and countMax=2. Frame=(3-1)*(2+1)+2=8; answer=max(6,8)=8 intervals, including exactly two idle intervals. The cabinet keys are counters, not extra tasks.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "frequency counting on exactly two occupied cabinet hooks: three identical pale-cream numeral-1 tags on one, three identical pale-cream numeral-2 tags on the other; both stacks bow equally, with no color coding or loose tags"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER state on exactly two occupied hooks of the open lattice: one three-deep stack of numeric key 1 and one three-deep stack of numeric key 2; the ties themselves carry maxF=3 and countMax=2"
    }
  ],
  "turn": "hottest tasks set the frame",
  "oddity": "Ben’s single chalk arrow makes the completed eight-slot schedule strip peel a few inches off the slate as one thin comb, still attached at its left edge, with its two idle gaps visibly empty and no extra task tiles",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "one warm entry-hall lantern key light on the table and Ben, with dim practical spill into the far hall; the chalk and cabinet do not glow",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-left flank boarded door stands ajar with tiny Destiny behind its leaf; a dim seven-slot rack inside squeezes the final A and B into one terminal slot, the wrong result of counting only one of two tied maximum-frequency tasks",
  "probe": {
    "room": "walkable Victorian hall with an open numeric counter cabinet and a chest-high slate table",
    "who": "Ben raises chalk over six input task tiles becoming one eight-slot schedule strip while tied three-deep counter stacks stand beside him",
    "impossible": "the complete eight-slot strip peels up as one physical comb while its two idle gaps stay empty",
    "means": "count frequencies, set maxF=3 and countMax=2, compute frame=(3-1)*(2+1)+2=8, then answer=max(6,8)=8; exactly two slots are idle"
  },
  "notes": "The exact Learn example [A,A,A,B,B,B], n=2 needs A,B,empty,A,B,empty,A,B. The two numeric cabinet keys 1 and 2 are anonymous IDs for the A and B task types; their tied three-deep stacks encode maxF=3 and countMax=2 without violating the cabinet’s numeral-only tags or adding a second data array. The six letter tiles and eight-slot result are the physical before/after pair on the chalk-pair slate table; exactly one chalk arrow is drawn, with no formula written on the slate. The frame is 8, but only two intervals are idle. Remove high-water-peg because its canonical numeric-best post does not belong in a key-cabinet room. The wrong-turn recess counts only one tied maximum task and incorrectly packs A and B into the same last slot. Keep a neutral two-stripe Medium rug, a continuous green O(n) floor route to a far indoor hall, and one ajar Destiny door. Texture review candidate: a bold chip on the table front below the first idle gap and a separate frayed rug slash within its stripes. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral fill, two countable border stripes
- O(n) route: continuous green floor growth into the far indoor hall
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready

```
[STYLE] Tactile 3D animated-film still, eye-level doorway camera, wide 16:9, deep focus through near, middle, and far indoor space. One warm entry-hall lantern is the primary key light. Only task letters, numeric cabinet keys, the small n=2 token, and canonical costume marks are readable.

[SETTING] Walkable Victorian entry hall. A modest free-standing open oak lattice key cabinet stands at mid-left, within Ben’s reach. Beside it is a chest-high four-legged pine table with a slanted matte slate top, not a vertical easel. An open arch leads to a distinct traversable far indoor hall.

[CAST:BEN] Big kid in a navy hoodie, pink donut in one hand and white chalk raised in the other, eyes and mouth round in surprise.

[BEACON:chalk-pair performed by BEN] On the slate, six small physical input task tiles A,A,A,B,B,B at the left transform across exactly one broad white chalk arrow into one thin physical eight-slot schedule strip at the right. The output slots read exactly A,B,empty,A,B,empty,A,B; both empty slots are visibly vacant. The complete strip peels a few inches off the slate like a comb but stays attached at its left edge. No duplicate tags or chalk writing besides the single arrow.

[MODIFIERS] On exactly two occupied hooks of the open cabinet, three identical pale-cream numeric 1 tags hang on one hook and three identical pale-cream numeric 2 tags hang on the other, both stacks tied and bowed. All other hooks are empty. No letter tags or color coding on the cabinet; no high-water peg.

[DATA] The full input is A,A,A,B,B,B. A small wooden token on the table’s front edge, outside the slate, reads n=2. The eight-slot schedule has exactly six task tiles and two empty idle intervals. The tied three-high stacks mean maxF=3, countMax=2, frame=(3-1)*(2+1)+2=8, answer=max(6,8)=8; explain the equation in the Learn text, not as writing on the slate.

[ODDITY] The schedule strip lifts as one physical object from under Ben’s chalk while preserving all eight positions and both empty gaps.

[TEXTURE] A bold dark chip cracks the table's front rim below the first idle gap; a separate frayed rug slash stays inside the two difficulty stripes. Keep both empty slots visibly empty.

[TONE] Hushed wonder under one warm lantern; chalk does not glow or serve as a light source.

[RUG] One neutral woven entry rug with exactly two understated, countable border stripes for Medium.

[CLIMB] A single continuous broad green moss-and-foliage floor route passes the table and continues through the far arch for O(n); no wall staircase picture.

[TRAP] One near-left boarded door is slightly ajar, tiny russet horned Destiny peeking behind its leaf. In the dim recess, a seven-slot rack forces two final task tiles into one terminal slot: the failed one-max-only count. No second door or floor hatch.
```

## Recall probe
1. **Which room?** A walkable hall with an open counter cabinet and a slate-topped table.
2. **Who is in it, doing what?** Ben lifts chalk as six task tiles become one eight-slot schedule.
3. **What is impossible?** The finished schedule peels off the slate as one comb with two empty gaps.
4. **What does it mean?** Count maxF=3 and countMax=2; frame=8, answer=8, with two idle intervals.
