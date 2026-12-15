# Reverse linked list — memory room

> Easy · Linked Lists / Linked lists · pattern: Iterative reverse · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-reverse-linked-list/` · legacy plate: `memory-scenes/problems/linked-lists/reverse-linked-list-drill.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, reverse the list in place and return its new head (the old tail).
- **Idea:** Flip each Next to point back at prev as you walk.
- **Recipe:** next=head.Next; head.Next=prev; prev=head; head=next
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, fast-slow-pointer, reverse-links

## The turn (five words)
**hold next before you flip**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-reverse-linked-list",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Warm timber chain workshop with five-node input and reversed output boards beside Leo on a stool.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "leo",
    "action": "Leo saves next and turns the current chain link toward prev between the exact input and reversed boards.",
    "face": "caught thinking: brows up, mouth flattened, head and shoulders tipped toward the floating chain, weight rocked back, hands still on the live link"
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input [1,2,3,4,5] → reversed [5,4,3,2,1]; return prev at old tail 5.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the links behind him re-clipped to point the other way, the row turned about, standing still"
    }
  ],
  "props": [
    {
      "id": "carabiner-saved-next",
      "where": "a plain snap-hook on a short wrist cord clipped to the link just ahead of the live link"
    },
    {
      "id": "cross-empty-slot",
      "where": "the chain's first link, already turned, its clip hanging open toward nothing — prev began as None"
    }
  ],
  "turn": "hold next before you flip",
  "oddity": "the whole rest of the chain ahead floats level off his wrist cord like a kite line, every ceiling hook ahead standing empty",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm door-side wash in one shaft through the narrow window onto the live link, rolled sleeves, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "flip the pointer before saving next, so the rest of the list is lost at the first link.",
  "probe": {
    "room": "workshop with 1→2→3→4→5 input and 5→4→3→2→1 result",
    "who": "Leo on a stool with prev, curr, and next pointer tags",
    "impossible": "the rest of the chain floating level off his wrist cord, the hooks ahead empty",
    "means": "nxt = head.next; head.next = prev; prev = head; head = nxt"
  },
  "notes": "Published example contains five nodes, not four. Both views show all five values in exact reversed order."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`carabiner-saved-next`](../../../../assets/props/carabiner-saved-next/prompt.md) — save next before rewiring
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_312 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm timber chain workshop with five-node input and reversed output boards beside Leo on a stool.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by LEO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Leo saves next and turns the current chain link toward prev between the exact input and reversed boards.; caught thinking: brows up, mouth flattened, head and shoulders tipped toward the floating chain, weight rocked back, hands still on the live link

[MODIFIERS] reversal: the links behind him re-clipped to point the other way, the row turned about, standing still · carabiner-saved-next: a plain snap-hook on a short wrist cord clipped to the link just ahead of the live link · cross-empty-slot: the chain's first link, already turned, its clip hanging open toward nothing — prev began as None

[DATA] Input [1,2,3,4,5] → reversed [5,4,3,2,1]; return prev at old tail 5.

[ODDITY] the whole rest of the chain ahead floats level off his wrist cord like a kite line, every ceiling hook ahead standing empty

[TONE] steady craft, medium: warm door-side wash in one shaft through the narrow window onto the live link, rolled sleeves, still air.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (flip the pointer before saving next, so the rest of the list is lost at the first link.)
```

## Recall probe (§15)
1. **Which room?** workshop with 1→2→3→4→5 input and 5→4→3→2→1 result
2. **Who is in it, doing what?** Leo on a stool with prev, curr, and next pointer tags
3. **What is impossible?** the rest of the chain floating level off his wrist cord, the hooks ahead empty
4. **What does it mean?** nxt = head.next; head.next = prev; prev = head; head = nxt

## Encoder notes
Published example contains five nodes, not four. Both views show all five values in exact reversed order.
