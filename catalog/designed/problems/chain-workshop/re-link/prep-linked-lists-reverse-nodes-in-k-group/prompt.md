# Reverse Nodes in k-Group — memory room

> Medium · Linked Lists / Linked lists · pattern: Iterative Group Reversal · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-reverse-nodes-in-k-group/` · legacy plate: `memory-scenes/problems/linked-lists/reverse-nodes-in-k-group.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a linked list and an integer k ≥ 1, reverse the nodes of each complete group of k consecutive nodes by relinking them (node values stay unchanged), leave a final group of fewer than k nodes in its original order, and return the new head.
- **Idea:** Use a dummy head to reverse each complete group, reconnect both boundaries, and leave a short tail untouched.
- **Recipe:** find the kth node; reverse the complete group; reconnect the previous tail and next group; stop when fewer than k nodes remain
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance, dummy-node, reverse-links

## The turn (five words)
**fewer than k stays put**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-reverse-nodes-in-k-group",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Brick chain workshop with exact five-node input and two-pair reversal board.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "ness",
    "action": "Ness reverses the first two full pairs as the final node 5 remains unchanged.",
    "face": "live-link calm: brows level, lids relaxed, closed-mouth smile, curls back, steady hands on the live link, unhurried shoulders, weight even"
  },
  "support": [],
  "cast": [
    "ness",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the chain's tail, up on her toes, body twisted toward the lone link on its own hook",
    "face": "shock: O-mouth, round eyes, whole body twisted toward the link that hooked itself up and will not turn"
  },
  "null_marker": null,
  "data": "Input [1,2,3,4,5], k=2; reverse [1,2] and [3,4], leave [5]; result [2,1,4,3,5].",
  "modifiers": [
    {
      "name": "reversal",
      "where": "each finished group behind her hands a turned-about row, clips pointing the other way"
    }
  ],
  "props": [],
  "turn": "fewer than k stays put",
  "oddity": "the lone fifth link, too few for a group, has hooked itself to the ceiling by its clip and hangs the right way round, refusing to turn",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight over the live group from a lamp hung deep on the beam, long shadows down the brick, still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "reverse the whole list and then try to cut it into groups — or reverse a trailing group shorter than k.",
  "probe": {
    "room": "brick workshop with input 1→2→3→4→5 and result 2→1→4→3→5",
    "who": "Ness re-clipping a full two-node group while Tya watches",
    "impossible": "two pairs reversing while the short final group remains in place",
    "means": "dummy before head; count k ahead or stop; reverse the group; reconnect the previous tail to the new head and move on"
  },
  "notes": "Both views show the published k=2 example and preserve leftover node 5. Only full groups reverse."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_369 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick chain workshop with exact five-node input and two-pair reversal board.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by NESS] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Ness reverses the first two full pairs as the final node 5 remains unchanged.; live-link calm: brows level, lids relaxed, closed-mouth smile, curls back, steady hands on the live link, unhurried shoulders, weight even

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the chain's tail, up on her toes, body twisted toward the lone link on its own hook; shock: O-mouth, round eyes, whole body twisted toward the link that hooked itself up and will not turn

[MODIFIERS] reversal: each finished group behind her hands a turned-about row, clips pointing the other way

[DATA] Input [1,2,3,4,5], k=2; reverse [1,2] and [3,4], leave [5]; result [2,1,4,3,5].

[ODDITY] the lone fifth link, too few for a group, has hooked itself to the ceiling by its clip and hangs the right way round, refusing to turn

[TONE] quiet suspense, medium: one pool of lamplight over the live group from a lamp hung deep on the beam, long shadows down the brick, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (reverse the whole list and then try to cut it into groups — or reverse a trailing group shorter than k.)
```

## Recall probe (§15)
1. **Which room?** brick workshop with input 1→2→3→4→5 and result 2→1→4→3→5
2. **Who is in it, doing what?** Ness re-clipping a full two-node group while Tya watches
3. **What is impossible?** two pairs reversing while the short final group remains in place
4. **What does it mean?** dummy before head; count k ahead or stop; reverse the group; reconnect the previous tail to the new head and move on

## Encoder notes
Both views show the published k=2 example and preserve leftover node 5. Only full groups reverse.
