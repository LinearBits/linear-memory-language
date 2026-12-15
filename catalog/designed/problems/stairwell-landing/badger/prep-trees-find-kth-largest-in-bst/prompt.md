# Find Kth largest in BST — memory room

> Medium · Trees / Trees · pattern: Reverse inorder · O(h+k)
> Folder: `problems/stairwell-landing/badger/prep-trees-find-kth-largest-in-bst/` · legacy plate: `memory-scenes/problems/trees/prep-trees-find-kth-largest-in-bst.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary search tree with distinct values and an integer k with 1 ≤ k ≤ the number of nodes, return the kth largest value in the tree.
- **Idea:** Right-node-left visit lists values descending; stop at the kth.
- **Recipe:** dfs right; stop if k==0; k--; k==0 -> ans; dfs left
- **Tags:** tree · **Shared code:** guard-empty, node-struct

## The turn (five words)
**Right first, count down k**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-find-kth-largest-in-bst",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm stairwell with an exact seven-node BST board and second-largest result.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger visits 9 first, then 8 second, and stops the reverse-inorder walk.",
    "face": "Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, shoulders driving, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": "barrier",
      "performer": "ben",
      "doing": "lowering a striped sawhorse across the mouth of the next left flight, body already turning away, no prints beyond the bar",
      "face": "Firm refusal: brows level, mouth closed and firm, chin down, one hand on the bar, gaze past it to the open flight."
    }
  ],
  "cast": [
    "bruno",
    "ben"
  ],
  "witness": {
    "human": "bruno",
    "doing": "full height on the middle landing, palm flat on its rail, one flight above his head and one below his boots",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the self-emptying niches."
  },
  "null_marker": null,
  "data": "BST [5,3,8,2,4,7,9], k=2 → second-largest value 8.",
  "modifiers": [],
  "props": [],
  "turn": "Right first, count down k",
  "oddity": "Each niche Badger's trench passes drops one pebble from the top post, and the trench freezes mid-swing when the last pebble lands.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash down the whole well from beside the doorway, no shadow deep enough to hide a step",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(h + k)"
  },
  "trap": "Inorder the whole tree into a list and index from the end, paying for every node past the kth.",
  "probe": {
    "room": "stairwell with BST 5 / 3,8 / 2,4,7,9",
    "who": "a miner badger trenching down the right flight first, a big kid lowering a striped bar across the next left one",
    "impossible": "the right-first visit strip stopping at its second value, 8",
    "means": "visit right, node, left so values come out descending, and stop the moment the counter hits zero"
  },
  "notes": "Both views show all seven published BST nodes and the second-largest value 8. Old niches contained only 2,5,7,9 and omitted 3,4,8."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`barrier`](../../../../assets/beacons/barrier/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_394 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm stairwell with an exact seven-node BST board and second-largest result.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger visits 9 first, then 8 second, and stops the reverse-inorder walk.; Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, shoulders driving, pickaxe mid-swing.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:barrier performed by BEN] a striped bar or sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond — lowering a striped sawhorse across the mouth of the next left flight, body already turning away, no prints beyond the bar; Firm refusal: brows level, mouth closed and firm, chin down, one hand on the bar, gaze past it to the open flight.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — full height on the middle landing, palm flat on its rail, one flight above his head and one below his boots; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the self-emptying niches.

[DATA] BST [5,3,8,2,4,7,9], k=2 → second-largest value 8.

[ODDITY] Each niche Badger's trench passes drops one pebble from the top post, and the trench freezes mid-swing when the last pebble lands.

[TONE] steady craft, subtle: warm even wash down the whole well from beside the doorway, no shadow deep enough to hide a step. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Inorder the whole tree into a list and index from the end, paying for every node past the kth.)
```

## Recall probe (§15)
1. **Which room?** stairwell with BST 5 / 3,8 / 2,4,7,9
2. **Who is in it, doing what?** a miner badger trenching down the right flight first, a big kid lowering a striped bar across the next left one
3. **What is impossible?** the right-first visit strip stopping at its second value, 8
4. **What does it mean?** visit right, node, left so values come out descending, and stop the moment the counter hits zero

## Encoder notes
Both views show all seven published BST nodes and the second-largest value 8. Old niches contained only 2,5,7,9 and omitted 3,4,8.
