# Copy List with Random Pointer — memory room

> Medium · Linked Lists / Linked lists · pattern: Interweave (3-pass, no map) · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-copy-list-with-random-pointer/` · legacy plate: `memory-scenes/problems/linked-lists/copy-list-with-random-pointer.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a linked list whose nodes each have a next pointer and a random pointer (to any node of the list or null), return a deep copy: new nodes with the same values whose next and random pointers mirror the original's and never point into the original list. In the samples, random[i] is the 0-based index of node i's random target (∅ = null).
- **Idea:** Interweave technique (O(1) extra space, no hash map): insert each clone right after its original.
- **Recipe:** Interweave each clone after its original; set the clone's random pointer through `original.Random.Next`, then detach the original and clone lists.
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, visited-mark, list-advance, fast-slow-pointer, dummy-node

## The turn (five words)
**Copy hangs right after original**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-copy-list-with-random-pointer",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Dim chain workshop with two detached complete four-node chains and a random-index card.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "h",
    "action": "H checks the original and copied 7→13→11→10 rows, with no cross-row link.",
    "face": "measured double-take: brows up, mouth closed, head and chest turned to the self-tying cord, chin lifted, one hand paused mid-clip, weight back."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Original values [7,13,11,10], random indices [null,0,3,2]. A detached copy has the same four values and internal pointer pattern.",
  "modifiers": [],
  "props": [],
  "turn": "Copy hangs right after original",
  "oddity": "the copy link in his hands sprouts a cord that snakes along the chain and ties itself to the link just after its original's cord-end.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight on the live link and its cords, the far chain fading into dimness, still dusty air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "a hash map from original to copy — works, but spends the memory the interleaving avoids.",
  "probe": {
    "room": "the workshop with detached ORIGINAL and COPY four-node chains",
    "who": "H pointing at the cloned chain",
    "impossible": "all four copy links separating cleanly while retaining their random-index map",
    "means": "three passes: hang a copy after each original; copy.random = original.random.next; then unweave the two chains"
  },
  "notes": "The published problem and primary Go, Python, and Java ports all use the three-pass interweave method with O(1) extra space. A separate identity-map clone is intentionally offered as an alternative approach; it is not the primary method. Both images show the exact four-node published example and a detached copy."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_284 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Dim chain workshop with two detached complete four-node chains and a random-index card.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:re-link performed by H] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — H checks the original and copied 7→13→11→10 rows, with no cross-row link.; measured double-take: brows up, mouth closed, head and chest turned to the self-tying cord, chin lifted, one hand paused mid-clip, weight back.

[DATA] Original values [7,13,11,10], random indices [null,0,3,2]. A detached copy has the same four values and internal pointer pattern.

[ODDITY] the copy link in his hands sprouts a cord that snakes along the chain and ties itself to the link just after its original's cord-end.

[TONE] quiet suspense, medium: one pool of lamplight on the live link and its cords, the far chain fading into dimness, still dusty air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (a hash map from original to copy — works, but spends the memory the interleaving avoids.)
```

## Recall probe (§15)
1. **Which room?** the workshop with detached ORIGINAL and COPY four-node chains
2. **Who is in it, doing what?** H pointing at the cloned chain
3. **What is impossible?** all four copy links separating cleanly while retaining their random-index map
4. **What does it mean?** three passes: hang a copy after each original; copy.random = original.random.next; then unweave the two chains

## Encoder notes
The published problem and primary Go, Python, and Java ports all use the three-pass interweave method with O(1) extra space. A separate identity-map clone is intentionally offered as an alternative approach; it is not the primary method. Both images show the exact four-node published example and a detached copy.
