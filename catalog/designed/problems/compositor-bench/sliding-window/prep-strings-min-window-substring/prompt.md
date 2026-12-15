# Min window substring — memory room

> Medium · Strings / Strings · pattern: Sliding window · O(n)
> Folder: `problems/compositor-bench/sliding-window/prep-strings-min-window-substring/` · legacy plate: `memory-scenes/problems/strings/min-window-substring.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given strings s and t, return the shortest substring of s that contains every character of t, counting repeats (the leftmost one if several are equally short), or "" if no substring does.
- **Idea:** Grow right until t is covered, then shrink left to smallest.
- **Recipe:** need map; formed==required -> shrink l, record best
- **Tags:** string · **Shared code:** guard-empty, window-slide, hashmap-count

## The turn (five words)
**grow until covered, then shrink**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-min-window-substring",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Long stone-floored hall: the tile rail running its length, a free-standing pegboard of three hooks at the anchor's elbow.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "bruno",
    "action": "Bruno, a hand flat on each upright of a glassless frame over the tiles b a n c near the rail's end, his left hand pressing the frame inward.",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the three tiles bracing his frame."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the next tile beyond the frame's right upright, tile footprints trailing back down the long rail",
      "face": "serene: half-lidded, tiny smile, deliberate hand"
    }
  ],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "the frame's four tiles b a n c at the end of the long rail; hooks a b c on the pegboard, one identical tag on each; the peg low on the post",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical tags stacked per hook on the pegboard — the count of each letter t still needs"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER — identical tags stacked on one hook per needed letter"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg riding low on the bench post, the shortest covering window so far"
    }
  ],
  "turn": "grow until covered, then shrink",
  "oddity": "The three needed tiles inside the frame have risen off the rail and brace the uprights apart while Bruno's left hand presses inward.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight over the frame at the rail's end, the long hall behind falling to shadow, held breath",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "check every substring of s against t — the window with a need counter does it in one pass",
  "probe": {
    "room": "a long stone hall with a tile rail down its length and a small pegboard of three hooks",
    "who": "a bald bearded strongman holding a window frame over four tiles, a tortoise laying the next tile",
    "impossible": "the needed tiles lifting off the rail to brace the frame open as his hand squeezes it",
    "means": "expand r until every needed count is met; then shrink l while it stays met, recording the shortest"
  },
  "notes": "Rules fired: sliding-window (the loop) and Buffer (strings); sliding-window anchors, Buffer support; frequency counting rides on the nested counter pegboard. Two strings but no char-by-char comparison, so one Buffer. Direct contact and sliding-window is not a state beacon: Bruno takes the reaction; Buffer serene beside him (gag). Bruno cast for variety and adult frame. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_402 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Long stone-floored hall: the tile rail running its length, a free-standing pegboard of three hooks at the anchor's elbow.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by BRUNO] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Bruno, a hand flat on each upright of a glassless frame over the tiles b a n c near the rail's end, his left hand pressing the frame inward.; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the three tiles bracing his frame.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the next tile beyond the frame's right upright, tile footprints trailing back down the long rail; serene: half-lidded, tiny smile, deliberate hand

[MODIFIERS] frequency counting: identical tags stacked per hook on the pegboard — the count of each letter t still needs · map-bare-tag-vs-keyed-tag: COUNTER — identical tags stacked on one hook per needed letter · high-water-peg: a sliding peg riding low on the bench post, the shortest covering window so far

[DATA] the frame's four tiles b a n c at the end of the long rail; hooks a b c on the pegboard, one identical tag on each; the peg low on the post

[ODDITY] The three needed tiles inside the frame have risen off the rail and brace the uprights apart while Bruno's left hand presses inward.

[TONE] quiet suspense, medium: one pool of lamplight over the frame at the rail's end, the long hall behind falling to shadow, held breath. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (check every substring of s against t — the window with a need counter does it in one pass)
```

## Recall probe (§15)
1. **Which room?** a long stone hall with a tile rail down its length and a small pegboard of three hooks
2. **Who is in it, doing what?** a bald bearded strongman holding a window frame over four tiles, a tortoise laying the next tile
3. **What is impossible?** the needed tiles lifting off the rail to brace the frame open as his hand squeezes it
4. **What does it mean?** expand r until every needed count is met; then shrink l while it stays met, recording the shortest

## Encoder notes
Rules fired: sliding-window (the loop) and Buffer (strings); sliding-window anchors, Buffer support; frequency counting rides on the nested counter pegboard. Two strings but no char-by-char comparison, so one Buffer. Direct contact and sliding-window is not a state beacon: Bruno takes the reaction; Buffer serene beside him (gag). Bruno cast for variety and adult frame. Element count 6.
