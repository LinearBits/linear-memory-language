# Implement trie methods — memory room

> Medium · Tries / Foundation · pattern: Trie with 26-way branching · O(s) insert, O(s) search/prefix
> Folder: `problems/nesting-drawers/magnifying-glass/trie-methods-core/` · legacy plate: `memory-scenes/problems/tries/trie-methods-core.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a sequence of insert(word), search(word) and startsWith(prefix) calls on an initially empty trie of lowercase words, return the answers of the search and startsWith calls in order: search is true only if that exact word was inserted, startsWith is true if some inserted word begins with the prefix.
- **Idea:** Each char descends one level; isEnd flags a complete word.
- **Recipe:** insert creates nodes; search walks + isEnd; startsWith walks only
- **Tags:** trie · **Shared code:** —

## The turn (five words)
**Shared prefix means shared drawers.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "trie-methods-core",
  "setting": "nesting-drawers",
  "kit": "magnifying-glass",
  "settingLine": "Cold municipal archive hall, tiled floor, its far wall tiny nesting drawers from skirting to ceiling.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "h",
    "action": "H holds a magnifying glass over the terminal star at app while a second star glows at apple; Buffer watches the five operations in order.",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the re-nesting drawer, one hand paused on the lens."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying a letter tile into the next inner drawer, a trail of tile footprints along the archive floor",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even"
    }
  ],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The shared drawer path is a→p→p*→l→e*, with terminal stars after complete words app and apple only. The ap prefix has no terminal; search(app)=true, search(ap)=false, startsWith(app)=true.",
  "modifiers": [],
  "props": [
    {
      "id": "trie-closed-box-end-of-word",
      "where": "gold terminal stars after app and apple on the shared drawer path"
    },
    {
      "id": "cross-empty-slot",
      "where": "the ap prefix drawer has no terminal star, so search(ap) is false"
    }
  ],
  "turn": "Shared prefix means shared drawers.",
  "oddity": "The two terminal stars light up at different depths on one shared drawer path, while the earlier ap drawer stays unmarked.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim hall where the opened drawer under the lens is the room's only bright thing",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(L) per insert, search or prefix query"
  },
  "trap": "Keep the words in a list and rescan them for every prefix — the shared drawers are what make it one descent.",
  "probe": {
    "room": "the cold archive hall with its wall of tiny nesting drawers",
    "who": "H inspecting the app terminal star with a magnifying glass while Buffer watches",
    "impossible": "two complete-word stars glowing at different depths of one shared path",
    "means": "insert and search follow one edge per character; only the final end-of-word star makes search true, while startsWith needs only the path"
  },
  "notes": "Worked-example audit: Exact first Learn operations insert app, insert apple, search app, search ap, startsWith app return [true,false,true]. app and apple are complete words; ap is only a prefix. The old CAR/CARD/CAT room depicted unrelated words."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`nesting-drawers`](../../../../assets/settings/nesting-drawers/prompt.md) — Wall of tiny nesting drawers
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`trie-closed-box-end-of-word`](../../../../assets/props/trie-closed-box-end-of-word/prompt.md) — end-of-word flag
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_383 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cold municipal archive hall, tiled floor, its far wall tiny nesting drawers from skirting to ceiling.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:magnifying-glass performed by H] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — H holds a magnifying glass over the terminal star at app while a second star glows at apple; Buffer watches the five operations in order.; Measured double-take — brows up, mouth closed, head and chest turned to the re-nesting drawer, one hand paused on the lens.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying a letter tile into the next inner drawer, a trail of tile footprints along the archive floor; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even

[MODIFIERS] trie-closed-box-end-of-word: gold terminal stars after app and apple on the shared drawer path · cross-empty-slot: the ap prefix drawer has no terminal star, so search(ap) is false

[DATA] The shared drawer path is a→p→p*→l→e*, with terminal stars after complete words app and apple only. The ap prefix has no terminal; search(app)=true, search(ap)=false, startsWith(app)=true.

[ODDITY] The two terminal stars light up at different depths on one shared drawer path, while the earlier ap drawer stays unmarked.

[TONE] hushed wonder, theatrical: Cool dim hall where the opened drawer under the lens is the room's only bright thing. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Keep the words in a list and rescan them for every prefix — the shared drawers are what make it one descent.)
```

## Recall probe (§15)
1. **Which room?** the cold archive hall with its wall of tiny nesting drawers
2. **Who is in it, doing what?** H inspecting the app terminal star with a magnifying glass while Buffer watches
3. **What is impossible?** two complete-word stars glowing at different depths of one shared path
4. **What does it mean?** insert and search follow one edge per character; only the final end-of-word star makes search true, while startsWith needs only the path

## Encoder notes
Worked-example audit: Exact first Learn operations insert app, insert apple, search app, search ap, startsWith app return [true,false,true]. app and apple are complete words; ap is only a prefix. The old CAR/CARD/CAT room depicted unrelated words.
