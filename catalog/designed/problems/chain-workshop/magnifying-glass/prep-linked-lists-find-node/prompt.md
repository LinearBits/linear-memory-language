# Find node — memory room

> Easy · Linked Lists / Linked lists · pattern: Linear scan · O(n)
> Folder: `problems/chain-workshop/magnifying-glass/prep-linked-lists-find-node/` · legacy plate: `memory-scenes/problems/linked-lists/find-node.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list and a value val, return the first node whose value equals val (the node itself, so the list reads on from it), or null if no node matches.
- **Idea:** Walk the list until a node's value matches.
- **Recipe:** while head: head.Val==val? else head=head.Next
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance

## The turn (five words)
**Walk until it matches; stop**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-find-node",
  "setting": "chain-workshop",
  "kit": "magnifying-glass",
  "settingLine": "Warm chain workshop with one exact five-node hanging chain and Quest using a magnifying glass.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest magnifies the third node value 4 while the board identifies target 4 at zero-based index 2.",
    "face": "flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the link filling the lens, weight forward."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Values [3,1,4,1,5], find 4; return node[2] with value 4.",
  "modifiers": [],
  "props": [],
  "turn": "Walk until it matches; stop",
  "oddity": "the target link has lifted off the floor and clipped itself onto the matched link under the lens; the links below hang detached, from nothing.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even workshop wash, a soft brighter patch where the lens hovers, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "workshop with exactly five linked nodes 3→1→4→1→5",
    "who": "Quest magnifying the third node value 4",
    "impossible": "the matching third node glowing when target 4 is found",
    "means": "while head: if head.val == val return head; head = head.next; return None"
  },
  "notes": "Re-review corrected prior approved cue: it had a four-node 3,1,4,2 chain. Both new views show published five-node [3,1,4,1,5] and node[2]=4."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_225 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm chain workshop with one exact five-node hanging chain and Quest using a magnifying glass.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest magnifies the third node value 4 while the board identifies target 4 at zero-based index 2.; flustered scramble: knees bent, arms juggling lens and brush, mouth open, eyes and goggles turned to the link filling the lens, weight forward.

[DATA] Values [3,1,4,1,5], find 4; return node[2] with value 4.

[ODDITY] the target link has lifted off the floor and clipped itself onto the matched link under the lens; the links below hang detached, from nothing.

[TONE] steady craft, subtle: warm even workshop wash, a soft brighter patch where the lens hovers, still air.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** workshop with exactly five linked nodes 3→1→4→1→5
2. **Who is in it, doing what?** Quest magnifying the third node value 4
3. **What is impossible?** the matching third node glowing when target 4 is found
4. **What does it mean?** while head: if head.val == val return head; head = head.next; return None

## Encoder notes
Re-review corrected prior approved cue: it had a four-node 3,1,4,2 chain. Both new views show published five-node [3,1,4,1,5] and node[2]=4.
