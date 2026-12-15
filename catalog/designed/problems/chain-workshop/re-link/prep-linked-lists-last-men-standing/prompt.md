# Last men standing — memory room

> Medium · Linked Lists / Linked lists · pattern: Josephus simulation · O(n·k)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-last-men-standing/` · legacy plate: `memory-scenes/problems/linked-lists/last-men-standing.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n people standing in a circle, numbered 1 to n, and an integer k, start counting at person 1, remove the person counted k, and continue counting from the next person, repeating until one person remains; return that person's number.
- **Idea:** Stand in a circle; skip k-1, drop the kth, repeat to the survivor.
- **Recipe:** advance k-1 steps; cur.Next=cur.Next.Next
- **Tags:** linked-list, simulation · **Shared code:** node-struct, list-advance, fast-slow-pointer

## The turn (five words)
**the count wraps the ring**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-last-men-standing",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Chain workshop with five numbered links forming one circular elimination ring.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "bruno",
    "action": "Bruno marks every second live link for removal as the elimination ledger reads 2,4,1,5.",
    "face": "live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the live link, unhurried shoulders, weight even on wide feet"
  },
  "support": [],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the dropped link, up on her toes, body twisted toward the hookless ring turning overhead",
    "face": "shock: O-mouth, round eyes, whole body twisted toward the hookless turning ring, hands half-raised"
  },
  "null_marker": null,
  "data": "n=5, k=2. Start 1→2→3→4→5→1; eliminate 2, then 4, then 1, then 5; return surviving node 3.",
  "modifiers": [],
  "props": [
    {
      "id": "list-link-size-sorted",
      "where": "link size is the seat number, one to four around the ring"
    }
  ],
  "turn": "the count wraps the ring",
  "oddity": "the ring hangs from no hook at all, turning level in midair by itself so the next link to count swings round into his hands",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "warm wash raking in from beside the door, dust kicked up off the planks, tin walls bouncing light, one startled witness",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n*k)"
  },
  "trap": "simulate in an array and pop the kth each round — every pop shifts the rest and the wraparound index math goes wrong.",
  "probe": {
    "room": "workshop with a five-seat circle and an elimination ledger",
    "who": "Bruno removing every second live link",
    "impossible": "the ring reconnecting after each deletion until only 3 remains",
    "means": "circular list: advance k-1, cur.next = cur.next.next, repeat around the ring until one link remains"
  },
  "notes": "Published example n=5,k=2 yields survivor 3. Both views show five original seats, elimination order [2,4,1,5], and sole survivor 3."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`list-link-size-sorted`](../../../../assets/props/list-link-size-sorted/prompt.md) — list values; sorted lists; merge by the smaller head
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_347 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with five numbered links forming one circular elimination ring.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by BRUNO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Bruno marks every second live link for removal as the elimination ledger reads 2,4,1,5.; live-link calm: brows level, lids relaxed, closed-mouth smile, steady hands on the live link, unhurried shoulders, weight even on wide feet

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the dropped link, up on her toes, body twisted toward the hookless ring turning overhead; shock: O-mouth, round eyes, whole body twisted toward the hookless turning ring, hands half-raised

[MODIFIERS] list-link-size-sorted: link size is the seat number, one to four around the ring

[DATA] n=5, k=2. Start 1→2→3→4→5→1; eliminate 2, then 4, then 1, then 5; return surviving node 3.

[ODDITY] the ring hangs from no hook at all, turning level in midair by itself so the next link to count swings round into his hands

[TONE] comic chaos, theatrical: warm wash raking in from beside the door, dust kicked up off the planks, tin walls bouncing light, one startled witness. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (simulate in an array and pop the kth each round — every pop shifts the rest and the wraparound index math goes wrong.)
```

## Recall probe (§15)
1. **Which room?** workshop with a five-seat circle and an elimination ledger
2. **Who is in it, doing what?** Bruno removing every second live link
3. **What is impossible?** the ring reconnecting after each deletion until only 3 remains
4. **What does it mean?** circular list: advance k-1, cur.next = cur.next.next, repeat around the ring until one link remains

## Encoder notes
Published example n=5,k=2 yields survivor 3. Both views show five original seats, elimination order [2,4,1,5], and sole survivor 3.
