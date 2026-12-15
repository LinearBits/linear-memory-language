# Find intersection of two lists — memory room

> Medium · Linked Lists / Linked lists · pattern: Two pointers reset · O(n)
> Folder: `problems/chain-workshop/two-windows/prep-linked-lists-find-intersection-of-two-lists/` · legacy plate: `memory-scenes/problems/linked-lists/find-intersection-of-two-lists.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the heads of two singly linked lists, return the node where they merge (the first node reachable from both heads), or null if they share no node. In the samples, list A is prefixA followed by shared and list B is prefixB followed by the same physical shared tail.
- **Idea:** Each pointer hops to the other list's head; they meet at the junction.
- **Recipe:** pa: a then b, pb: b then a, until pa==pb
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, visited-mark

## The turn (five words)
**Swap heads; the lengths equalize**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-find-intersection-of-two-lists",
  "setting": "chain-workshop",
  "kit": "two-windows",
  "settingLine": "Warm chain workshop with two labeled branches converging into one shared 8→4→5 tail.",
  "anchor": {
    "owner": null,
    "beacon": "two-windows",
    "performer": null,
    "action": "A and B branch badges trace to the same physical node 8 before one shared tail continues.",
    "face": "furniture — no performer face; the frames read by silhouette, one link wide each, no hand on either."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut in hand, body snapped toward the stretching wall shadow",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the stretching shadow, donut forgotten, weight back"
  },
  "null_marker": null,
  "data": "A prefix [3,7], B prefix [9], and one shared tail [8,4,5]. The first shared node is 8.",
  "modifiers": [],
  "props": [],
  "turn": "Swap heads; the lengths equalize",
  "oddity": "the frame at the tail's open clip hangs mid-air, hopping toward the long chain's hook; the short chain's wall shadow stretches to the long chain's length.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden late-afternoon wash through a high window, dust motes, the weld point brightest",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "compare every link of one chain against every link of the other — quadratic, when two equal-length walks meet on their own.",
  "probe": {
    "room": "the workshop with a Y-shaped six-node diagram and one shared tail",
    "who": "Ben holding a donut beside the convergence",
    "impossible": "the two unequal paths arriving at the same glowing node 8",
    "means": "pa walks a then b, pb walks b then a; after a+b steps each they meet at the weld, or both reach the open end together"
  },
  "notes": "Published example has A=[3,7], B=[9], one shared tail [8,4,5], and intersection at 8. Both views show one physical tail, not duplicated value-only matches."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`two-windows`](../../../../assets/beacons/two-windows/prompt.md) (furniture)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_304 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm chain workshop with two labeled branches converging into one shared 8→4→5 tail.

[BEACON:two-windows] two glassless one-tile-wide wooden frames, one standing on each of two parallel tile rails, untouched tiles around them, no hand on either — A and B branch badges trace to the same physical node 8 before one shared tail continues.; furniture — no performer face; the frames read by silhouette, one link wide each, no hand on either.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut in hand, body snapped toward the stretching wall shadow; wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the stretching shadow, donut forgotten, weight back

[DATA] A prefix [3,7], B prefix [9], and one shared tail [8,4,5]. The first shared node is 8.

[ODDITY] the frame at the tail's open clip hangs mid-air, hopping toward the long chain's hook; the short chain's wall shadow stretches to the long chain's length.

[TONE] warm triumph, medium: golden late-afternoon wash through a high window, dust motes, the weld point brightest. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (compare every link of one chain against every link of the other — quadratic, when two equal-length walks meet on their own.)
```

## Recall probe (§15)
1. **Which room?** the workshop with a Y-shaped six-node diagram and one shared tail
2. **Who is in it, doing what?** Ben holding a donut beside the convergence
3. **What is impossible?** the two unequal paths arriving at the same glowing node 8
4. **What does it mean?** pa walks a then b, pb walks b then a; after a+b steps each they meet at the weld, or both reach the open end together

## Encoder notes
Published example has A=[3,7], B=[9], one shared tail [8,4,5], and intersection at 8. Both views show one physical tail, not duplicated value-only matches.
