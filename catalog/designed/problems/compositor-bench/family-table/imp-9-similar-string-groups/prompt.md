# Similar String Groups — memory room

> Hard · Graphs / Reference problems · pattern: Union-Find + pairwise similarity check · O(n²·L)
> Folder: `problems/compositor-bench/family-table/imp-9-similar-string-groups/` · legacy plate: `memory-scenes/problems/graphs/imp-9-similar-string-groups.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of equal-length strings that are all anagrams of one another, return the number of groups they form. Two strings are directly linked when they are equal or swapping two letters in one gives the other, and a group is every string connected through a chain of such links.
- **Idea:** For each pair, check if similar (0 or 2 differing positions); if similar, union them.
- **Recipe:** Union-Find + pairwise similarity check; For each pair, check if similar (0 or 2 differing positions); if similar, union them
- **Tags:** graph, union-find, string · **Shared code:** dequeue, enqueue, window-slide, visited-mark

## The turn (five words)
**Two differences still one family**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-9-similar-string-groups",
  "setting": "compositor-bench",
  "kit": "family-table",
  "settingLine": "Compositor's hall: two long tile rails on trestles, and two butted family tables of set trays beneath the window.",
  "anchor": {
    "owner": null,
    "beacon": "family-table",
    "performer": "dex",
    "action": "Pushing two tile-tray tables together at the seam, one hand flat on each, the smaller table's chairs already dragged to the head chair.",
    "face": "Sheepish oops: shoulders to ears, half-smile, eyes down at the tiles pouring through the seam beneath his palms."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "holding his rail level beside the second tortoise's, one hand on the first of the two tiles that differ",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, entirely untroubled by the pouring seam"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "holding the second rail against the first, his hand on the other differing tile, the rest of the rail matching tile for tile",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, gaze level along the two rails"
    }
  ],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published four strings: tars, rats, arts, star. One-swap links tars↔rats and rats↔arts join the first three into one group; star has no link to them and is the second group.",
  "modifiers": [],
  "props": [
    {
      "id": "drag-scuffs",
      "where": "short straight scuffs from the smaller table's legs stop at the seam; nowhere else on the floorboards"
    }
  ],
  "turn": "Two differences still one family",
  "oddity": "The two trays pour tiles through the seam under his palms, each pair swapping places mid-air and settling matched.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim hall where the pouring tiles' own pale sheen is the single source; the rails stand in shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²·L)"
  },
  "trap": "Generate every one-swap neighbour of every string and search that huge graph, when testing each pair of the given strings is enough.",
  "probe": {
    "room": "the compositor's hall, tile rails on trestles over two butted tables",
    "who": "a wizard boy pushing two trays' tables together, two tortoises holding their rails side by side",
    "impossible": "tiles pour through the seam and swap places in mid-air, settling matched",
    "means": "compare each pair position by position — zero or exactly two differences means similar — and union those two into one group; the answer is the groups left"
  },
  "notes": "Rules fired: union-find (family-table) and Buffer (string problem); the pairwise character-by-character comparison of two strings is the two-Buffer combo (§3.5), so neither long-arms nor two-windows fires. Ladder: structure-transform beats substrate, so family-table anchors and the two Buffers are support on one shared comparison. Direct contact and family-table is not a state beacon, so Dex takes the reaction and no beacon-free witness is cast; Buffer's serene non-reaction rides beside a true reaction as the sanctioned gag. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`drag-scuffs`](../../../../assets/props/drag-scuffs/prompt.md) — union by size / rank
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_426 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's hall: two long tile rails on trestles, and two butted family tables of set trays beneath the window.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:family-table performed by DEX] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — Pushing two tile-tray tables together at the seam, one hand flat on each, the smaller table's chairs already dragged to the head chair.; Sheepish oops: shoulders to ears, half-smile, eyes down at the tiles pouring through the seam beneath his palms.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — holding his rail level beside the second tortoise's, one hand on the first of the two tiles that differ; Unbothered serenity — half-lidded, tiny smile, deliberate hands, entirely untroubled by the pouring seam

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — holding the second rail against the first, his hand on the other differing tile, the rest of the rail matching tile for tile; Unbothered serenity — half-lidded, tiny smile, deliberate hands, gaze level along the two rails

[MODIFIERS] drag-scuffs: short straight scuffs from the smaller table's legs stop at the seam; nowhere else on the floorboards

[DATA] Published four strings: tars, rats, arts, star. One-swap links tars↔rats and rats↔arts join the first three into one group; star has no link to them and is the second group.

[ODDITY] The two trays pour tiles through the seam under his palms, each pair swapping places mid-air and settling matched.

[TONE] hushed wonder, theatrical: Cool dim hall where the pouring tiles' own pale sheen is the single source; the rails stand in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every one-swap neighbour of every string and search that huge graph, when testing each pair of the given strings is enough.)
```

## Recall probe (§15)
1. **Which room?** the compositor's hall, tile rails on trestles over two butted tables
2. **Who is in it, doing what?** a wizard boy pushing two trays' tables together, two tortoises holding their rails side by side
3. **What is impossible?** tiles pour through the seam and swap places in mid-air, settling matched
4. **What does it mean?** compare each pair position by position — zero or exactly two differences means similar — and union those two into one group; the answer is the groups left

## Encoder notes
Rules fired: union-find (family-table) and Buffer (string problem); the pairwise character-by-character comparison of two strings is the two-Buffer combo (§3.5), so neither long-arms nor two-windows fires. Ladder: structure-transform beats substrate, so family-table anchors and the two Buffers are support on one shared comparison. Direct contact and family-table is not a state beacon, so Dex takes the reaction and no beacon-free witness is cast; Buffer's serene non-reaction rides beside a true reaction as the sanctioned gag. Element count 6.
