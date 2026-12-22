# Two sum — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-two-sum-depth-v4-2026-10-28.md`](../../../../../docs/memory-room-specs/arrays-two-sum-depth-v4-2026-10-28.md) · **Reference plate:** [`variants/room-audit-scene-texture-v3.png`](variants/room-audit-scene-texture-v3.png) (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Hash map · O(n) time · O(n) space
> Folder: `problems/key-cabinet/magnifying-glass/prep-arrays-two-sum/` · runtime path: `memory-scenes/problems/arrays/two-sum.webp`

## The problem, in one breath
- **Ask:** Given an integer array nums (not necessarily sorted) and an integer target, return the indices of the two different elements whose values add up to target, in any order; exactly one such pair exists.
- **Idea:** Map remembers value->index; look back for the complement.
- **Recipe:** want target-v in seen? return; else seen[v]=i
- **Tags:** array, hash-map · **Shared code:** window-slide, visited-mark

## The turn (five words)
**complement already on its hook**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-arrays-two-sum",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Timber-panelled sunlit entry hall with a wide low free-standing open-lattice key cabinet, a compact four-slot input tray at floor level, an umbrella stand, and a far sunlit indoor arch holding an empty velvet exit tray.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest peers through a clean magnifying lens (linked by a plumb cord to overhead target medallion 9) at stored value tag 2 with grey index pouch 1 beneath; arriving tag 7 with small plate 3 is barred from the empty right hook by a closed brass flip-latch, and the twin cord threads pouch 1 left and plate 3 right into clasp [1,3].",
    "face": "flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the snapping tags"
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "One compact unsorted input tray reads [11,2,15,7] left to right (slot 3 recessed slightly empty while Quest holds 7), with smaller aligned zero-based index plates [0,1,2,3] beneath; overhead target medallion 9; hanging clasp [1,3]. Strict minimal-text painting rule: raw numerals and [1,3] only — no equations or words in the image.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: wooden value tags 11, 2, and 15 sit on the hook shafts (keys), each carrying a smaller grey canvas pouch stamped with its zero-based index 0, 1, and 2 beneath (values). Hook 2 lifts actively; hooks 11 and 15 stay still; arriving 7 (plate 3) is blocked from the empty right hook by a closed hinged brass flip-latch."
    }
  ],
  "turn": "complement already on its hook",
  "oddity": "only stored value tag 2 (with pouch 1) swings up on a taut cord to tap arriving tag 7 behind the clean lens while hooks 11 and 15 stay still and the empty right hook stays bolted behind a closed brass flip-latch",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight over the cabinet, the hall beyond in shadow, held-breath stillness",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "one near-flank boarded door stands ajar with tiny russet Destiny (tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, thin arrow-tipped tail) peeking from darkness; repeated two-tag stands recede inside, the quadratic every-pair wrong turn",
  "probe": {
    "room": "the panelled entry hall with the open-lattice key cabinet, empty sunlit velvet exit tray, and ajar trap door",
    "who": "Quest holds arriving 7 (plate 3) beside the latched empty hook while peering through a clean lens at stored 2 (pouch 1)",
    "impossible": "stored tag 2 leaps off its hook to meet arriving 7 while 11 and 15 stay still and the empty right hook stays latched shut",
    "means": "one pass: seen maps value -> zero-based index; check target - v BEFORE inserting v (prevents self-pairing and protects duplicates like [3,3]); return [j, i] earlier index first, or nil if the loop ends at the empty tray"
  },
  "notes": "Canonical Deep Recall v1 room (Easy, synced with docs/memory-room-specs/arrays-two-sum-depth-v4-2026-10-28.md). Strict minimal-text painting rule: only raw numerals (11,2,15,7,0,1,2,3,9,[1,3]); no equations (9-7=2, 2+7=9), no Ø, no word plaques. Canonical cast: Prof. Quest and russet Destiny. Neutral Easy rug has 1 dark-tan border stripe; green moss aisle marks O(n) time; cabinet growing one hook per miss marks O(n) space. Companion brute-force room preserved separately."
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

_Strict minimal-text painting rule: raw numerals (`11, 2, 15, 7`, `0, 1, 2, 3`, `9`, `[1,3]`) only — no equations (`9-7=2`, `2+7=9`), no `Ø`, no captions or words inside the image._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, equations, Ø, or words anywhere in the image — raw numerals and [1,3] only.

[SETTING] Timber-panelled sunlit entry hall with a wide low free-standing open-lattice key cabinet, a compact four-slot input tray at floor level, an umbrella stand, and a far sunlit indoor arch holding an unmarked empty velvet exit tray.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] Quest peers through a dinner-plate-sized clean brass magnifying lens (NO text on glass, linked by a vertical plumb cord to overhead target medallion 9) an inch from stored value tag 2 with grey index pouch 1 beneath; his right hand holds arriving tag 7 (small brass plate 3 beneath), barred from the empty right hook by a closed brass flip-latch; twin cord threads pouch 1 left and plate 3 right into clasp [1,3]; wooden dusting brush paused low. Flustered scramble: knees bent, mouth open, eyes and goggles on the snapping tags.

[MODIFIERS] MAP: wooden value tags 11, 2, and 15 sit on hook shafts (keys), each carrying a smaller grey canvas pouch stamped with zero-based index 0, 1, and 2 beneath (values). Hook 2 lifts actively; hooks 11 and 15 stay still; empty right hook stays sealed behind a closed hinged brass flip-latch.

[DATA] Compact unsorted walnut input tray reads 11, 2, 15, 7 left to right (slot 3 recessed slightly empty while Quest holds 7), with smaller aligned brass index plates 0, 1, 2, 3 beneath; overhead brass target medallion 9; hanging clasp [1,3]. Raw numerals and [1,3] only.

[ODDITY] only stored value tag 2 (with pouch 1) swings up on a taut cord to tap arriving tag 7 behind the clean lens while hooks 11 and 15 stay still and the empty right hook stays bolted behind a closed brass flip-latch.

[TONE] quiet suspense, medium: one pool of lamplight over the cabinet, the hall beyond in shadow, held-breath stillness. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] Neutral undyed rug with exactly one dark-tan border stripe, underfoot and understated. No difficulty color.

[DANGER] O(n): broad green moss and foliage trace one continuous walkable floor route through the near and middle hall to the far sunlit indoor arch holding the empty velvet tray; a few leaves drift low. No framed runtime picture or complexity text.

[TRAP] At the near right flank beside a splintered floorboard, a cobwebbed boarded door stands ajar. Tiny russet Destiny (tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, thin arrow-tipped tail) peeks slyly from darkness — face, one shoulder, and one hand visible; repeated short two-tag stands recede inside, the quadratic every-pair wrong turn.
```

## Recall probe (§15)
1. **Which room?** the panelled entry hall with the open-lattice key cabinet, empty sunlit velvet exit tray, and ajar trap door
2. **Who is in it, doing what?** Quest holds arriving 7 (plate 3) beside the latched empty hook while peering through a clean lens at stored 2 (pouch 1)
3. **What is impossible?** stored tag 2 leaps off its hook to meet arriving 7 while 11 and 15 stay still and the empty right hook stays latched shut
4. **What does it mean?** one pass: seen maps value -> zero-based index; check target - v BEFORE inserting v (prevents self-pairing and protects duplicates like [3,3]); return [j, i] earlier index first, or nil if the loop ends at the empty tray

## Encoder notes
Canonical Deep Recall v1 room (Easy, synced with docs/memory-room-specs/arrays-two-sum-depth-v4-2026-10-28.md). Strict minimal-text painting rule: only raw numerals (11,2,15,7,0,1,2,3,9,[1,3]); no equations (9-7=2, 2+7=9), no Ø, no word plaques. Canonical cast: Prof. Quest and russet Destiny. Neutral Easy rug has 1 dark-tan border stripe; green moss aisle marks O(n) time; cabinet growing one hook per miss marks O(n) space. Companion brute-force room preserved separately.
