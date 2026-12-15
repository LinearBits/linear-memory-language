# Delete every Kth node in DLL — memory room

> Medium · Linked Lists / Linked lists · pattern: DLL walk delete · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-delete-every-kth-node-in-dll/` · legacy plate: `memory-scenes/problems/linked-lists/delete-every-kth-node-in-dll.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a doubly linked list and an integer k, delete every k-th node (positions k, 2k, 3k and so on, counted from the head in the original list), keep every surviving prev and next link consistent, and return the new head; the list is returned unchanged when k ≤ 0 or k exceeds its length.
- **Idea:** Walk counting; every kth node gets unlinked on both sides.
- **Recipe:** step==k -> prev.Next=next, next.Prev=prev, reset step
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance

## The turn (five words)
**Unclip both sides; neighbours rejoin**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-delete-every-kth-node-in-dll",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Chain workshop with an exact six-node doubly linked input and three-node survivor board.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "bruno",
    "action": "Bruno holds a removed link while the board marks every second input node 2, 4, and 6 for deletion.",
    "face": "protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the neighbour links snapping shut across the gap."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "INPUT [1,2,3,4,5,6], k=2. Delete original positions 2,4,6; RESULT [1,3,5] with both forward and backward links.",
  "modifiers": [],
  "props": [],
  "turn": "Unclip both sides; neighbours rejoin",
  "oddity": "before the freed link has left his hands, the links above and below it stretch toward each other and clip together across the gap unaided.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "bright flat overhead wash, mid-snap energy, chain dust kicked up, Bruno the one startled figure",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "relink prev.next and forget next.prev — half a deletion; the backward walk still finds the ghost.",
  "probe": {
    "room": "chain workshop with six input nodes and three bidirectional survivor nodes",
    "who": "Bruno holding a removed link beside the complete board",
    "impossible": "the neighboring links reconnecting around each even-positioned deletion",
    "means": "walk counting; at step k: prev.next = next, next.prev = prev, reset the count, continue from next"
  },
  "notes": "Published example k=2, not k=3. Both views show all six input values and the bidirectional [1,3,5] result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_254 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with an exact six-node doubly linked input and three-node survivor board.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by BRUNO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Bruno holds a removed link while the board marks every second input node 2, 4, and 6 for deletion.; protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the neighbour links snapping shut across the gap.

[DATA] INPUT [1,2,3,4,5,6], k=2. Delete original positions 2,4,6; RESULT [1,3,5] with both forward and backward links.

[ODDITY] before the freed link has left his hands, the links above and below it stretch toward each other and clip together across the gap unaided.

[TONE] comic chaos, theatrical: bright flat overhead wash, mid-snap energy, chain dust kicked up, Bruno the one startled figure.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (relink prev.next and forget next.prev — half a deletion; the backward walk still finds the ghost.)
```

## Recall probe (§15)
1. **Which room?** chain workshop with six input nodes and three bidirectional survivor nodes
2. **Who is in it, doing what?** Bruno holding a removed link beside the complete board
3. **What is impossible?** the neighboring links reconnecting around each even-positioned deletion
4. **What does it mean?** walk counting; at step k: prev.next = next, next.prev = prev, reset the count, continue from next

## Encoder notes
Published example k=2, not k=3. Both views show all six input values and the bidirectional [1,3,5] result.
