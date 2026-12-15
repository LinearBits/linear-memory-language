# Longest substring with unique characters — memory room

> Easy · Strings / Strings · pattern: Sliding window · O(n)
> Folder: `problems/compositor-bench/sliding-window/prep-strings-longest-substring-with-unique/` · legacy plate: `memory-scenes/problems/strings/longest-substring-with-unique.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the length of the longest substring of s (a contiguous run of characters) that contains no repeated character.
- **Idea:** Window jumps its left edge past the last duplicate.
- **Recipe:** last[c]>=l -> l=last[c]+1; track r-l+1
- **Equation:** l = last[c] + 1
- **Tags:** string · **Shared code:** dequeue, running-best, window-slide

## The turn (five words)
**left edge jumps past duplicate**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-longest-substring-with-unique",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Brick-walled print shop: the tile rail on the bench, a small free-standing pegboard of tagged hooks at the rail's light end.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "ness",
    "action": "Ness, hands on both uprights of a three-tile frame on the rail; left upright just landed past the first a, the second a arriving under the right.",
    "face": "Doubting lean: head turned to the leapt upright, one eye slitted, cheek pushed up, mouth pulled to one side, weight back on the far hip."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the second a tile at the frame's right edge, unmistakably identical to the a already inside, tile footprints behind him",
      "face": "serene: half-lidded, tiny smile, deliberate hand setting the tile straight"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "the rail a b c a b c b b; the frame over b c a; the arriving second a identical to the first; tags a b c on the pegboard with a knotted pouch beneath each",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the arriving a tile identical in colour and chip to the a already inside the frame"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP — each letter tag on the pegboard with a small pouch beneath it, knots for the last index seen"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the bench post at three tiles high, the longest window so far"
    }
  ],
  "turn": "left edge jumps past duplicate",
  "oddity": "The frame's left upright has torn loose and leapt several tiles in one bound, landing just past the twin a, the rail scorched where it skipped.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash from high windows, sleeves-rolled print-shop air, faint paper dust",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "slide the left edge one tile at a time, rechecking the window — the jump to last[c]+1 skips all of that",
  "probe": {
    "room": "a brick print shop, a tile rail with a small pegboard of tagged hooks beside it",
    "who": "a teen detective holding a window frame on the rail, a tortoise laying a tile at its edge",
    "impossible": "the frame's left upright leaping several tiles in one bound, scorching the rail",
    "means": "map each char to its last index; when it repeats inside the window, jump l to last[c]+1; track r-l+1"
  },
  "notes": "Rules fired: sliding-window (the loop) and Buffer (strings); one beacon per technique, Buffer support. Exactly one anchor-grade beacon drives the loop, so sliding-window anchors. Direct contact (the leap is in Ness's hands) and sliding-window is not a state beacon, so Ness takes the reaction; Buffer's serenity is the gag beside it. Ness cast for variety (Tya starred the house Longest Substring example). Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_394 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick-walled print shop: the tile rail on the bench, a small free-standing pegboard of tagged hooks at the rail's light end.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by NESS] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Ness, hands on both uprights of a three-tile frame on the rail; left upright just landed past the first a, the second a arriving under the right.; Doubting lean: head turned to the leapt upright.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the second a tile at the frame's right edge, unmistakably identical to the a already inside, tile footprints behind him; serene: half-lidded, tiny smile, deliberate hand setting the tile straight

[MODIFIERS] duplicate detection: the arriving a tile identical in colour and chip to the a already inside the frame · map-bare-tag-vs-keyed-tag: MAP — each letter tag on the pegboard with a small pouch beneath it, knots for the last index seen · high-water-peg: a sliding peg on the bench post at three tiles high, the longest window so far

[DATA] the rail a b c a b c b b; the frame over b c a; the arriving second a identical to the first; tags a b c on the pegboard with a knotted pouch beneath each

[ODDITY] The frame's left upright has torn loose and leapt several tiles in one bound, landing just past the twin a, the rail scorched where it skipped.

[TONE] steady craft, medium: warm even wash from high windows, sleeves-rolled print-shop air, faint paper dust.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (slide the left edge one tile at a time, rechecking the window — the jump to last[c]+1 skips all of that)
```

## Recall probe (§15)
1. **Which room?** a brick print shop, a tile rail with a small pegboard of tagged hooks beside it
2. **Who is in it, doing what?** a teen detective holding a window frame on the rail, a tortoise laying a tile at its edge
3. **What is impossible?** the frame's left upright leaping several tiles in one bound, scorching the rail
4. **What does it mean?** map each char to its last index; when it repeats inside the window, jump l to last[c]+1; track r-l+1

## Encoder notes
Rules fired: sliding-window (the loop) and Buffer (strings); one beacon per technique, Buffer support. Exactly one anchor-grade beacon drives the loop, so sliding-window anchors. Direct contact (the leap is in Ness's hands) and sliding-window is not a state beacon, so Ness takes the reaction; Buffer's serenity is the gag beside it. Ness cast for variety (Tya starred the house Longest Substring example). Element count 6.
