# Count Words Obtained After Adding a Letter — memory room

> Medium · Strings / Strings · pattern: Bitmask Hash Set · O(n·26)
> Folder: `problems/key-cabinet/byte-switches/prep-strings-count-words-obtained-after-adding-a-letter/` · legacy plate: `memory-scenes/problems/strings/count-words-after-adding-letter.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two arrays of lowercase words, startWords and targetWords, where no word repeats a letter, return how many target words can be formed by appending to some start word one letter it does not already contain and then rearranging the letters in any order.
- **Idea:** Encode each word as a 26-bit mask; remove each target letter in turn and look for the remaining mask among the start words.
- **Recipe:** store start-word bitmasks; remove each set bit from every target mask and count it when the remainder exists
- **Tags:** string, bitmask, hash-map · **Shared code:** sort-call, prefix-sum

## The turn (five words)
**Drop one letter, then lookup**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-count-words-obtained-after-adding-a-letter",
  "setting": "key-cabinet",
  "kit": "byte-switches",
  "settingLine": "Slate-floored entry hall: start and target word racks flank a letter-switch panel above two tile paths.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "tya",
    "action": "Tya pulls the K letter switch while two foreground tile paths show ACT + K becoming TACK and ACT + I becoming ACTI.",
    "face": "Delighted focus: one hand on the K switch, eyes on the two completed transformations."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer rests beside the two exact tile equations and the output counter 2.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Start words ANT, ACT, TACK and target words TACK, ACT, ACTI. ACT + K rearranges to TACK and ACT + I forms ACTI; ACT alone cannot be obtained after adding a letter. Exactly two targets qualify.",
  "modifiers": [],
  "props": [],
  "turn": "Drop one letter, then lookup",
  "oddity": "The two letter-tile paths assemble themselves into TACK and ACTI as Tya tests the switches.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm lamplight across the switch panel and two foreground word paths.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·26)"
  },
  "trap": "Compare every target word letter by letter against every start word — the quadratic pairing the mask set makes unnecessary.",
  "probe": {
    "room": "the slate entry hall with start and target racks beside a letter-switch panel",
    "who": "Tya pulling the K switch while Buffer guards two completed tile paths",
    "impossible": "ACT and one extra letter rearranging themselves into each of the two valid targets",
    "means": "OR each word's letters into a mask; for each target, XOR one letter off and look the mask up in the set"
  },
  "notes": "The exact Learn worked example is visible: ANT, ACT, TACK to TACK, ACT, ACTI. The two ACT-plus-one-letter transformations yield output 2; ACT alone is excluded. Tya owns the byte switch and Buffer supports the word tiles."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_330 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Slate-floored entry hall: start and target word racks flank a letter-switch panel above two tile paths.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by TYA] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — Tya pulls the K letter switch while two foreground tile paths show ACT + K becoming TACK and ACT + I becoming ACTI.; Delighted focus: one hand on the K switch, eyes on the two completed transformations.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer rests beside the two exact tile equations and the output counter 2.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[DATA] Start words ANT, ACT, TACK and target words TACK, ACT, ACTI. ACT + K rearranges to TACK and ACT + I forms ACTI; ACT alone cannot be obtained after adding a letter. Exactly two targets qualify.

[ODDITY] The two letter-tile paths assemble themselves into TACK and ACTI as Tya tests the switches.

[TONE] quiet suspense, medium: Warm lamplight across the switch panel and two foreground word paths. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every target word letter by letter against every start word — the quadratic pairing the mask set makes unnecessary.)
```

## Recall probe (§15)
1. **Which room?** the slate entry hall with start and target racks beside a letter-switch panel
2. **Who is in it, doing what?** Tya pulling the K switch while Buffer guards two completed tile paths
3. **What is impossible?** ACT and one extra letter rearranging themselves into each of the two valid targets
4. **What does it mean?** OR each word's letters into a mask; for each target, XOR one letter off and look the mask up in the set

## Encoder notes
The exact Learn worked example is visible: ANT, ACT, TACK to TACK, ACT, ACTI. The two ACT-plus-one-letter transformations yield output 2; ACT alone is excluded. Tya owns the byte switch and Buffer supports the word tiles.
