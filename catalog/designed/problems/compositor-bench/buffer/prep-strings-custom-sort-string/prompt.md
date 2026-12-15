# Custom Sort String — memory room

> Easy · Strings / Strings · pattern: Counting · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-custom-sort-string/` · legacy plate: `memory-scenes/problems/strings/custom-sort-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given order, a string of distinct lowercase letters, and a lowercase string s, return any permutation of s in which, whenever x comes before y in order, every x appears before every y; letters that order does not contain may be placed anywhere.
- **Idea:** Count target characters, emit those named by the custom order first, then append the remaining characters.
- **Recipe:** count characters in s, emit ordered characters by that count first, then emit all remaining counts
- **Tags:** string · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**Ordered letters first, leftovers after**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-custom-sort-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Sunlit print-shop bench with three complete order, input, and output trays beside a type case.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer checks the completed C B A D output against ORDER C B A and INPUT A B C D.",
    "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands, head level over the type case."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in on the side wall, a bundle of blank tiles against his hip, chest turned to the tray's far end",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the d tile waiting alone at the tray's end."
  },
  "null_marker": null,
  "data": "order=\"cba\", s=\"abcd\". Emit c, b, a by the order, then unordered d, producing exact output \"cbad\".",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the piles in the type case compartments, one tile each here, most compartments empty"
    }
  ],
  "props": [
    {
      "id": "string-type-case",
      "where": "the type case behind the labeled ORDER, INPUT, and OUTPUT trays"
    },
    {
      "id": "output-bench",
      "where": "the finished four-tile output tray C B A D"
    }
  ],
  "turn": "Ordered letters first, leftovers after",
  "oddity": "The unordered D settles after the specified C B A sequence on the completed tray.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash from a high window, sleeves-rolled afternoon, dust motes over the type case",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort s with a comparator keyed on each letter's position in order — n log n where one count and two emits do it in n.",
  "probe": {
    "room": "the sunlit print-shop bench with three labeled trays",
    "who": "Buffer inspecting the complete output while Bruno watches",
    "impossible": "the leftover D tile finding the only trailing slot after CBA",
    "means": "count s into 26 slots; emit order's letters by their counts, then sweep the remaining slots a to z"
  },
  "notes": "Published example: order CBA and input ABCD yield CBAD. Both views show the full output and no stray tiles."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`string-type-case`](../../../../assets/props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_335 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit print-shop bench with three complete order, input, and output trays beside a type case.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer checks the completed C B A D output against ORDER C B A and INPUT A B C D.; Unbothered serenity: half-lidded, tiny smile, deliberate hands, head level over the type case.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a bundle of blank tiles against his hip, chest turned to the tray's far end; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the d tile waiting alone at the tray's end.

[MODIFIERS] frequency counting: the piles in the type case compartments, one tile each here, most compartments empty · string-type-case: the type case behind the labeled ORDER, INPUT, and OUTPUT trays · output-bench: the finished four-tile output tray C B A D

[DATA] order="cba", s="abcd". Emit c, b, a by the order, then unordered d, producing exact output "cbad".

[ODDITY] The unordered D settles after the specified C B A sequence on the completed tray.

[TONE] steady craft, subtle: warm even wash from a high window, sleeves-rolled afternoon, dust motes over the type case. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort s with a comparator keyed on each letter's position in order — n log n where one count and two emits do it in n.)
```

## Recall probe (§15)
1. **Which room?** the sunlit print-shop bench with three labeled trays
2. **Who is in it, doing what?** Buffer inspecting the complete output while Bruno watches
3. **What is impossible?** the leftover D tile finding the only trailing slot after CBA
4. **What does it mean?** count s into 26 slots; emit order's letters by their counts, then sweep the remaining slots a to z

## Encoder notes
Published example: order CBA and input ABCD yield CBAD. Both views show the full output and no stray tiles.
