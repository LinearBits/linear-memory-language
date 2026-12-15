# Merge K sorted streams in one — memory room

> Hard · Streams & I/O / Streams & I/O · pattern: K-way merge with min-heap · O(total * log k)
> Folder: `problems/trophy-shelf/shelf-rank/prep-streams-io-merge-k-sorted-streams-in-one/` · legacy plate: `memory-scenes/problems/streams-io/merge-k-streams.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given k streams (lists) of integers, each sorted in ascending order and possibly empty, return a single ascending list containing every value from all the streams, duplicates included.
- **Idea:** Min-heap holds each stream's head; pop min, push that stream's next.
- **Recipe:** seed heap with first of each; pop -> append -> push next from same stream
- **Tags:** design · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**Pop smallest, refill its stream.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-merge-k-sorted-streams-in-one",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "Trophy sorting room with three labeled source lanes, one current-head heap, and an output ribbon.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "link",
    "action": "Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "link",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Source A is 1,4,7; B is 2,5,8; C is 3,6,9. After popping 1, current heap heads are A4,B2,C3.",
  "modifiers": [],
  "props": [],
  "turn": "Pop smallest, refill its stream.",
  "oddity": "Only one trophy head per lane enters the heap, yet the complete ribbon becomes 1 through 9 in sorted order.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(total * log k)"
  },
  "trap": "Concatenate every stream and sort at the end — you hold all of it in memory just to emit the first item.",
  "probe": {
    "room": "Trophy sorting room with three labeled source lanes, one current-head heap, and an output ribbon.",
    "who": "Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.",
    "impossible": "Only one trophy head per lane enters the heap, yet the complete ribbon becomes 1 through 9 in sorted order.",
    "means": "seed heap with one head per stream; pop minimum, append it, then push the next item from that same stream"
  },
  "notes": "Worked-example audit: The prior scene had a mixture of unrelated trophy values and no sorted streams. Both reviewed bitmaps show exact A/B/C lanes, replacement head A4, and output 1..9."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_343 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Trophy sorting room with three labeled source lanes, one current-head heap, and an output ribbon.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by LINK] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.; Attentive reaction directed toward the checked output.

[DATA] Source A is 1,4,7; B is 2,5,8; C is 3,6,9. After popping 1, current heap heads are A4,B2,C3.

[ODDITY] Only one trophy head per lane enters the heap, yet the complete ribbon becomes 1 through 9 in sorted order.

[TONE] warm triumph, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Concatenate every stream and sort at the end — you hold all of it in memory just to emit the first item.)
```

## Recall probe (§15)
1. **Which room?** Trophy sorting room with three labeled source lanes, one current-head heap, and an output ribbon.
2. **Who is in it, doing what?** Link pops minimum 1 and refills only lane A with 4 while Tya checks the full merged output.
3. **What is impossible?** Only one trophy head per lane enters the heap, yet the complete ribbon becomes 1 through 9 in sorted order.
4. **What does it mean?** seed heap with one head per stream; pop minimum, append it, then push the next item from that same stream

## Encoder notes
Worked-example audit: The prior scene had a mixture of unrelated trophy values and no sorted streams. Both reviewed bitmaps show exact A/B/C lanes, replacement head A4, and output 1..9.
