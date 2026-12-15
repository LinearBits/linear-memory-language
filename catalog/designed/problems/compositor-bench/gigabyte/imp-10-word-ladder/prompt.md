# Word Ladder — memory room

> Hard · Graphs / Reference problems · pattern: BFS level-by-level · O(n·L²·26)
> Folder: `problems/compositor-bench/gigabyte/imp-10-word-ladder/` · legacy plate: `memory-scenes/problems/graphs/imp-10-word-ladder.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given beginWord, endWord and a list of words of the same length, return the number of words in the shortest sequence from beginWord to endWord in which consecutive words differ in exactly one letter and every word after beginWord is in the list, or 0 if no such sequence exists.
- **Idea:** BFS level by level; at each word try changing each position to a-z.
- **Recipe:** BFS level-by-level; BFS level by level; at each word try changing each position to a-z
- **Tags:** graph, bfs, string · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**one letter changes per level**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-10-word-ladder",
  "setting": "compositor-bench",
  "kit": "gigabyte",
  "settingLine": "A word workshop has a five-rung stair and a six-word dictionary board.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "The shortest ladder climbs the five ordered word tiles to cog.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread on the boards, rings spreading."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the next word's letter tiles one at a time along a short rail, a trail of tile footprints behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, shell level, each tile set perfectly straight"
    }
  ],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in at the bench end, pack straps sagging, both hands raised toward the tile changing in mid-air",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles pushed up, eyes fixed on the tile changing in mid-air"
  },
  "null_marker": null,
  "data": "hit→hot→dot→dog→cog; wordList hot,dot,dog,lot,log,cog; length5.",
  "modifiers": [
    {
      "name": "visited",
      "where": "each used word's tag lifted off its hook on the pegboard and never hung again"
    }
  ],
  "props": [],
  "turn": "one letter changes per level",
  "oddity": "Every rail his ring lifts sheds one letter tile that changes to another letter in mid-air and drops back into place.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late wash from beside the door, dust motes over the rails, warm highlights on the brass.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·L·26)"
  },
  "trap": "Comparing every word against every other word instead of generating each single-letter change and testing the set.",
  "probe": {
    "room": "the word workshop with a five-rung letter ladder",
    "who": "a teal lizard landed on the floor lifting whole word rails, a tortoise laying letter tiles",
    "impossible": "one changed letter lifting each word to the next rung",
    "means": "BFS level by level from the start word; at each word try every letter at every position, keep the words in the set, and take each one's tag off its hook"
  },
  "notes": "Published example has shortest ladder 5. Former room's partial tile scene did not present a checkable full path."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_372 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A word workshop has a five-rung stair and a six-word dictionary board.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — The shortest ladder climbs the five ordered word tiles to cog.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread on the boards, rings spreading.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the next word's letter tiles one at a time along a short rail, a trail of tile footprints behind him; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, shell level, each tile set perfectly straight

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in at the bench end, pack straps sagging, both hands raised toward the tile changing in mid-air; Flustered scramble — knees bent, arms juggling, mouth open, goggles pushed up, eyes fixed on the tile changing in mid-air

[MODIFIERS] visited: each used word's tag lifted off its hook on the pegboard and never hung again

[DATA] hit→hot→dot→dog→cog; wordList hot,dot,dog,lot,log,cog; length5.

[ODDITY] Every rail his ring lifts sheds one letter tile that changes to another letter in mid-air and drops back into place.

[TONE] warm triumph, medium: Golden late wash from beside the door, dust motes over the rails, warm highlights on the brass. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Comparing every word against every other word instead of generating each single-letter change and testing the set.)
```

## Recall probe (§15)
1. **Which room?** the word workshop with a five-rung letter ladder
2. **Who is in it, doing what?** a teal lizard landed on the floor lifting whole word rails, a tortoise laying letter tiles
3. **What is impossible?** one changed letter lifting each word to the next rung
4. **What does it mean?** BFS level by level from the start word; at each word try every letter at every position, keep the words in the set, and take each one's tag off its hook

## Encoder notes
Published example has shortest ladder 5. Former room's partial tile scene did not present a checkable full path.
