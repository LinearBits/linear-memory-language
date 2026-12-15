# Print side view — memory room

> Medium · Trees / Trees · pattern: BFS rightmost · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-print-side-view/` · legacy plate: `memory-scenes/problems/trees/prep-trees-print-side-view.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return the values of the nodes you can see standing on its right side, ordered from top to bottom (the rightmost node of each level).
- **Idea:** Take the last node seen on each BFS level.
- **Recipe:** i==sz-1 -> append node.Val
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Keep each ring's last landing.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-print-side-view",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Window-lit stairwell with the exact five-node tree and right-side result.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte marks the final node on each level: 1, then 3, then 4.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall beside the rope-line, chains clipped at his belt, a broom against his shoulder",
    "face": "Wince — shoulders up, teeth showing, head turned to the landing swinging out of the wall, flinching lean-back"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,null,5,null,4] → right-side view [1,3,4].",
  "modifiers": [],
  "props": [],
  "turn": "Keep each ring's last landing.",
  "oddity": "As his ring reaches each tier's last landing, that landing swings out of the wall into the open well like a drawer.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden window light raking across the well, dust motes lifting, the swung-out landings lit brightest",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Follow the rightmost child all the way down — a short right spine hides deeper nodes on the left.",
  "probe": {
    "room": "stairwell with five-node right-leaning tree and bright window",
    "who": "a teal lizard mid-landing with rings in the floor, an explorer measuring the well, a boy with a broom on the side wall",
    "impossible": "the rightmost node on each tier shining toward the window",
    "means": "BFS by level; take the node at index size-1 of each level — the last one seen on that ring"
  },
  "notes": "Both views show the exact five-node topology and [1,3,4] result. The old pebble niches did not encode the tree."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_304 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Window-lit stairwell with the exact five-node tree and right-side result.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte marks the final node on each level: 1, then 3, then 4.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall beside the rope-line, chains clipped at his belt, a broom against his shoulder; Wince — shoulders up, teeth showing, head turned to the landing swinging out of the wall, flinching lean-back

[DATA] Tree [1,2,3,null,5,null,4] → right-side view [1,3,4].

[ODDITY] As his ring reaches each tier's last landing, that landing swings out of the wall into the open well like a drawer.

[TONE] warm triumph, medium: golden window light raking across the well, dust motes lifting, the swung-out landings lit brightest. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Follow the rightmost child all the way down — a short right spine hides deeper nodes on the left.)
```

## Recall probe (§15)
1. **Which room?** stairwell with five-node right-leaning tree and bright window
2. **Who is in it, doing what?** a teal lizard mid-landing with rings in the floor, an explorer measuring the well, a boy with a broom on the side wall
3. **What is impossible?** the rightmost node on each tier shining toward the window
4. **What does it mean?** BFS by level; take the node at index size-1 of each level — the last one seen on that ring

## Encoder notes
Both views show the exact five-node topology and [1,3,4] result. The old pebble niches did not encode the tree.
