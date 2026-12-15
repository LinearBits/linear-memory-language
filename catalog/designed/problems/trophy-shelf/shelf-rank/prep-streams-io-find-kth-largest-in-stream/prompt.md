# Find Kth largest in stream — memory room

> Hard · Streams & I/O / Streams & I/O · pattern: Min-heap size k · O(n log k)
> Folder: `problems/trophy-shelf/shelf-rank/prep-streams-io-find-kth-largest-in-stream/` · legacy plate: `memory-scenes/problems/streams-io/kth-largest-stream.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer k and an initial list of integers nums, build a stream object whose add(val) appends val and returns the kth largest value seen so far (duplicates count separately); at least k values are guaranteed to have been seen whenever add returns.
- **Idea:** Min-heap of the k largest seen; its root is the kth largest.
- **Recipe:** push val; if size>k popMin; answer is heap[0]
- **Tags:** design · **Shared code:** dequeue, enqueue, sort-call, window-slide, binary-search-init, binary-search-mid

## The turn (five words)
**Keep k best; smallest answers.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-find-kth-largest-in-stream",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "dex",
    "action": "Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "dex",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "After 8 the retained values are 4,5,8 and answer 4; after 2 they remain 4,5,8 and answer 4; after 9 they are 5,8,9 and answer 5.",
  "modifiers": [],
  "props": [],
  "turn": "Keep k best; smallest answers.",
  "oddity": "The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log k)"
  },
  "trap": "Sort the whole stream after every arrival to read the kth value — you only ever needed k of them.",
  "probe": {
    "room": "Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.",
    "who": "Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.",
    "impossible": "The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.",
    "means": "maintain a min-heap of size k=3; after each add report its minimum, yielding [4,4,5]"
  },
  "notes": "Worked-example audit: The prior trophies did not match the stream. A generated variant also misleadingly aimed 9 at discard; it was rejected. Both approved bitmaps keep 9, discard 4, and show [4,4,5]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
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

[SETTING] Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by DEX] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.; Attentive reaction directed toward the checked output.

[DATA] After 8 the retained values are 4,5,8 and answer 4; after 2 they remain 4,5,8 and answer 4; after 9 they are 5,8,9 and answer 5.

[ODDITY] The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only H reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the whole stream after every arrival to read the kth value — you only ever needed k of them.)
```

## Recall probe (§15)
1. **Which room?** Trophy room with three bounded top-k trays, discarded trophies, and an answer ribbon.
2. **Who is in it, doing what?** Dex adds 8, rejects 2, and admits 9 while removing 4; H checks the three tray minima.
3. **What is impossible?** The three-slot shelf refuses 2, then evicts 4 when 9 arrives; the answer ribbon reads 4,4,5.
4. **What does it mean?** maintain a min-heap of size k=3; after each add report its minimum, yielding [4,4,5]

## Encoder notes
Worked-example audit: The prior trophies did not match the stream. A generated variant also misleadingly aimed 9 at discard; it was rejected. Both approved bitmaps keep 9, discard 4, and show [4,4,5].
