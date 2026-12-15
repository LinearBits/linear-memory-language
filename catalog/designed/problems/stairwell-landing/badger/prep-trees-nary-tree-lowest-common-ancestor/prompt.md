# Find lowest common ancestor — memory room

> Medium · Trees / Trees · pattern: N-ary tree LCA post-order · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-nary-tree-lowest-common-ancestor/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-lowest-common-ancestor.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of an N-ary tree and two nodes a and b that are both in it, return their lowest common ancestor: the deepest node that has both a and b as descendants, where a node counts as a descendant of itself.
- **Idea:** A target answers with itself; otherwise the node where two different children each return a hit is the LCA.
- **Recipe:** target -> return it at once; else count child hits: >=2 -> this node; ==1 -> propagate that hit
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**two children report; stop here**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-lowest-common-ancestor",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Bright marble stairwell with a nine-node tree board highlighting target siblings 7 and 4.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger points to node 2 where branches from 7 and 4 meet.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "Standing full height on the landing above, boot on its first step, palm flat on that landing's rail, a flight rising over his head",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "bruno",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "Mid-depth beside the slack flights at the well's edge, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the two clipped-on flights."
  },
  "null_marker": null,
  "data": "Binary-indexed sample [3,5,1,6,2,0,8,null,null,7,4]: 7 and 4 share parent 2, so LCA=2.",
  "modifiers": [],
  "props": [],
  "turn": "two children report; stop here",
  "oddity": "Two of the many child flights have risen out of the well and clipped themselves onto Badger's landing; the rest hang slack, unmoving.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even daylight from the doorway behind the viewer, the slack flights swinging in flat shadow under the landing.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Return the first hit found on the way down — an ancestor only qualifies when two different children each report one.",
  "probe": {
    "room": "marble stairwell with a nine-node ancestor board",
    "who": "a miner badger on the landing, two of many child flights trenched below",
    "impossible": "two target branches light up at their lowest shared parent 2",
    "means": "post-order; count the children that return a hit — two hits means this node is the LCA"
  },
  "notes": "Both views inspected full-size against Example 1. Nine exact values, eight edges, and LCA(7,4)=2."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_310 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bright marble stairwell with a nine-node tree board highlighting target siblings 7 and 4.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger points to node 2 where branches from 7 and 4 meet.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — Mid-depth beside the slack flights at the well's edge, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the two clipped-on flights.

[DATA] Binary-indexed sample [3,5,1,6,2,0,8,null,null,7,4]: 7 and 4 share parent 2, so LCA=2.

[ODDITY] Two of the many child flights have risen out of the well and clipped themselves onto Badger's landing; the rest hang slack, unmoving.

[TONE] comic chaos, theatrical: Bright even daylight from the doorway behind the viewer, the slack flights swinging in flat shadow under the landing. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Return the first hit found on the way down — an ancestor only qualifies when two different children each report one.)
```

## Recall probe (§15)
1. **Which room?** marble stairwell with a nine-node ancestor board
2. **Who is in it, doing what?** a miner badger on the landing, two of many child flights trenched below
3. **What is impossible?** two target branches light up at their lowest shared parent 2
4. **What does it mean?** post-order; count the children that return a hit — two hits means this node is the LCA

## Encoder notes
Both views inspected full-size against Example 1. Nine exact values, eight edges, and LCA(7,4)=2.
