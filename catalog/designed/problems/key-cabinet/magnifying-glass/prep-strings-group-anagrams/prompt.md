# Group anagrams — memory room

> Medium · Strings / Strings · pattern: Hash by signature · O(n*k)
> Folder: `problems/key-cabinet/magnifying-glass/prep-strings-group-anagrams/` · legacy plate: `memory-scenes/problems/strings/group-anagrams.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of lowercase words strs, return the words grouped so that each group holds exactly the words that are anagrams of one another; the groups, and the words inside each group, may be in any order.
- **Idea:** 26-letter count string is the bucket key.
- **Recipe:** key=string(26 counts); map key->list
- **Tags:** string, hash-map · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**Same letter counts, same hook**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-group-anagrams",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Vaulted entry hall: three output bins sit before the pouch pegboard and a flat type case.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "leo",
    "action": "Leo inspects the three anagram bins: EAT/TEA/ATE, TAN/NAT, and BAT alone.",
    "face": "Detail fascination: leaning in, lens an inch from the pouch, head craned over it, lids wide, mouth slightly open, weight on the toes."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer rests beside the completed BAT bin after sorting all six word cards.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "leo",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the three bins, looking at TAN and NAT joining each other",
    "face": "Sheepish oops: shoulders to ears, half-smile, eyes down at the tangle of shared tiles under the lens."
  },
  "null_marker": null,
  "data": "Six input words EAT, TEA, TAN, ATE, NAT, BAT sort into exactly three groups: [EAT,TEA,ATE], [TAN,NAT], and [BAT].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the piles in the type case — each word's 26 counts"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: a tag stamped with the type case's filled-compartment pattern, a pouch beneath holding the group's word strips"
    },
    {
      "id": "string-type-case",
      "where": "flat type case on the side table: the 26 counts that become each word's key"
    }
  ],
  "turn": "Same letter counts, same hook",
  "oddity": "Word cards slide themselves into three bins according to their shared letter-count signature.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dimness, the lens-lit tag and pouch the room's one glowing focus, the vault lost in shadow",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·k)"
  },
  "trap": "Compare every pair of words for anagram-hood — quadratic pairs instead of one key per word.",
  "probe": {
    "room": "the vaulted hall with three anagram bins before a pouch pegboard",
    "who": "Leo checking the first bin with a lens, Dex watching the TAN/NAT pair, and Buffer beside BAT",
    "impossible": "six word cards sorting themselves by the same 26-letter count signature",
    "means": "count each word's letters into 26 slots; that count is the key; append the word to its key's list"
  },
  "notes": "The published six-word example is fully grouped: EAT/TEA/ATE, TAN/NAT, BAT. The three bins carry the frequency-signature map, while Leo inspects and Buffer supports the sorting."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`string-type-case`](../../../../assets/props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_405 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Vaulted entry hall: three output bins sit before the pouch pegboard and a flat type case.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by LEO] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Leo inspects the three anagram bins: EAT/TEA/ATE, TAN/NAT, and BAT alone.; Detail fascination: leaning in, lens an inch from the pouch, head craned over it, lids wide, mouth slightly open, weight on the toes.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer rests beside the completed BAT bin after sorting all six word cards.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the three bins, looking at TAN and NAT joining each other; Sheepish oops: shoulders to ears, half-smile, eyes down at the tangle of shared tiles under the lens.

[MODIFIERS] frequency counting: the piles in the type case — each word's 26 counts · map-bare-tag-vs-keyed-tag: MAP: a tag stamped with the type case's filled-compartment pattern, a pouch beneath holding the group's word strips · string-type-case: flat type case on the side table: the 26 counts that become each word's key

[DATA] Six input words EAT, TEA, TAN, ATE, NAT, BAT sort into exactly three groups: [EAT,TEA,ATE], [TAN,NAT], and [BAT].

[ODDITY] Word cards slide themselves into three bins according to their shared letter-count signature.

[TONE] hushed wonder, theatrical: cool dimness, the lens-lit tag and pouch the room's one glowing focus, the vault lost in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of words for anagram-hood — quadratic pairs instead of one key per word.)
```

## Recall probe (§15)
1. **Which room?** the vaulted hall with three anagram bins before a pouch pegboard
2. **Who is in it, doing what?** Leo checking the first bin with a lens, Dex watching the TAN/NAT pair, and Buffer beside BAT
3. **What is impossible?** six word cards sorting themselves by the same 26-letter count signature
4. **What does it mean?** count each word's letters into 26 slots; that count is the key; append the word to its key's list

## Encoder notes
The published six-word example is fully grouped: EAT/TEA/ATE, TAN/NAT, BAT. The three bins carry the frequency-signature map, while Leo inspects and Buffer supports the sorting.
