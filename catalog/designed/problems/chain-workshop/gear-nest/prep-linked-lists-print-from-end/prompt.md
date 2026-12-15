# Print from end — memory room

> Easy · Linked Lists / Linked lists · pattern: Recursion / stack · O(n)
> Folder: `problems/chain-workshop/gear-nest/prep-linked-lists-print-from-end/` · legacy plate: `memory-scenes/problems/linked-lists/print-from-end.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, return its node values in reverse order, from the tail to the head, without modifying the list.
- **Idea:** Recurse to the tail, then append while the stack unwinds.
- **Recipe:** out=rec(next); out=append(out,head.Val)
- **Tags:** linked-list, recursion, stack · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**unwinding prints the tail first**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-print-from-end",
  "setting": "chain-workshop",
  "kit": "gear-nest",
  "settingLine": "Dark steel chain workshop with nested gears, an intact four-node input, and a four-value output tray.",
  "anchor": {
    "owner": null,
    "beacon": "gear-nest",
    "performer": null,
    "action": "The nested gears unwind while Dex points from the input 1→2→3→4 chain to tray 4,3,2,1.",
    "face": "unmanned furniture: no face; the wheels turn with no hand on them, one turn direction, the smallest already finished"
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the tray, one hand half-raised, eyes down at the value copies landing tail-first",
    "face": "sheepish oops: shoulders to ears, half-smile, eyes down at the glowing value copies landing in the tray, hands half-raised, weight back"
  },
  "null_marker": null,
  "data": "Input values [1,2,3,4]; recursively visit tail to null, then append values in return order [4,3,2,1].",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "the plain tray under the chain's tail, value copies arriving in reverse order, largest first"
    }
  ],
  "turn": "unwinding prints the tail first",
  "oddity": "on the smallest wheel's return turn, glowing value copies peel away tail-first without unclipping any source link and drift down into the tray",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dimness, the brass works the room's single glowing source, slow air, motes hanging over the tray",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "workshop with gears, the intact four-node list, and an output tray",
    "who": "nobody at the works — the gears turn alone; a wizard boy watching value copies fall (Dex, as cast)",
    "impossible": "value copies landing tail-first in the 4,3,2,1 tray while original links stay connected",
    "means": "recurse to the tail with no pointer change; append each value as the calls unwind"
  },
  "notes": "Both views show published [1,2,3,4] input and [4,3,2,1] output. Gears represent recursive unwinding, not pointer reversal."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md) (furniture)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_301 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Dark steel chain workshop with nested gears, an intact four-node input, and a four-value output tray.

[BEACON:gear-nest] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — The nested gears unwind while Dex points from the input 1→2→3→4 chain to tray 4,3,2,1.; unmanned furniture: no face; the wheels turn with no hand on them, one turn direction, the smallest already finished

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the tray, one hand half-raised, eyes down at the value copies landing tail-first; sheepish oops: shoulders to ears, half-smile, eyes down at the glowing value copies landing in the tray, hands half-raised, weight back

[MODIFIERS] output-bench: the plain tray under the chain's tail, value copies arriving in reverse order, largest first

[DATA] Input values [1,2,3,4]; recursively visit tail to null, then append values in return order [4,3,2,1].

[ODDITY] on the smallest wheel's return turn, glowing value copies peel away tail-first without unclipping any source link and drift down into the tray

[TONE] hushed wonder, theatrical: cool dimness, the brass works the room's single glowing source, slow air, motes hanging over the tray. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** workshop with gears, the intact four-node list, and an output tray
2. **Who is in it, doing what?** nobody at the works — the gears turn alone; a wizard boy watching value copies fall (Dex, as cast)
3. **What is impossible?** value copies landing tail-first in the 4,3,2,1 tray while original links stay connected
4. **What does it mean?** recurse to the tail with no pointer change; append each value as the calls unwind

## Encoder notes
Both views show published [1,2,3,4] input and [4,3,2,1] output. Gears represent recursive unwinding, not pointer reversal.
