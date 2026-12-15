# Remove Invalid Parentheses — memory room

> Hard · Graphs / Reference problems · pattern: BFS level-by-level · O(n·2^n)
> Folder: `problems/compositor-bench/gigabyte/imp-3-remove-invalid-parentheses/` · legacy plate: `memory-scenes/problems/graphs/imp-3-remove-invalid-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of parentheses and lowercase letters, return every distinct valid string that can be made by deleting the minimum number of parentheses from s, in any order.
- **Idea:** BFS level by level; at each level try removing one parenthesis; collect all valid strings at the first valid level.
- **Recipe:** BFS level-by-level; BFS level by level; at each level try removing one parenthesis; collect all valid strings at the first valid level
- **Tags:** graph, bfs, string · **Shared code:** dequeue, enqueue, sort-call, visited-mark

## The turn (five words)
**First valid level ends everything**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-3-remove-invalid-parentheses",
  "setting": "compositor-bench",
  "kit": "gigabyte",
  "settingLine": "A wooden parentheses puzzle classroom has one input board and two answer trays.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "A girl points at the two distinct valid trays.",
    "face": "Hunger-joy: mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "lifting one bracket tile out of a rail and laying the shortened rail on the trestle below it",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands still placing the tile perfectly straight"
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall at the plate's near edge, a spare empty rail under his arm",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the flattening rings"
  },
  "null_marker": null,
  "data": "Input ()())(); one deletion; outputs (())() and ()()().",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "rails already built lie flipped face-down in the bench tray, so no rail is ever built twice"
    }
  ],
  "props": [],
  "turn": "First valid level ends everything",
  "oddity": "The ring touching the balanced rail freezes mid-lift and every outer ring flattens back into the floorboards, never rising.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One low pool of lamplight over the rails; the plank floor half-shadowed, fine sawdust hanging still in the air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·2^n)"
  },
  "trap": "Enumerate every subset of removals and validate each one, when the first BFS level that contains a valid string already holds the whole answer.",
  "probe": {
    "room": "the puzzle classroom with two answer trays",
    "who": "a teal lizard mid-landing sending rings across the planks while a tortoise lifts one bracket tile out of a rail",
    "impossible": "one removal splitting into two different valid outcomes",
    "means": "BFS one removal per level; the first level holding a valid string is the answer, and you take every valid string on it"
  },
  "notes": "Published Example 1 has exactly two minimal outputs; old room's loose punctuation was not checkable."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_385 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wooden parentheses puzzle classroom has one input board and two answer trays.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — A girl points at the two distinct valid trays.; Hunger-joy: mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — lifting one bracket tile out of a rail and laying the shortened rail on the trestle below it; Unbothered serenity — half-lidded, tiny smile, deliberate hands still placing the tile perfectly straight

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, a spare empty rail under his arm; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the flattening rings

[MODIFIERS] Visited or seen: rails already built lie flipped face-down in the bench tray, so no rail is ever built twice

[DATA] Input ()())(); one deletion; outputs (())() and ()()().

[ODDITY] The ring touching the balanced rail freezes mid-lift and every outer ring flattens back into the floorboards, never rising.

[TONE] quiet suspense, medium: One low pool of lamplight over the rails; the plank floor half-shadowed, fine sawdust hanging still in the air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerate every subset of removals and validate each one, when the first BFS level that contains a valid string already holds the whole answer.)
```

## Recall probe (§15)
1. **Which room?** the puzzle classroom with two answer trays
2. **Who is in it, doing what?** a teal lizard mid-landing sending rings across the planks while a tortoise lifts one bracket tile out of a rail
3. **What is impossible?** one removal splitting into two different valid outcomes
4. **What does it mean?** BFS one removal per level; the first level holding a valid string is the answer, and you take every valid string on it

## Encoder notes
Published Example 1 has exactly two minimal outputs; old room's loose punctuation was not checkable.
