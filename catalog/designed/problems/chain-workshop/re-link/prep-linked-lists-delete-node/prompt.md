# Delete node — memory room

> Easy · Linked Lists / Linked lists · pattern: Copy next then delete · O(1)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-delete-node/` · legacy plate: `memory-scenes/problems/linked-lists/delete-node.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given only a reference to a node of a singly linked list that is not the tail (in the samples, the node at 0-based index target), delete it in place without access to the head; afterwards the list must read as before with exactly that node's value removed.
- **Idea:** Steal the next node's value, then skip over it.
- **Recipe:** node.Val=next.Val; node.Next=next.Next
- **Tags:** linked-list · **Shared code:** node-struct, list-advance

## The turn (five words)
**Become your successor, skip it**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-delete-node",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Warm chain workshop with exact INPUT and RESULT linked-list rows beside Leo on a stool.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "leo",
    "action": "Leo points at the successor value 1 copied into the marked node 5 before bypassing the successor.",
    "face": "caught thinking: brows up, mouth flattened, head and shoulders tipped toward the swelling link under his hands, weight rocked back on the stool."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "INPUT [4,5,1,9], target index 1 (value 5). Copy successor value 1 and bypass that successor; RESULT [4,1,9].",
  "modifiers": [],
  "props": [],
  "turn": "Become your successor, skip it",
  "oddity": "the link under his hands swells to the size of the link beneath it, which fades to a hollow outline as his clip reaches past.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash, sleeves rolled, a brighter patch on the stool, calm still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "walk from the head to find the previous link — you were never handed the head.",
  "probe": {
    "room": "the workshop with exact input 4→5→1→9 and result 4→1→9",
    "who": "Leo on a stool pointing at the copied successor value",
    "impossible": "the held link swelling to its successor's size as the successor fades hollow",
    "means": "node.val = node.next.val; node.next = node.next.next — O(1), no head needed"
  },
  "notes": "Published example deletes the node at index 1 without head access; both views show exact input and output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_256 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm chain workshop with exact INPUT and RESULT linked-list rows beside Leo on a stool.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by LEO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Leo points at the successor value 1 copied into the marked node 5 before bypassing the successor.; caught thinking: brows up, mouth flattened, head and shoulders tipped toward the swelling link under his hands, weight rocked back on the stool.

[DATA] INPUT [4,5,1,9], target index 1 (value 5). Copy successor value 1 and bypass that successor; RESULT [4,1,9].

[ODDITY] the link under his hands swells to the size of the link beneath it, which fades to a hollow outline as his clip reaches past.

[TONE] steady craft, medium: warm even wash, sleeves rolled, a brighter patch on the stool, calm still air.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (walk from the head to find the previous link — you were never handed the head.)
```

## Recall probe (§15)
1. **Which room?** the workshop with exact input 4→5→1→9 and result 4→1→9
2. **Who is in it, doing what?** Leo on a stool pointing at the copied successor value
3. **What is impossible?** the held link swelling to its successor's size as the successor fades hollow
4. **What does it mean?** node.val = node.next.val; node.next = node.next.next — O(1), no head needed

## Encoder notes
Published example deletes the node at index 1 without head access; both views show exact input and output.
