# Maximum Length of Ribbon Cut — memory room

> Medium · Binary Search / Reference problems · pattern: Binary search on answer · O(n·log(max))
> Folder: `problems/pantry-run/too-hot-too-cold/imp-47-maximum-length-of-ribbon-cut/` · legacy plate: `memory-scenes/problems/binary-search/imp-47-maximum-length-of-ribbon-cut.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array ribbons of positive integer lengths and an integer k, return the maximum integer length L such that cutting the ribbons into pieces of length L (leftovers are discarded) yields at least k pieces, or 0 if no positive length does.
- **Idea:** Binary search length; count pieces from each ribbon.
- **Recipe:** Binary search on answer; Binary search length; count pieces from each ribbon
- **Tags:** binary-search · **Shared code:** running-best, binary-search-mid

## The turn (five words)
**Binary search the answer itself.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-47-maximum-length-of-ribbon-cut",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A pantry run of bins holding coiled ribbons, a rack of measuring rods and a heat lamp in the narrowing corridor.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "bruno",
    "action": "Bruno holds the L = 4 measuring rod beside the three ribbons as they yield one, one and two full pieces; Dex watches.",
    "face": "Too hot: head jerked back, brows up, mouth open, clamping hand still ON the rod, weight rocked off the closed side."
  },
  "support": [],
  "cast": [
    "bruno",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the ribbon bins, a cut ribbon end trailing from his fist, body turned to the coils",
    "face": "Wonder: brows high, eyes round, mouth parted, head craned to the re-knitting ribbons, weight up on his toes."
  },
  "null_marker": null,
  "data": "Exactly three input ribbons have lengths 5, 7, 9. Required count k = 4. Cut length L = 4 yields 1 + 1 + 2 = 4 full pieces.",
  "modifiers": [
    {
      "name": "running total",
      "where": "a graduated tank on the run's ledge, its level climbing one notch per piece as each ribbon is measured against the rod"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the wall post parked level with the last rod that still yielded enough pieces — res"
    }
  ],
  "turn": "Binary search the answer itself.",
  "oddity": "Every ribbon he tests cuts itself into equal pieces in mid-air and knits back whole the instant his hand leaves the rod.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in from beside the doorway, ribbon lint drifting through it, the closed half of the rod rack dim.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·log(max))"
  },
  "trap": "Try every length from one upward and count pieces each time — the answer range is searchable, not walkable.",
  "probe": {
    "room": "the pantry run of ribbon bins with a rack of measuring rods narrowing beside it",
    "who": "a big bald man clamping the middle rod under the heat lamp, pushing a partition shut",
    "impossible": "the ribbons cutting themselves into equal pieces in mid-air and knitting whole again",
    "means": "guess a piece length at the midpoint, count the pieces every ribbon yields, keep the length if the count still reaches k"
  },
  "notes": "Binary search runs over candidate length L, while k is the required piece count. The exact Learn example uses three ribbons 5,7,9 and returns 4. Bruno measures, Dex witnesses. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_402 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry run of bins holding coiled ribbons, a rack of measuring rods and a heat lamp in the narrowing corridor.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BRUNO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bruno holds the L = 4 measuring rod beside the three ribbons as they yield one, one and two full pieces; Dex watches.; Too hot: head jerked back, brows up, mouth open, clamping hand still ON the rod, weight rocked off the closed side.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the ribbon bins, a cut ribbon end trailing from his fist, body turned to the coils; Wonder: brows high, eyes round, mouth parted, head craned to the re-knitting ribbons, weight up on his toes.

[MODIFIERS] running total: a graduated tank on the run's ledge, its level climbing one notch per piece as each ribbon is measured against the rod · high-water-peg: a sliding peg on the wall post parked level with the last rod that still yielded enough pieces — res

[DATA] Exactly three input ribbons have lengths 5, 7, 9. Required count k = 4. Cut length L = 4 yields 1 + 1 + 2 = 4 full pieces.

[ODDITY] Every ribbon he tests cuts itself into equal pieces in mid-air and knits back whole the instant his hand leaves the rod.

[TONE] steady craft, medium: Warm even wash raking in from beside the doorway, ribbon lint drifting through it, the closed half of the rod rack dim. Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every length from one upward and count pieces each time — the answer range is searchable, not walkable.)
```

## Recall probe (§15)
1. **Which room?** the pantry run of ribbon bins with a rack of measuring rods narrowing beside it
2. **Who is in it, doing what?** a big bald man clamping the middle rod under the heat lamp, pushing a partition shut
3. **What is impossible?** the ribbons cutting themselves into equal pieces in mid-air and knitting whole again
4. **What does it mean?** guess a piece length at the midpoint, count the pieces every ribbon yields, keep the length if the count still reaches k

## Encoder notes
Binary search runs over candidate length L, while k is the required piece count. The exact Learn example uses three ribbons 5,7,9 and returns 4. Bruno measures, Dex witnesses. 2 humans, 1 DATA group.
