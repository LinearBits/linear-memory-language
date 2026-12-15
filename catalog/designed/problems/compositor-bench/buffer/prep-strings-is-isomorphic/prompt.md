# Is isomorphic — memory room

> Medium · Strings / Strings · pattern: Bijection map · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-is-isomorphic/` · legacy plate: `memory-scenes/problems/strings/is-isomorphic.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings s and t of the same length, return true if the characters of s can be replaced to produce t, with every occurrence of a character replaced by the same character and no two characters replaced by the same one (a character may map to itself), and false otherwise.
- **Idea:** Two-way letter mapping s<->t must never contradict.
- **Recipe:** m1[a]==b and m2[b]==a else conflict
- **Tags:** string · **Shared code:** —

## The turn (five words)
**Each letter keeps one partner**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-is-isomorphic",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Narrow galley compositor's bench: two parallel three-tile rails under hanging lamps, a tag-and-pouch pegboard nested on the end wall.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two tortoises compare the E G G and A D D rails against consistent mapping cards on the pegboard.",
    "face": "First tortoise: static gag — eyes fully closed mid-blink while the hand holds the tethered o tile perfectly level, still serene."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "The second tortoise presents the A D D rail and its reverse mapping cards.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "mid-depth beside the pegboard, a coil of spare cord over his shoulder, chest turned to the taut cord",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the taut cord."
  },
  "null_marker": null,
  "data": "s=\"egg\", t=\"add\": e→a and g→d; reverse a→e and d→g. Every position respects both maps, so the result is true.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: each hook's tag with a pouch holding its partner tile, hung in both directions — m1 and m2"
    }
  ],
  "turn": "Each letter keeps one partner",
  "oddity": "Mapping beams connect the two word rails to the consistent two-way cards, with no conflict.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard swinging lamp-pools, the cord's shadow slicing across both rails, the galley ends dark",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Map only s to t and forget the reverse — badc versus baba slips through until the second map exists.",
  "probe": {
    "room": "the narrow galley bench with two rails and a pouch pegboard at the end",
    "who": "two tortoises comparing EGG and ADD while Bruno watches the mapping board",
    "impossible": "mapping beams holding steady across both directions without contradiction",
    "means": "two maps, s to t and t to s; at each position both must agree or be unset; any conflict returns false"
  },
  "notes": "Published example: EGG and ADD form a one-to-one mapping and return true. Both images show the exact words, four consistent mapping cards, and green TRUE result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_368 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow galley compositor's bench: two parallel three-tile rails under hanging lamps, a tag-and-pouch pegboard nested on the end wall.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two tortoises compare the E G G and A D D rails against consistent mapping cards on the pegboard.; First tortoise: static gag — eyes fully closed mid-blink while the hand holds the tethered o tile perfectly level, still serene.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The second tortoise presents the A D D rail and its reverse mapping cards.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — mid-depth beside the pegboard, a coil of spare cord over his shoulder, chest turned to the taut cord; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the taut cord.

[MODIFIERS] map-bare-tag-vs-keyed-tag: MAP: each hook's tag with a pouch holding its partner tile, hung in both directions — m1 and m2

[DATA] s="egg", t="add": e→a and g→d; reverse a→e and d→g. Every position respects both maps, so the result is true.

[ODDITY] Mapping beams connect the two word rails to the consistent two-way cards, with no conflict.

[TONE] comic chaos, theatrical: hard swinging lamp-pools, the cord's shadow slicing across both rails, the galley ends dark. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Map only s to t and forget the reverse — badc versus baba slips through until the second map exists.)
```

## Recall probe (§15)
1. **Which room?** the narrow galley bench with two rails and a pouch pegboard at the end
2. **Who is in it, doing what?** two tortoises comparing EGG and ADD while Bruno watches the mapping board
3. **What is impossible?** mapping beams holding steady across both directions without contradiction
4. **What does it mean?** two maps, s to t and t to s; at each position both must agree or be unset; any conflict returns false

## Encoder notes
Published example: EGG and ADD form a one-to-one mapping and return true. Both images show the exact words, four consistent mapping cards, and green TRUE result.
