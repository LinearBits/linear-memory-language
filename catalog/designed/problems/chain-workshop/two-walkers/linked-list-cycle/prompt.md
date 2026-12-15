# Linked list cycle — memory room

> Easy · Linked Lists / Fast & slow pointers · pattern: Floyd fast and slow pointers · O(n)
> Folder: `problems/chain-workshop/two-walkers/linked-list-cycle/` · legacy plate: `memory-scenes/problems/linked-lists/linked-list-cycle.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, return true if following next pointers ever reaches the same node twice (the list has a cycle) and false if the walk ends at null. In the samples, loopAt is the 0-based index the tail links back to, or −1 when the tail ends in null.
- **Idea:** If the hare falls off the end there is no cycle; if it ever catches the tortoise, the list loops.
- **Recipe:** move slow by one and fast by two; meeting means a cycle; fast reaching null means no cycle
- **Tags:** linked-list, two-pointers · **Shared code:** node-struct, visited-mark, list-advance, fast-slow-pointer

## The turn (five words)
**Fast laps slow, they meet**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "linked-list-cycle",
  "setting": "chain-workshop",
  "kit": "two-walkers",
  "settingLine": "Chain workshop with four numbered plaques and a return chain from value 4 to value 2.",
  "anchor": {
    "owner": null,
    "beacon": "two-walkers",
    "performer": "ness, bruno",
    "action": "Ness and Bruno circle under the exact 3→2→0→4 chain, whose final link reconnects to the node at index 1.",
    "face": "Ness: been-here-before, brows up, mouth slightly open, weight caught on the back foot; Bruno: long stride, eyes on her back, mouth closed."
  },
  "support": [],
  "cast": [
    "ness",
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall, a coil of chain in his arms, body turned up to the glowing weld overhead",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the glowing weld, weight rocked back"
  },
  "null_marker": null,
  "data": "values=[3,2,0,4], loopAt=1. The 4 node points back to value 2; the list has a cycle, so output true.",
  "modifiers": [],
  "props": [],
  "turn": "Fast laps slow, they meet",
  "oddity": "the weld where the chain closes on its earlier link glows faintly — the only glow in the room, directly above Ness's stopped boot.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "cool door-side wash along the chain, long floor shadows, still air; the weld's faint glow the one warm point",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "mark every visited node in a set — correct, but it spends the memory the two pointers avoid.",
  "probe": {
    "room": "chain workshop with four plaques and an arrow looping from 4 to 2",
    "who": "a girl stopped on her own footprint, a big bearded man a lap behind with double-length strides, a small boy with a coil of chain",
    "impossible": "the last chain link bending back to the second node",
    "means": "slow one step, fast two; if they ever meet there is a cycle; fast reaching the open end means none"
  },
  "notes": "Published input [3,2,0,4], loopAt 1, output true. Both views show exact four nodes and the return pointer."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`two-walkers`](../../../../assets/beacons/two-walkers/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md) + [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_367 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with four numbered plaques and a return chain from value 4 to value 2.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:two-walkers performed by NESS + BRUNO] two walkers on one looping path, the rear one's prints twice as far apart as the front one's, about to land in the front walker's print — Ness and Bruno circle under the exact 3→2→0→4 chain, whose final link reconnects to the node at index 1.; Ness: been-here-before, brows up, mouth slightly open, weight caught on the back foot; Bruno: long stride, eyes on her back, mouth closed. Co-anchors: one shared action as a single visual unit.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a coil of chain in his arms, body turned up to the glowing weld overhead; caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the glowing weld, weight rocked back

[DATA] values=[3,2,0,4], loopAt=1. The 4 node points back to value 2; the list has a cycle, so output true.

[ODDITY] the weld where the chain closes on its earlier link glows faintly — the only glow in the room, directly above Ness's stopped boot.

[TONE] quiet suspense, subtle: cool door-side wash along the chain, long floor shadows, still air; the weld's faint glow the one warm point. Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (mark every visited node in a set — correct, but it spends the memory the two pointers avoid.)
```

## Recall probe (§15)
1. **Which room?** chain workshop with four plaques and an arrow looping from 4 to 2
2. **Who is in it, doing what?** a girl stopped on her own footprint, a big bearded man a lap behind with double-length strides, a small boy with a coil of chain
3. **What is impossible?** the last chain link bending back to the second node
4. **What does it mean?** slow one step, fast two; if they ever meet there is a cycle; fast reaching the open end means none

## Encoder notes
Published input [3,2,0,4], loopAt 1, output true. Both views show exact four nodes and the return pointer.
