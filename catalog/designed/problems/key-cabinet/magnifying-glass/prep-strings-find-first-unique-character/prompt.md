# Find first unique character — memory room

> Easy · Strings / Strings · pattern: Frequency map · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/prep-strings-find-first-unique-character/` · legacy plate: `memory-scenes/problems/strings/find-first-unique-character.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of lowercase letters, return the index of the first character that appears exactly once in s, or −1 if every character repeats.
- **Idea:** Count pass, then first char whose count is 1 in original order.
- **Recipe:** freq map; scan original for cnt==1
- **Tags:** string · **Shared code:** hashmap-count

## The turn (five words)
**Count all, then first singleton**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-find-first-unique-character",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Wooden key cabinet over an eight-letter NOTEBOOK input rail and frequency board.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest examines the highlighted N:1 count while Buffer begins the NOTEBOOK rail at the first N.",
    "face": "Detail fascination: leaning in, lens an inch from the single tag, head craned over it, lids wide, mouth slightly open, weight forward."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer stands at the start of the NOTEBOOK rail, where index 0 is the first unique character.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "prof-quest",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "mid-depth beside the rail, donut in hand, head and chest snapped toward the cord",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the cord, weight back, donut forgotten."
  },
  "null_marker": null,
  "data": "Input NOTEBOOK has counts N1 O3 T1 E1 B1 K1. N is the first unique character at zero-based index 0.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the visible l and o stacks of two tags each and the lone v tag; the full rail supplies the remaining counts"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "the labeled count board shows N:1, O:3, T:1, E:1, B:1, K:1"
    }
  ],
  "turn": "Count all, then first singleton",
  "oddity": "The N:1 counter glows above the first N tile while the result plaque settles at INDEX 0.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "one low pool of lamplight on the pegboard, long shadows down the rail, still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "For each tile, rescan the whole rail for a twin — quadratic — instead of counting once.",
  "probe": {
    "room": "the key cabinet with NOTEBOOK and an exact count board",
    "who": "Quest examining N:1, Buffer at the input rail, Ben watching",
    "impossible": "the singleton counter lighting the first source tile",
    "means": "count every letter; walk the string again in order and return the first index whose count is one"
  },
  "notes": "Published example: NOTEBOOK returns index 0. Both images show all eight letters, exact counts, highlighted N and INDEX 0."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_424 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Wooden key cabinet over an eight-letter NOTEBOOK input rail and frequency board.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest examines the highlighted N:1 count while Buffer begins the NOTEBOOK rail at the first N.; Detail fascination: leaning in, lens an inch from the single tag, head craned over it, lids wide, mouth slightly open, weight forward.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer stands at the start of the NOTEBOOK rail, where index 0 is the first unique character.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — mid-depth beside the rail, donut in hand, head and chest snapped toward the cord; Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the cord, weight back, donut forgotten.

[MODIFIERS] frequency counting: the visible l and o stacks of two tags each and the lone v tag; the full rail supplies the remaining counts · map-bare-tag-vs-keyed-tag: the labeled count board shows N:1, O:3, T:1, E:1, B:1, K:1

[DATA] Input NOTEBOOK has counts N1 O3 T1 E1 B1 K1. N is the first unique character at zero-based index 0.

[ODDITY] The N:1 counter glows above the first N tile while the result plaque settles at INDEX 0.

[TONE] quiet suspense, subtle: one low pool of lamplight on the pegboard, long shadows down the rail, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (For each tile, rescan the whole rail for a twin — quadratic — instead of counting once.)
```

## Recall probe (§15)
1. **Which room?** the key cabinet with NOTEBOOK and an exact count board
2. **Who is in it, doing what?** Quest examining N:1, Buffer at the input rail, Ben watching
3. **What is impossible?** the singleton counter lighting the first source tile
4. **What does it mean?** count every letter; walk the string again in order and return the first index whose count is one

## Encoder notes
Published example: NOTEBOOK returns index 0. Both images show all eight letters, exact counts, highlighted N and INDEX 0.
