# Permutations — memory room

> Medium · Backtracking / Reference problems · pattern: Swap-backtracking permutations · O(n · n!)
> Folder: `problems/pantry-run/badger/imp-41-permutations/` · legacy plate: `memory-scenes/problems/backtracking/permutations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of distinct integers, return all of its permutations (every ordering of its elements, n! arrays), in any order.
- **Idea:** Swap each candidate into position, recurse, then swap back.
- **Recipe:** Swap-backtracking permutations; Swap each candidate into position, recurse, then swap back
- **Tags:** backtracking, array · **Shared code:** swap, backtrack-undo

## The turn (five words)
**swap in, recurse, swap back**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-41-permutations",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "A shoe-cubby wall of identical open cubbies, its floor opening into a branching tunnel beneath.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Mid-tunnel in the still-open branch, pickaxe mid-swing; each finished fork behind him ends in a basket of jars sitting unheld on the floor.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall beside the cubbies, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the swapping jars, grip loosened."
  },
  "null_marker": null,
  "data": "Input [1,2,3]. Six outputs: [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1].",
  "modifiers": [],
  "props": [],
  "turn": "swap in, recurse, swap back",
  "oddity": "Every jar Badger's tunnel passes trades cubbies with its neighbour, then slides straight back the moment his tail clears the fork.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even wash across the cubby wall, one warm shaft down the open tunnel mouth, kicked-up dust.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n * n!)"
  },
  "trap": "Generate every length-n sequence over the numbers and throw away the ones that repeat a value.",
  "probe": {
    "room": "the shoe-cubby wall whose floor opens into a forking tunnel",
    "who": "a miner badger tunneling a branching tunnel, baskets sitting at every finished end",
    "impossible": "jars trading cubbies and sliding straight back as his tail clears each fork",
    "means": "swap each candidate into the current position, recurse on the rest, swap it back"
  },
  "notes": "Enumeration over a decision tree with no failing branch (§4.2): Badger anchors in a branching tunnel, never a maze, with a basket of gathered items unheld on the floor at each finished end and the current tunnel still open ahead. Exactly one rule fires. The undo — the swap-back — is the turn, so it is carried by the oddity rather than by under-arm-temp; staging both would be one code idea twice. Distinct from the Subsets room by architecture (cubby wall, not pantry bins), cast, register and oddity. Badger keeps his fixed determination and the oddity is caused, not contacted, so the reaction goes to a cast witness; Ben cast for the wide recoil and because the witness slot suits his one-handed canon. Two characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n!)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_318 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A shoe-cubby wall of identical open cubbies, its floor opening into a branching tunnel beneath.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Mid-tunnel in the still-open branch, pickaxe mid-swing; each finished fork behind him ends in a basket of jars sitting unheld on the floor.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall beside the cubbies, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the swapping jars, grip loosened.

[DATA] Input [1,2,3]. Six outputs: [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1].

[ODDITY] Every jar Badger's tunnel passes trades cubbies with its neighbour, then slides straight back the moment his tail clears the fork.

[TONE] comic chaos, theatrical: Bright even wash across the cubby wall, one warm shaft down the open tunnel mouth, kicked-up dust. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of garden steps fanning into four or five at every turn, an unreadable spray (O(n!)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every length-n sequence over the numbers and throw away the ones that repeat a value.)
```

## Recall probe (§15)
1. **Which room?** the shoe-cubby wall whose floor opens into a forking tunnel
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel, baskets sitting at every finished end
3. **What is impossible?** jars trading cubbies and sliding straight back as his tail clears each fork
4. **What does it mean?** swap each candidate into the current position, recurse on the rest, swap it back

## Encoder notes
Enumeration over a decision tree with no failing branch (§4.2): Badger anchors in a branching tunnel, never a maze, with a basket of gathered items unheld on the floor at each finished end and the current tunnel still open ahead. Exactly one rule fires. The undo — the swap-back — is the turn, so it is carried by the oddity rather than by under-arm-temp; staging both would be one code idea twice. Distinct from the Subsets room by architecture (cubby wall, not pantry bins), cast, register and oddity. Badger keeps his fixed determination and the oddity is caused, not contacted, so the reaction goes to a cast witness; Ben cast for the wide recoil and because the witness slot suits his one-handed canon. Two characters.
