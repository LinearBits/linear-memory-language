# Reverse linked list — memory room

> Easy · Linked Lists / Rewiring · pattern: In-place pointer reversal · O(n)
> Folder: `problems/chain-workshop/re-link/reverse-linked-list/` · legacy plate: `memory-scenes/problems/linked-lists/reverse-linked-list.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, reverse the list in place and return its new head (null when the list is empty).
- **Idea:** Maintain previous as the fully reversed prefix and current as the first node of the unprocessed suffix.
- **Recipe:** save next; point current to previous; advance previous and current; return the old tail
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, fast-slow-pointer, reverse-links

## The turn (five words)
**old tail becomes the head**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "reverse-linked-list",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Sunlit chain workshop with five-node input and reversed output boards beside Tya on a rolling ladder.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "tya",
    "action": "Tya clips each link backward while the input and output boards show exact five-node reversal.",
    "face": "live-link calm: brows level, lids relaxed, closed-mouth smile, ponytail still, steady hands on the live link, unhurried shoulders, weight even"
  },
  "support": [],
  "cast": [
    "tya",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut in hand, chest snapped toward the tail link gliding along the beam",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the gliding tail link, weight back, donut forgotten"
  },
  "null_marker": null,
  "data": "Input [1,2,3,4,5]; reverse in place to [5,4,3,2,1] and return prev.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the three links behind her re-clipped to point back, the row turned about, standing still"
    }
  ],
  "props": [
    {
      "id": "carabiner-saved-next",
      "where": "a plain snap-hook on a short wrist cord clipped to the link just ahead of the live link"
    },
    {
      "id": "cross-empty-slot",
      "where": "the old head's clip, first to be turned, hanging open toward nothing — previous began as None"
    }
  ],
  "turn": "old tail becomes the head",
  "oddity": "the old tail link has unhooked itself and glides along the beam toward her hands to become the head, the old head's clip swinging open",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden wash from beside the door through the tall windows, dust motes, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "collect the values into an array and rebuild the list — O(n) extra space where three pointers do it in place.",
  "probe": {
    "room": "sunlit workshop with 1→2→3→4→5 input and 5→4→3→2→1 output",
    "who": "Tya on the ladder reversing links as Ben watches",
    "impossible": "the old tail link unhooking itself and gliding along the beam to become the head",
    "means": "save next, point current at previous, advance both; return previous — the old tail"
  },
  "notes": "Both views show exact five-node input and reverse result, with no omitted intermediate value."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`carabiner-saved-next`](../../../../assets/props/carabiner-saved-next/prompt.md) — save next before rewiring
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_396 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit chain workshop with five-node input and reversed output boards beside Tya on a rolling ladder.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by TYA] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Tya clips each link backward while the input and output boards show exact five-node reversal.; live-link calm: brows level, lids relaxed, closed-mouth smile, ponytail still, steady hands on the live link, unhurried shoulders, weight even

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut in hand, chest snapped toward the tail link gliding along the beam; wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the gliding tail link, weight back, donut forgotten

[MODIFIERS] reversal: the three links behind her re-clipped to point back, the row turned about, standing still · carabiner-saved-next: a plain snap-hook on a short wrist cord clipped to the link just ahead of the live link · cross-empty-slot: the old head's clip, first to be turned, hanging open toward nothing — previous began as None

[DATA] Input [1,2,3,4,5]; reverse in place to [5,4,3,2,1] and return prev.

[ODDITY] the old tail link has unhooked itself and glides along the beam toward her hands to become the head, the old head's clip swinging open

[TONE] warm triumph, medium: golden wash from beside the door through the tall windows, dust motes, lifted chins. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (collect the values into an array and rebuild the list — O(n) extra space where three pointers do it in place.)
```

## Recall probe (§15)
1. **Which room?** sunlit workshop with 1→2→3→4→5 input and 5→4→3→2→1 output
2. **Who is in it, doing what?** Tya on the ladder reversing links as Ben watches
3. **What is impossible?** the old tail link unhooking itself and gliding along the beam to become the head
4. **What does it mean?** save next, point current at previous, advance both; return previous — the old tail

## Encoder notes
Both views show exact five-node input and reverse result, with no omitted intermediate value.
