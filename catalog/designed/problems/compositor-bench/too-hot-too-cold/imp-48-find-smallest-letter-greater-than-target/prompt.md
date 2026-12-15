# Find Smallest Letter Greater Than Target — memory room

> Easy · Binary Search / Reference problems · pattern: Binary search first greater · O(log n)
> Folder: `problems/compositor-bench/too-hot-too-cold/imp-48-find-smallest-letter-greater-than-target/` · legacy plate: `memory-scenes/problems/binary-search/imp-48-find-smallest-letter-greater-than-target.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of lowercase letters sorted in non-decreasing order and a target letter, return the smallest letter in the list that is strictly greater than the target; if there is no such letter, return the first letter of the list.
- **Idea:** On a[mid]>key, record mid and keep searching left; no record wraps to letters[0].
- **Recipe:** Binary search first greater; On a[mid]>key, record mid and keep searching left; no record wraps to letters[0]
- **Tags:** binary-search · **Shared code:** binary-search-init, binary-search-mid

## The turn (five words)
**Record the candidate, keep left.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-48-find-smallest-letter-greater-than-target",
  "setting": "compositor-bench",
  "kit": "too-hot-too-cold",
  "settingLine": "A compositor's bench in a narrowing alcove: one long tile rail of letter tiles, sliding partitions at both walls.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "ness",
    "action": "Ness holds the target a card as Link points to the first tile c on the sorted rail.",
    "face": "Too hot: head jerked back, brows up, mouth open, fingertip still ON the middle tile, weight off the closed side."
  },
  "support": [],
  "cast": [
    "ness",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace inside on the side wall, a spare tile held flat in both hands, gaze on the peg",
    "face": "Wince: brows drawn up, one eye squeezed, teeth showing, shoulders lifted, head turned to the tile crawling off the rail."
  },
  "null_marker": null,
  "data": "Exactly three sorted letter tiles c, f, j stand on one rail. Ness holds target a and Link selects c, the first strictly greater letter.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the tiles already stand in alphabet order along the rail, handed over sorted before the search begins"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the bench post parked at the last tile that beat the target tag — res"
    }
  ],
  "turn": "Record the candidate, keep left.",
  "oddity": "The peg's remembered tile pulls itself out of the rail and slides nearer her hand each time a partition shuts.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "A single lamp pool over the middle of the rail, both closed halves in shadow, ink dust hanging.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Walk the letters from the first one until something beats the target — the alphabet order already lets you jump.",
  "probe": {
    "room": "the compositor's bench, one letter rail in a narrowing alcove",
    "who": "a teen detective with a fingertip on the middle tile, a tortoise laying tiles beyond her",
    "impossible": "the remembered tile climbing out of the rail and sliding toward her hand",
    "means": "on a tile greater than the target, record it and search left; otherwise search right"
  },
  "notes": "The selected exact-example cue focuses Ness, Link and the three tiles c,f,j. The answer is c because c > a; no wrap is needed. Buffer remains a source-system support character in the authored room, outside this focused cue."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_386 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A compositor's bench in a narrowing alcove: one long tile rail of letter tiles, sliding partitions at both walls.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by NESS] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Ness holds the target a card as Link points to the first tile c on the sorted rail.; Too hot: head jerked back.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace inside on the side wall, a spare tile held flat in both hands, gaze on the peg; Wince: brows drawn up.

[MODIFIERS] sorting: the tiles already stand in alphabet order along the rail, handed over sorted before the search begins · high-water-peg: a sliding peg on the bench post parked at the last tile that beat the target tag — res

[DATA] Exactly three sorted letter tiles c, f, j stand on one rail. Ness holds target a and Link selects c, the first strictly greater letter.

[ODDITY] The peg's remembered tile pulls itself out of the rail and slides nearer her hand each time a partition shuts.

[TONE] quiet suspense, subtle: A single lamp pool over the middle of the rail, both closed halves in shadow, ink dust hanging. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the letters from the first one until something beats the target — the alphabet order already lets you jump.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench, one letter rail in a narrowing alcove
2. **Who is in it, doing what?** a teen detective with a fingertip on the middle tile, a tortoise laying tiles beyond her
3. **What is impossible?** the remembered tile climbing out of the rail and sliding toward her hand
4. **What does it mean?** on a tile greater than the target, record it and search left; otherwise search right

## Encoder notes
The selected exact-example cue focuses Ness, Link and the three tiles c,f,j. The answer is c because c > a; no wrap is needed. Buffer remains a source-system support character in the authored room, outside this focused cue.
