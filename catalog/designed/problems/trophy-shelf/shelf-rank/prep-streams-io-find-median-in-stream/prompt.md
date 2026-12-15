# Find median in stream — memory room

> Hard · Streams & I/O / Streams & I/O · pattern: Two heaps median · O(log n) per add
> Folder: `problems/trophy-shelf/shelf-rank/prep-streams-io-find-median-in-stream/` · legacy plate: `memory-scenes/problems/streams-io/median-stream.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a stream of integers that arrive one at a time, return after each arrival the median of all values seen so far: the middle value when the count is odd, the mean of the two middle values when it is even.
- **Idea:** Max-heap holds the low half, min-heap the high half, kept balanced.
- **Recipe:** push low, move its top to high, rebalance; median from the tops
- **Tags:** design · **Shared code:** dequeue, enqueue, sort-call, binary-search-mid

## The turn (five words)
**Balanced halves; the tops answer.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-find-median-in-stream",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "Trophy room with a low/high seesaw and five sorted-prefix median panels.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "bruno",
    "action": "Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "The stream 1,2,3,4,5 yields median 1; then 1.5; then 2; then 2.5; then 3.",
  "modifiers": [],
  "props": [],
  "turn": "Balanced halves; the tops answer.",
  "oddity": "Five successive middle highlights step through one or two center values and produce exactly 1,1.5,2,2.5,3.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n) per add"
  },
  "trap": "Keep every value in one sorted list and index the middle — re-sorting the whole stream on every add.",
  "probe": {
    "room": "Trophy room with a low/high seesaw and five sorted-prefix median panels.",
    "who": "Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.",
    "impossible": "Five successive middle highlights step through one or two center values and produce exactly 1,1.5,2,2.5,3.",
    "means": "rebalance max-heap low and min-heap high; odd prefixes use one top, even prefixes average the two tops"
  },
  "notes": "Worked-example audit: The prior trophy scene had unrelated values and no running medians. Both reviewed bitmaps show all five correct prefixes and medians."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_298 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Trophy room with a low/high seesaw and five sorted-prefix median panels.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by BRUNO] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.; Attentive reaction directed toward the checked output.

[DATA] The stream 1,2,3,4,5 yields median 1; then 1.5; then 2; then 2.5; then 3.

[ODDITY] Five successive middle highlights step through one or two center values and produce exactly 1,1.5,2,2.5,3.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Keep every value in one sorted list and index the middle — re-sorting the whole stream on every add.)
```

## Recall probe (§15)
1. **Which room?** Trophy room with a low/high seesaw and five sorted-prefix median panels.
2. **Who is in it, doing what?** Bruno balances low and high trophy baskets while Leo checks the highlighted middle of each prefix.
3. **What is impossible?** Five successive middle highlights step through one or two center values and produce exactly 1,1.5,2,2.5,3.
4. **What does it mean?** rebalance max-heap low and min-heap high; odd prefixes use one top, even prefixes average the two tops

## Encoder notes
Worked-example audit: The prior trophy scene had unrelated values and no running medians. Both reviewed bitmaps show all five correct prefixes and medians.
