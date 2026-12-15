# Insert interval — memory room

> Medium · Intervals / Intervals · pattern: Three-segment interval insert · O(n)
> Folder: `problems/hotel-booking-board/booking-board/prep-intervals-insert-interval/` · legacy plate: `memory-scenes/problems/intervals/insert-interval.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of closed intervals sorted by start and pairwise non-overlapping, and a new interval x, insert x and merge it with every interval it overlaps (touching endpoints count), returning the list still sorted and non-overlapping.
- **Idea:** Before / overlap-merge / after segments around the new interval.
- **Recipe:** copy before; absorb overlaps into x; copy the rest
- **Tags:** intervals · **Shared code:** sort-call, running-best

## The turn (five words)
**One slat swallows every overlap.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-insert-interval",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Ferry terminal booking hut: narrow ledge board over a counter, grooves worn smooth, life-ring on the plank wall.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "ness",
    "action": "Ness inserts [2,5] and widens [1,3] into [1,5], leaving [6,9] unchanged while Bruno watches.",
    "face": "Counting focus: eyes on new interval [2,5] widening the single overlapping [1,3] slat."
  },
  "support": [],
  "cast": [
    "ness",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in at the counter's end, a coil of mooring rope over his shoulder",
    "face": "Protective attention on untouched [6,9] as the first two slats merge."
  },
  "null_marker": null,
  "data": "Existing sorted slats [1,3] and [6,9], plus new slat [2,5]; only the first existing slat overlaps the new one.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the ledge's slats already lying in start order, handed over sorted — nothing to re-lay"
    }
  ],
  "props": [],
  "turn": "One slat swallows every overlap.",
  "oddity": "The new purple slat pours into the first green slat, extending its right end from 3 to 5 without touching the blue [6,9] slat.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash through a salt-streaked window over the counter, no pools, quiet air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Append the new interval, then re-sort and re-merge the whole list.",
  "probe": {
    "room": "the ferry terminal booking hut with its narrow ledge board",
    "who": "Ness inserts [2,5] and widens [1,3] into [1,5], leaving [6,9] unchanged while Bruno watches.",
    "impossible": "The new purple slat pours into the first green slat, extending its right end from 3 to 5 without touching the blue [6,9] slat.",
    "means": "copy intervals before the new one, merge all overlaps into [1,5], then append the untouched [6,9]"
  },
  "notes": "Worked-example audit: Exact published case merges [1,3] with [2,5] only. The old room depicted four existing slats and two overlaps, which contradicts the input."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_333 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ferry terminal booking hut: narrow ledge board over a counter, grooves worn smooth, life-ring on the plank wall.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:booking-board performed by NESS] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Ness inserts [2,5] and widens [1,3] into [1,5], leaving [6,9] unchanged while Bruno watches.; Counting focus: eyes on new interval [2,5] widening the single overlapping [1,3] slat.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in at the counter's end, a coil of mooring rope over his shoulder; Protective attention on untouched [6,9] as the first two slats merge.

[MODIFIERS] sorting: the ledge's slats already lying in start order, handed over sorted — nothing to re-lay

[DATA] Existing sorted slats [1,3] and [6,9], plus new slat [2,5]; only the first existing slat overlaps the new one.

[ODDITY] The new purple slat pours into the first green slat, extending its right end from 3 to 5 without touching the blue [6,9] slat.

[TONE] steady craft, medium: Warm even wash through a salt-streaked window over the counter, no pools, quiet air. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Append the new interval, then re-sort and re-merge the whole list.)
```

## Recall probe (§15)
1. **Which room?** the ferry terminal booking hut with its narrow ledge board
2. **Who is in it, doing what?** Ness inserts [2,5] and widens [1,3] into [1,5], leaving [6,9] unchanged while Bruno watches.
3. **What is impossible?** The new purple slat pours into the first green slat, extending its right end from 3 to 5 without touching the blue [6,9] slat.
4. **What does it mean?** copy intervals before the new one, merge all overlaps into [1,5], then append the untouched [6,9]

## Encoder notes
Worked-example audit: Exact published case merges [1,3] with [2,5] only. The old room depicted four existing slats and two overlaps, which contradicts the input.
