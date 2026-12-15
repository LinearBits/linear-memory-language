# Is subtree — memory room

> Medium · Trees / Trees · pattern: Same tree check · O(n·m)
> Folder: `problems/stairwell-landing/badger/prep-trees-is-subtree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-is-subtree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the roots of two binary trees, root and sub, return true if some node of root has a subtree (the node and all its descendants) identical to sub in shape and values, and false otherwise. An empty sub is contained in every tree.
- **Idea:** At each node test whether sub matches starting here.
- **Recipe:** sameTree(root,sub) OR recurse left/right
- **Tags:** tree · **Shared code:** guard-empty, node-struct

## The turn (five words)
**Try a full match everywhere**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-is-subtree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with a large tree board beside its exact three-node pattern board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger finds the matching 4-1-2 subtree beneath root 3.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "link",
      "doing": "trudging back up from the landing where the model stopped matching, over his own out-and-back prints, hands empty",
      "face": "Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking."
    }
  ],
  "cast": [
    "ness",
    "link"
  ],
  "witness": {
    "human": "ness",
    "doing": "full height on the top landing, palm flat on its rail, one flight above her head and one below her boots",
    "face": "Doubting lean: chin tucked, head turned to the growing model, one eye narrowed with the cheek pushed up, mouth pulled to one side."
  },
  "null_marker": null,
  "data": "Big tree [3,4,5,1,2] contains pattern [4,1,2]: true.",
  "modifiers": [],
  "props": [],
  "turn": "Try a full match everywhere",
  "oddity": "The model staircase grows to full size wherever its landings match Badger's, then snaps small again the step he moves past.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash from beside the doorway, the model throwing a second small staircase shadow across the landing",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·m)"
  },
  "trap": "Declare a match as soon as some node's value equals the subtree's root, without comparing the rest of the shape.",
  "probe": {
    "room": "stairwell with five-node big tree and three-node pattern tree",
    "who": "a miner badger trenching past the landing, a goggled boy trudging back empty-handed, a teen detective measuring above",
    "impossible": "the matching 4-1-2 branch and pattern lighting together while node 5 stays outside",
    "means": "at every node run a full same-shape check against the pattern, and recurse into both children if it fails"
  },
  "notes": "Both views show exact published big-tree and pattern topology, with true verdict. The old 4/5/6 niche values did not match either input."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_400 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with a large tree board beside its exact three-node pattern board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger finds the matching 4-1-2 subtree beneath root 3.; Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:sad-return performed by LINK] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back up from the landing where the model stopped matching, over his own out-and-back prints, hands empty; Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — full height on the top landing, palm flat on its rail, one flight above her head and one below her boots; Doubting lean: chin tucked, head turned to the growing model, one eye narrowed with the cheek pushed up, mouth pulled to one side.

[DATA] Big tree [3,4,5,1,2] contains pattern [4,1,2]: true.

[ODDITY] The model staircase grows to full size wherever its landings match Badger's, then snaps small again the step he moves past.

[TONE] steady craft, medium: warm even wash from beside the doorway, the model throwing a second small staircase shadow across the landing. Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Declare a match as soon as some node's value equals the subtree's root, without comparing the rest of the shape.)
```

## Recall probe (§15)
1. **Which room?** stairwell with five-node big tree and three-node pattern tree
2. **Who is in it, doing what?** a miner badger trenching past the landing, a goggled boy trudging back empty-handed, a teen detective measuring above
3. **What is impossible?** the matching 4-1-2 branch and pattern lighting together while node 5 stays outside
4. **What does it mean?** at every node run a full same-shape check against the pattern, and recurse into both children if it fails

## Encoder notes
Both views show exact published big-tree and pattern topology, with true verdict. The old 4/5/6 niche values did not match either input.
