# Generate Binary Strings — memory room

> Easy · Backtracking / Reference problems · pattern: DFS generate binary strings · O(n · 2^n)
> Folder: `problems/gear-machine/badger/imp-32-generate-binary-strings/` · legacy plate: `memory-scenes/problems/backtracking/binary-strings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return all 2^n strings of length n that use only the characters '0' and '1', in any order.
- **Idea:** Branch by appending '0' or '1' until length n.
- **Recipe:** DFS generate binary strings; Branch by appending '0' or '1' until length n
- **Tags:** backtracking, string · **Shared code:** —

## The turn (five words)
**two branches, zero or one**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-32-generate-binary-strings",
  "setting": "gear-machine",
  "kit": "badger",
  "settingLine": "Clock-tower works: exposed meshed gears above, each driving two smaller ones, a branching tunnel dug in the floor beneath.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling a three-choice-level decision tree, choosing 0 or 1 at each level; eight unheld finished baskets stand at the ends.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "kneeling at the nearest finished tunnel end, laying the two tiles of one basket flat in arrival order, tile footprints behind him",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth beside the works, glasses slid down, head and shoulders tipped toward the tunnel splitting itself in two",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the doubling tunnel, weight rocked back"
  },
  "null_marker": null,
  "data": "n = 3 slots, each taking 0 or 1. Eight strings: 000,001,010,011,100,101,110,111.",
  "modifiers": [],
  "props": [],
  "turn": "two branches, zero or one",
  "oddity": "Each swing splits Badger's tunnel into two identical tunnels; the tile in his paw becomes a 0 in one and a 1 in the other.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dimness in the tower, Badger's headlamp the single warm source under the still, unlit gears",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n * 2^n)"
  },
  "trap": null,
  "probe": {
    "room": "the clock-tower works with meshed gears above a branching tunnel in the floor",
    "who": "a miner badger tunneling below the works, a tortoise laying out a finished pair of tiles, a small boy in glasses watching",
    "impossible": "one tunnel splitting into two identical tunnels at every swing, the same tile reading 0 in one and 1 in the other",
    "means": "append 0, recurse; append 1, recurse; record the path when its length reaches n — two calls per frame, nothing else"
  },
  "notes": "Rules fired: Badger (DFS over the decision tree, no failing branch) and Buffer (string owner, support). Setting is the recursion room because the call stack is the only structure the solution has — no input container exists; the gears stand unmanned, untouched and off any bench as furniture, and the gear-nest beacon does NOT fire (one beacon per technique — the recursion is Badger's walk). Oddity is Badger-caused around him, not against his body, so he keeps the owner face and Leo is the beacon-free witness; Buffer never witnesses. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`gear-machine`](../../../../assets/settings/gear-machine/prompt.md) — Gears inside a real functioning machine
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)

## Render prompt — paste-ready (§12 order)

_353 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Clock-tower works: exposed meshed gears above, each driving two smaller ones, a branching tunnel dug in the floor beneath.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling a three-choice-level decision tree, choosing 0 or 1 at each level; eight unheld finished baskets stand at the ends.; determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — kneeling at the nearest finished tunnel end, laying the two tiles of one basket flat in arrival order, tile footprints behind him; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth beside the works, glasses slid down, head and shoulders tipped toward the tunnel splitting itself in two; caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the doubling tunnel, weight rocked back

[DATA] n = 3 slots, each taking 0 or 1. Eight strings: 000,001,010,011,100,101,110,111.

[ODDITY] Each swing splits Badger's tunnel into two identical tunnels; the tile in his paw becomes a 0 in one and a 1 in the other.

[TONE] hushed wonder, theatrical: cool dimness in the tower, Badger's headlamp the single warm source under the still, unlit gears. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the clock-tower works with meshed gears above a branching tunnel in the floor
2. **Who is in it, doing what?** a miner badger tunneling below the works, a tortoise laying out a finished pair of tiles, a small boy in glasses watching
3. **What is impossible?** one tunnel splitting into two identical tunnels at every swing, the same tile reading 0 in one and 1 in the other
4. **What does it mean?** append 0, recurse; append 1, recurse; record the path when its length reaches n — two calls per frame, nothing else

## Encoder notes
Rules fired: Badger (DFS over the decision tree, no failing branch) and Buffer (string owner, support). Setting is the recursion room because the call stack is the only structure the solution has — no input container exists; the gears stand unmanned, untouched and off any bench as furniture, and the gear-nest beacon does NOT fire (one beacon per technique — the recursion is Badger's walk). Oddity is Badger-caused around him, not against his body, so he keeps the owner face and Leo is the beacon-free witness; Buffer never witnesses. Element count 6.
