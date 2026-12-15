# Subsets — memory room

> Medium · Backtracking / Enumeration · pattern: Subsets via start-index recursion · O(n * 2^n)
> Folder: `problems/pantry-run/badger/subsets/` · legacy plate: `memory-scenes/problems/backtracking/subsets.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of distinct integers, return all of its subsets (the power set, including the empty set) in any order.
- **Idea:** Include or skip each element; record path at every call.
- **Recipe:** Subsets via start-index recursion; Include or skip each element; record path at every call
- **Tags:** backtracking, array · **Shared code:** —

## The turn (five words)
**take it or skip it**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "subsets",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "A pantry bin run of three jars whose floor opens into a branching tunnel that forks at every depth.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Mid-tunnel in the still-open branch, pickaxe mid-swing; every finished fork behind him ends in a basket of gathered jars sitting unheld on the floor.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace in on the side wall at the plate's near edge, a ladle in both hands",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the doubled jars, weight back on the heels."
  },
  "null_marker": null,
  "data": "Three input jars numbered 1, 2, 3. The eight outputs are [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3].",
  "modifiers": [],
  "props": [],
  "turn": "take it or skip it",
  "oddity": "The baskets at the finished tunnel ends are filling with jars that are still standing in the pantry bins above.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even warm wash from the pantry's high window into the tunnel mouths, quiet air, no deep shadow.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(2ⁿ · n)"
  },
  "trap": null,
  "probe": {
    "room": "the pantry bin run with a forking tunnel in its floor",
    "who": "a miner badger tunneling a branching tunnel, a basket at every finished end",
    "impossible": "jars standing in their bins and sitting in several baskets at once",
    "means": "record a copy of the path at every call; choose each later item, recurse, then unchoose it"
  },
  "notes": "Enumeration over a decision tree with no failing branch: Badger anchors in a branching tunnel, not a maze — no chalk X, nothing fails — with a collected basket unheld on the floor at each finished end and the current tunnel open ahead (§4.2). Exactly one rule fires; no modifiers and no implementation props, since the result collection IS the floor baskets and staging an output bench too would say one code idea twice. Badger keeps his fixed determination and the oddity is caused, not contacted, so a beacon-free witness takes the reaction; Tya recast here (in place of the usual Leo) for batch variety, since the adjacent N-Queens room already stars Leo at the candidate tile. Two characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)

## Render prompt — paste-ready (§12 order)

_302 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run of three jars whose floor opens into a branching tunnel that forks at every depth.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Mid-tunnel in the still-open branch, pickaxe mid-swing; every finished fork behind him ends in a basket of gathered jars sitting unheld on the floor.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, a ladle in both hands; Shock — O-mouth, round eyes, whole body twisted toward the doubled jars, weight back on the heels.

[DATA] Three input jars numbered 1, 2, 3. The eight outputs are [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3].

[ODDITY] The baskets at the finished tunnel ends are filling with jars that are still standing in the pantry bins above.

[TONE] steady craft, subtle: Even warm wash from the pantry's high window into the tunnel mouths, quiet air, no deep shadow. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the pantry bin run with a forking tunnel in its floor
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel, a basket at every finished end
3. **What is impossible?** jars standing in their bins and sitting in several baskets at once
4. **What does it mean?** record a copy of the path at every call; choose each later item, recurse, then unchoose it

## Encoder notes
Enumeration over a decision tree with no failing branch: Badger anchors in a branching tunnel, not a maze — no chalk X, nothing fails — with a collected basket unheld on the floor at each finished end and the current tunnel open ahead (§4.2). Exactly one rule fires; no modifiers and no implementation props, since the result collection IS the floor baskets and staging an output bench too would say one code idea twice. Badger keeps his fixed determination and the oddity is caused, not contacted, so a beacon-free witness takes the reaction; Tya recast here (in place of the usual Leo) for batch variety, since the adjacent N-Queens room already stars Leo at the candidate tile. Two characters.
