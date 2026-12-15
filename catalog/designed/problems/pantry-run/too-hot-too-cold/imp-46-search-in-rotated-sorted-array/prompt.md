# Search in Rotated Sorted Array — memory room

> Medium · Binary Search / Reference problems · pattern: Binary search on rotated array · O(log n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-46-search-in-rotated-sorted-array/` · legacy plate: `memory-scenes/problems/binary-search/imp-46-search-in-rotated-sorted-array.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of distinct integers that was sorted in ascending order and then rotated at an unknown pivot, and a target value, return the index of the target, or -1 if it is not in the array.
- **Idea:** One half is always sorted; check whether key lies in it.
- **Recipe:** Binary search on rotated array; One half is always sorted; check whether key lies in it
- **Tags:** binary-search · **Shared code:** guard-empty, binary-search-init, binary-search-mid

## The turn (five words)
**One half is always sorted.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-46-search-in-rotated-sorted-array",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A long pantry bin run of glass jars that turns a wall corner, sliding partitions narrowing the corridor.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "tya",
    "action": "Frozen mid-test: bare palm flat on the frost-rimed middle jar of what remains open, other hand shoving the discarded half's partition shut behind her.",
    "face": "Too cold: leaning in, brows knotted, lips pursed, testing hand still ON the middle jar, weight off the rejected side."
  },
  "support": [],
  "cast": [
    "tya",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace inside on the side wall, a jar lid forgotten in both hands, body turned to the bend",
    "face": "Quick shock: brows shot up, eyes round, mouth open, head thrown toward the folding corner, heels rocked back."
  },
  "null_marker": null,
  "data": "Seven jars in one connected input order 4, 5, 6, 7, 0, 1, 2. Leo holds target 0; its answer is zero-based index 4.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "one connected run reads 4, 5, 6, 7, 0, 1, 2: both sides increase, with the single sorted-order break between 7 and 0"
    }
  ],
  "props": [
    {
      "id": "lidded-run-ahead",
      "where": "one bin lid ahead of her hip already flipped open — the run ends the instant a jar matches the key"
    }
  ],
  "turn": "One half is always sorted.",
  "oddity": "Under her palm the run folds through the solid wall corner and comes back tiny — the giant jar and a thimble jar touching.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cool pool of lamplight down the narrowing run, the bend beyond it in shadow, dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Scan the bins one by one, or sort the run first — both throw away the half that is already in order.",
  "probe": {
    "room": "the pantry bin run that turns a corner, its side walls sliding in",
    "who": "a small girl with her palm flat on the middle jar, pushing a partition shut",
    "impossible": "the run folding through the wall corner, the giant jar touching a thimble jar",
    "means": "test mid; whichever half is sorted, ask whether the key lies inside it, else take the other half"
  },
  "notes": "One sorted half can be discarded after each midpoint test. The selected cue shows target 0, correcting a prior card that incorrectly read 1. Tya works at the unique midpoint 7 and Leo witnesses. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_401 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A long pantry bin run of glass jars that turns a wall corner, sliding partitions narrowing the corridor.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by TYA] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Frozen mid-test: bare palm flat on the frost-rimed middle jar of what remains open, other hand shoving the discarded half's partition shut behind her.; Too cold: leaning in.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a jar lid forgotten in both hands, body turned to the bend; Quick shock: brows shot up.

[MODIFIERS] sorting: one connected run reads 4, 5, 6, 7, 0, 1, 2: both sides increase, with the single sorted-order break between 7 and 0 · lidded-run-ahead: one bin lid ahead of her hip already flipped open — the run ends the instant a jar matches the key

[DATA] Seven jars in one connected input order 4, 5, 6, 7, 0, 1, 2. Leo holds target 0; its answer is zero-based index 4.

[ODDITY] Under her palm the run folds through the solid wall corner and comes back tiny — the giant jar and a thimble jar touching.

[TONE] quiet suspense, medium: One cool pool of lamplight down the narrowing run, the bend beyond it in shadow, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Scan the bins one by one, or sort the run first — both throw away the half that is already in order.)
```

## Recall probe (§15)
1. **Which room?** the pantry bin run that turns a corner, its side walls sliding in
2. **Who is in it, doing what?** a small girl with her palm flat on the middle jar, pushing a partition shut
3. **What is impossible?** the run folding through the wall corner, the giant jar touching a thimble jar
4. **What does it mean?** test mid; whichever half is sorted, ask whether the key lies inside it, else take the other half

## Encoder notes
One sorted half can be discarded after each midpoint test. The selected cue shows target 0, correcting a prior card that incorrectly read 1. Tya works at the unique midpoint 7 and Leo witnesses. 2 humans, 1 DATA group.
