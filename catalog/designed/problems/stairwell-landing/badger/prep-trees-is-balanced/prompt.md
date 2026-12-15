# Is balanced — memory room

> Medium · Trees / Trees · pattern: Balance check · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-is-balanced/` · legacy plate: `memory-scenes/problems/trees/prep-trees-is-balanced.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return true if it is height-balanced (at every node, the heights of the left and right subtrees differ by at most 1) and false otherwise. An empty tree is balanced.
- **Idea:** Height-return doubles as a flag: -1 means imbalance found.
- **Recipe:** child -1 or |L-R|>1 -> return -1
- **Tags:** tree · **Shared code:** guard-empty, node-struct

## The turn (five words)
**Minus one means give up**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-is-balanced",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm split stairwell with the exact five-node balance-check tree board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger checks subtree heights for 3, 9, 20, 15, and 7.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "dex",
      "doing": "trudging back up the deep flight over his own out-and-back prints, both hands empty, the well tilting past him",
      "face": "Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking."
    }
  ],
  "cast": [
    "prof-quest",
    "dex"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "full height on the top landing, palm flat on its rail, one flight above his head and one below his boots",
    "face": "Flustered scramble: knees bent, arms juggling, mouth open, eyes and goggles turned to the tilting well, weight forward."
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7] is height-balanced: true.",
  "modifiers": [],
  "props": [],
  "turn": "Minus one means give up",
  "oddity": "The whole well leans away from Badger the instant the deep flight reports, landings tilting under him while the plumb line stays stubbornly vertical.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard door-side wash, short shadows snapping sideways as the well tilts, dust shaken loose from the rails",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Call height() from scratch at every node instead of letting one bottom-up pass carry the failure, turning O(n) into O(n squared).",
  "probe": {
    "room": "timber stairwell with five-node tree 3 / 9,20 / 15,7 under 20",
    "who": "a miner badger climbing out of the deep flight, a boy wizard trudging back empty-handed, an explorer measuring above",
    "impossible": "the balanced verdict glowing when every local height difference is at most one",
    "means": "one bottom-up pass; a child that returns the failure flag is passed straight up without measuring anything else"
  },
  "notes": "Both views show the exact five-node example and true verdict. The prior scene implied an unbalanced failure with unrelated pebble counts."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_382 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm split stairwell with the exact five-node balance-check tree board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger checks subtree heights for 3, 9, 20, 15, and 7.; Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by DEX] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back up the deep flight over his own out-and-back prints, both hands empty, the well tilting past him; Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — full height on the top landing, palm flat on its rail, one flight above his head and one below his boots; Flustered scramble: knees bent, arms juggling, mouth open, eyes and goggles turned to the tilting well, weight forward.

[DATA] Tree [3,9,20,null,null,15,7] is height-balanced: true.

[ODDITY] The whole well leans away from Badger the instant the deep flight reports, landings tilting under him while the plumb line stays stubbornly vertical.

[TONE] comic chaos, theatrical: hard door-side wash, short shadows snapping sideways as the well tilts, dust shaken loose from the rails. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Call height() from scratch at every node instead of letting one bottom-up pass carry the failure, turning O(n) into O(n squared).)
```

## Recall probe (§15)
1. **Which room?** timber stairwell with five-node tree 3 / 9,20 / 15,7 under 20
2. **Who is in it, doing what?** a miner badger climbing out of the deep flight, a boy wizard trudging back empty-handed, an explorer measuring above
3. **What is impossible?** the balanced verdict glowing when every local height difference is at most one
4. **What does it mean?** one bottom-up pass; a child that returns the failure flag is passed straight up without measuring anything else

## Encoder notes
Both views show the exact five-node example and true verdict. The prior scene implied an unbalanced failure with unrelated pebble counts.
