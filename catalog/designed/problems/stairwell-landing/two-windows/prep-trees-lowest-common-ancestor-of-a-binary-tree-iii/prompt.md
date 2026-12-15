# Lowest Common Ancestor of a Binary Tree III — memory room

> Medium · Trees / Trees · pattern: Two Pointers (linked-list intersection trick) · O(h)
> Folder: `problems/stairwell-landing/two-windows/prep-trees-lowest-common-ancestor-of-a-binary-tree-iii/` · legacy plate: `memory-scenes/problems/trees/prep-trees-lowest-common-ancestor-of-a-binary-tree-iii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two distinct nodes p and q of a binary tree whose nodes also carry parent pointers (the root is not passed in), return their lowest common ancestor: the deepest node that has both p and q in its subtree (a node is in its own subtree). The tests list the tree in level order and name p and q by their unique values.
- **Idea:** Same trick as "intersection of two linked lists": two pointers `a` and `b` start at `p` and `q`.
- **Recipe:** Same trick as "intersection of two linked lists": two pointers `a` and `b` start at `p` and `q`; When one reaches `nil`, redirect it to the other's start
- **Tags:** tree, linked-list · **Shared code:** guard-empty, node-struct

## The turn (five words)
**swap starts; the depths equalize**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-lowest-common-ancestor-of-a-binary-tree-iii",
  "setting": "stairwell-landing",
  "kit": "two-windows",
  "settingLine": "Narrow tower stairwell with nine-node tree and twin ancestor paths.",
  "anchor": {
    "owner": null,
    "beacon": "two-windows",
    "performer": null,
    "action": "Two pointer markers climb from 7 and 8 to their first shared ancestor 3.",
    "face": "Furniture beacon — no performer face; both frames stand square on their rails, nobody within arm's reach of either upright."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "Standing full height on the middle landing, boot on its first step, palm flat on that landing's rail, a flight above his head and one below his feet",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "Two paces inside on the side wall at the plate's near edge, chains clipped at his belt, both hands free",
    "face": "Wince — shoulders up, teeth showing, head turned to the rail curving over into its twin, flinching lean-back."
  },
  "null_marker": null,
  "data": "Tree [3,5,1,6,2,0,8,null,null,7,4], p=7, q=8 → LCA 3.",
  "modifiers": [],
  "props": [],
  "turn": "swap starts; the depths equalize",
  "oddity": "Each frame reaching its rail's top cap is carried on: the rail curves over and becomes the other rail, one endless double climb.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even cool daylight from the doorway behind the viewer, both handrails catching one long highlight up the well.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(h)"
  },
  "trap": "Dump one node's ancestors into a set and walk the other up — extra space for what two swapping walkers do free.",
  "probe": {
    "room": "tower well with nine-node tree and blue/orange ancestor rails",
    "who": "nobody at the frames — one one-tile frame riding each rail",
    "impossible": "the two upward pointer routes meeting at green root 3",
    "means": "climb parents from p and q; on nil jump to the other's start; they meet at the LCA"
  },
  "notes": "Both views show exact targets 7 and 8 and the full published tree. The old stair labels depicted a different p/q pair."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor beacon: [`two-windows`](../../../../assets/beacons/two-windows/prompt.md) (furniture)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_298 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow tower stairwell with nine-node tree and twin ancestor paths.

[BEACON:two-windows] two glassless one-tile-wide wooden frames, one standing on each of two parallel tile rails, untouched tiles around them, no hand on either — Two pointer markers climb from 7 and 8 to their first shared ancestor 3.; Furniture beacon — no performer face; both frames stand square on their rails, nobody within arm's reach of either upright.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — Two paces inside on the side wall at the plate's near edge, chains clipped at his belt, both hands free; Wince — shoulders up, teeth showing, head turned to the rail curving over into its twin, flinching lean-back.

[DATA] Tree [3,5,1,6,2,0,8,null,null,7,4], p=7, q=8 → LCA 3.

[ODDITY] Each frame reaching its rail's top cap is carried on: the rail curves over and becomes the other rail, one endless double climb.

[TONE] steady craft, subtle: Even cool daylight from the doorway behind the viewer, both handrails catching one long highlight up the well. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Dump one node's ancestors into a set and walk the other up — extra space for what two swapping walkers do free.)
```

## Recall probe (§15)
1. **Which room?** tower well with nine-node tree and blue/orange ancestor rails
2. **Who is in it, doing what?** nobody at the frames — one one-tile frame riding each rail
3. **What is impossible?** the two upward pointer routes meeting at green root 3
4. **What does it mean?** climb parents from p and q; on nil jump to the other's start; they meet at the LCA

## Encoder notes
Both views show exact targets 7 and 8 and the full published tree. The old stair labels depicted a different p/q pair.
