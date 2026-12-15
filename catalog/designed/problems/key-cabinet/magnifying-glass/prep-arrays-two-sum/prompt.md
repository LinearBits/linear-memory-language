# Two sum — memory room

> **Reviewed scene-texture painting:** [`room-audit-scene-texture-v3.png`](variants/room-audit-scene-texture-v3.png) shows the unsorted example and zero-based answer.

> Easy · Arrays / Arrays · pattern: Hash map · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/prep-arrays-two-sum/` · runtime path: `memory-scenes/problems/arrays/two-sum.webp`
> The selected painting follows [`variants/prompt-visual-cue.md`](variants/prompt-visual-cue.md). Earlier plates were retired from the room selection.

## The problem, in one breath
- **Ask:** Given an integer array nums (not necessarily sorted) and an integer target, return the indices of the two different elements whose values add up to target, in any order; exactly one such pair exists.
- **Idea:** Map remembers value->index; look back for the complement.
- **Recipe:** want target-v in seen? return; else seen[v]=i
- **Tags:** array, hash-map · **Shared code:** window-slide, visited-mark

## The turn (five words)
**complement already on its hook**

## Room spec (current grammar; corrected selected painting)
```json
{
  "id": "prep-arrays-two-sum",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Timber-panelled entry hall with a wide low free-standing open-lattice key cabinet, a compact four-slot input tray at floor level, an umbrella stand, and a far indoor arch.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest peers through the lens at stored 2 from index 1; the arriving 7 at index 3 finds its complement to make target 9, and their tied tags reveal [1,3].",
    "face": "flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the tapping tags"
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "One compact input tray reads [11,2,15,7] left to right, with separate small zero-based index markers [0,1,2,3] aligned beneath; target 9. At index 3, values 11, 2, and 15 have been seen; arriving 7 finds stored 2 from index 1 and returns [1,3].",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: the matching value-2 tag hangs on the visible lattice hook, with its small grey pouch on a short cord; the aligned input-tray marker shows its zero-based index 1. Previously seen 11 and 15 are not the focal tags. Arriving 7 is loose, not an earlier map entry."
    }
  ],
  "turn": "complement already on its hook",
  "oddity": "the tied 2 and 7 tags swing up and tap the magnifying lens, the only motion in the main room",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight over the cabinet, the hall beyond in shadow, held-breath stillness",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-flank boarded door stands ajar with tiny horned Destiny behind its leaf; repeated two-tag trials on short stands recede through its dim passage, the wrong quadratic every-pair search",
  "probe": {
    "room": "the panelled entry hall with the open-lattice key cabinet and far indoor arch",
    "who": "Quest peers at the stored 2 tag with his magnifying glass while arriving 7 taps the lens",
    "impossible": "two tags knotted together, swinging up to tap the lens",
    "means": "one pass: at each value v check whether target - v is already stored; here 7 at index 3 finds 2 at index 1, so return zero-based indices [1,3]; otherwise store v with its index"
  },
  "notes": "The selected scene-texture example uses unsorted [11,2,15,7], target 9, and zero-based result [1,3]; the aligned 0,1,2,3 tray markers make the index mapping explicit. Quest checks the complement before storing the arriving 7. The MAP pouch marks stored state; 11 and 15 were scanned earlier but the painting highlights only the matching 2. A neutral Easy rug has one dark-tan border stripe; broad green moss marks the continuous O(n) route to the far indoor arch. Tiny Destiny and repeated pair trials occupy the near-flank wrong-turn door. Older sorted plates remain valid alternate inputs, not the selected example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 1 dark-tan border stripe
- Runtime danger: [`runtime-danger`](../../../../assets/channels/runtime-danger/prompt.md) — O(n) continuous green floor route
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_Keep the compact data tray and index row legible without making them the room's focal point._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Timber-panelled entry hall with a wide low free-standing open-lattice key cabinet, a compact four-slot input tray at floor level, an umbrella stand, and a far indoor arch.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] Quest peers through a dinner-plate-sized lens an inch from stored tag 2, with his brush paused in the other hand. Loose arriving tag 7 finds its complement to make target 9; the two tags tie together and tap the lens. He bends his knees in a flustered scramble, mouth open, eyes and goggles on the tapping tags.

[MODIFIERS] MAP: the matching value-2 tag hangs on the visible hook, with its small grey pouch on a short cord. Its aligned input-tray marker gives zero-based index 1. Earlier values 11 and 15 are subdued; arriving 7 is loose, not an earlier map entry.

[DATA] One small foreground tray reads exactly 11, 2, 15, 7 from left to right. Four smaller aligned markers directly beneath read 0, 1, 2, 3. A single target medallion reads 9. A small result tag at the tied pair reads [1,3]. The tray visibly remains unsorted.

[ODDITY] the tied 2 and 7 tags swing up and tap the magnifying lens, the only motion in the main room

[TEXTURE] A bold wood splinter cracks the cabinet lattice beneath stored 2; a separate lifted floorboard splits on the exposed right floor. Keep the one-stripe rug intact.

[TONE] quiet suspense, medium: one pool of lamplight over the cabinet, the hall beyond in shadow, held-breath stillness. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] Neutral undyed rug with exactly one dark-tan border stripe, underfoot and understated. No difficulty color.

[DANGER] O(n): broad green moss and foliage trace one continuous walkable floor route through the near and middle hall to the far indoor arch; a few leaves drift low. No framed runtime picture, stairs, or complexity text.

[TRAP] At the near flank, a cobwebbed boarded door stands ajar. Tiny horned Destiny peeks from behind its leaf; two short stands in the dim recess repeat different two-tag trials, the quadratic every-pair wrong turn. Keep the vignette peripheral and unlabeled.
```

## Recall probe (§15)
1. **Which room?** the panelled entry hall with the open-lattice key cabinet and far indoor arch
2. **Who is in it, doing what?** Quest peers at the stored 2 tag with his magnifying glass while arriving 7 taps the lens
3. **What is impossible?** the tied 2 and 7 tags swing up and tap the lens
4. **What does it mean?** one pass: at each value v check whether target - v is already stored; here 7 at index 3 finds 2 at index 1, so return zero-based indices [1,3]; otherwise store v with its index

## Encoder notes
The cabinet is the seen-value lookup. Quest is the only free cast; Destiny belongs to the peripheral trap. The compact tray holds an unsorted room example with an explicit zero-based index row. The pouch marks the stored map state while the aligned tray marker supplies index 1. The tied pair touches Quest's lens, so he reacts. The data group, cabinet, Quest, oddity, rug, danger, and trap use the seven-element budget.
