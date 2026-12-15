# Alien Dictionary — memory room

> Hard · Graphs / Reference problems · pattern: BFS topological sort (Kahn's) · O(C)
> Folder: `problems/bike-stand/gigabyte/imp-2-alien-dictionary/` · legacy plate: `memory-scenes/problems/graphs/imp-2-alien-dictionary.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of words claimed to be sorted in an alien alphabet's lexicographic order, return a string of the distinct letters that appear in the words, ordered so that the list is sorted under that order (any valid order is accepted), or "" if no letter order sorts the list.
- **Idea:** Compare adjacent words to find ordering edges; first differing char a→b means a comes before b.
- **Recipe:** BFS topological sort (Kahn's); Compare adjacent words to find ordering edges; first differing char a→b means a comes before b
- **Tags:** graph, topological-sort, bfs · **Shared code:** guard-empty, dequeue, enqueue, sort-call, swap, binary-search-init

## The turn (five words)
**First difference gives one edge.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-2-alien-dictionary",
  "setting": "bike-stand",
  "kit": "gigabyte",
  "settingLine": "An alien alphabet workshop has five word cards and one five-letter order chain.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Two explorers highlight the first difference t versus f.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading outward."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "holding the short second word rail up under the long one, both slid along to the first tile that differs",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level over the two rails."
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower rail at that differing tile, one deliberate finger resting on it, tile footprints behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, hands deliberate, head level, weight even on both feet."
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the bench side, a proof sheet lowered in both hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the fused tiles, weight rocked back."
  },
  "null_marker": null,
  "data": "wrt,wrf,er,ett,rftt → wertf.",
  "modifiers": [],
  "props": [],
  "turn": "First difference gives one edge.",
  "oddity": "Each adjacent pair lights only its first differing letters on the edge board; Gigabyte's rings lift zero-indegree letters in the resulting order.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One low pool of lamplight over the rails as the only source, the yard beyond in cool shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(C)"
  },
  "trap": "Read the alphabet off the letters' positions in the words instead of the first mismatched pair.",
  "probe": {
    "room": "the alien alphabet workshop with five word cards",
    "who": "a lizard's ripple lifting letters in order while two tortoises compare adjacent word rails",
    "impossible": "first differing letters glowing into a valid alphabet chain",
    "means": "compare adjacent words for the first differing letter to get edges, then Kahn's queue over zero-indegree letters."
  },
  "notes": "Published input and output now match; old scene rendered wrtt and other altered words."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`bike-stand`](../../../../assets/settings/bike-stand/prompt.md) — The bike assembly stand
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_408 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] An alien alphabet workshop has five word cards and one five-letter order chain.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Two explorers highlight the first difference t versus f.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading outward.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — holding the short second word rail up under the long one, both slid along to the first tile that differs; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level over the two rails.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower rail at that differing tile, one deliberate finger resting on it, tile footprints behind him; Unbothered serenity — half-lidded eyes, tiny smile, hands deliberate, head level, weight even on both feet.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the bench side, a proof sheet lowered in both hands; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the fused tiles, weight rocked back.

[DATA] wrt,wrf,er,ett,rftt → wertf.

[ODDITY] Each adjacent pair lights only its first differing letters on the edge board; Gigabyte's rings lift zero-indegree letters in the resulting order.

[TONE] quiet suspense, medium: One low pool of lamplight over the rails as the only source, the yard beyond in cool shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read the alphabet off the letters' positions in the words instead of the first mismatched pair.)
```

## Recall probe (§15)
1. **Which room?** the alien alphabet workshop with five word cards
2. **Who is in it, doing what?** a lizard's ripple lifting letters in order while two tortoises compare adjacent word rails
3. **What is impossible?** first differing letters glowing into a valid alphabet chain
4. **What does it mean?** compare adjacent words for the first differing letter to get edges, then Kahn's queue over zero-indegree letters.

## Encoder notes
Published input and output now match; old scene rendered wrtt and other altered words.
