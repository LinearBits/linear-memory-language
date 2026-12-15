# Inorder Successor in BST — memory room

> Medium · Trees / Trees · pattern: BST Walk · O(h)
> Folder: `problems/stairwell-landing/split-staircase/prep-trees-inorder-successor-in-bst/` · legacy plate: `memory-scenes/problems/trees/prep-trees-inorder-successor-in-bst.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary search tree with distinct values and a node p in it, return the node with the smallest value greater than p.val (p's in-order successor), or null if p holds the largest value.
- **Idea:** Walk from root: if `p.Val < curr.Val`, `curr` is a candidate → go left. Otherwise go right.
- **Recipe:** Walk from root. When `p.Val < curr.Val`, save `curr` as the successor candidate and go left; otherwise go right. The last saved candidate is the answer.
- **Tags:** tree · **Shared code:** dequeue, enqueue, node-struct

## The turn (five words)
**Keep the last left-turn candidate**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-inorder-successor-in-bst",
  "setting": "stairwell-landing",
  "kit": "split-staircase",
  "settingLine": "Moody split stairwell with seven-node BST and successor result board.",
  "anchor": {
    "owner": null,
    "beacon": "split-staircase",
    "performer": "ness",
    "action": "Ness identifies 10 as the inorder successor immediately after target 8.",
    "face": "Squint-and-choose: one eye narrowed with the cheek pushed up, chin tucked, head tilted from the niche tile to the chosen flight."
  },
  "support": [],
  "cast": [
    "ness",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall of the landing below, hands clasped, glasses slid down",
    "face": "Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the climbing peg, weight rocked back."
  },
  "null_marker": null,
  "data": "BST [20,8,22,4,12,null,null,null,null,10,14], p=8 → successor 10.",
  "modifiers": [],
  "props": [],
  "turn": "Keep the last left-turn candidate",
  "oddity": "The peg she left three landings above has followed her down the rail by itself and is waiting, warm, against her boot.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one lamp pool at the middle landing, long rail shadows striping the flights below, the upper well cool and dim",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(h)"
  },
  "trap": "Run a full inorder traversal and take the node after p, walking the whole tree when the ordering already says which way to go.",
  "probe": {
    "room": "stairwell with seven-node BST rooted at 20",
    "who": "a teen detective on the landing, one boot on the chosen flight, palm to the roped one, a small boy watching below",
    "impossible": "candidate 10 glowing as the next visited value after 8",
    "means": "walk down from the root; on every left turn remember this node, and the last one remembered is the successor"
  },
  "notes": "Both views show the published seven-node tree and successor 10. The old scene used target 5 and omitted most of the BST."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor beacon: [`split-staircase`](../../../../assets/beacons/split-staircase/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_336 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Moody split stairwell with seven-node BST and successor result board.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:split-staircase performed by NESS] a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it — Ness identifies 10 as the inorder successor immediately after target 8.; Squint-and-choose: one eye narrowed with the cheek pushed up, chin tucked, head tilted from the niche tile to the chosen flight.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall of the landing below, hands clasped, glasses slid down; Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the climbing peg, weight rocked back.

[DATA] BST [20,8,22,4,12,null,null,null,null,10,14], p=8 → successor 10.

[ODDITY] The peg she left three landings above has followed her down the rail by itself and is waiting, warm, against her boot.

[TONE] quiet suspense, medium: one lamp pool at the middle landing, long rail shadows striping the flights below, the upper well cool and dim. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Run a full inorder traversal and take the node after p, walking the whole tree when the ordering already says which way to go.)
```

## Recall probe (§15)
1. **Which room?** stairwell with seven-node BST rooted at 20
2. **Who is in it, doing what?** a teen detective on the landing, one boot on the chosen flight, palm to the roped one, a small boy watching below
3. **What is impossible?** candidate 10 glowing as the next visited value after 8
4. **What does it mean?** walk down from the root; on every left turn remember this node, and the last one remembered is the successor

## Encoder notes
Both views show the published seven-node tree and successor 10. The old scene used target 5 and omitted most of the BST.
