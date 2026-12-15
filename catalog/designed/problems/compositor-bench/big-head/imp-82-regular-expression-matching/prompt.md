# Regular Expression Matching — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Memoized DFS · O(m·n)
> Folder: `problems/compositor-bench/big-head/imp-82-regular-expression-matching/` · legacy plate: `memory-scenes/problems/dynamic-programming/regular-expression-matching.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s and a pattern p in which '.' matches any single character and '*' matches zero or more copies of the element just before it, return true if p matches the entire string s (not just a prefix), else false.
- **Idea:** btIsMatch(i,j) = does s[i:] match p[j:]? Handle '.' and '*'.
- **Recipe:** Memoized DFS; btIsMatch(i,j) = does s[i:] match p[j:]? Handle '.' and '*'
- **Tags:** dynamic-programming, string · **Shared code:** —

## The turn (five words)
**Star means skip or consume**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-82-regular-expression-matching",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "A cramped print shop: one long tile rail on the compositor's bench, type cases stacked beneath it.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin, shoulders at most one-third head width; points to the filled cached answer jar beside the two separated text and pattern rails.",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it."
  },
  "support": [
    {
      "owner": "badger",
      "beacon": null,
      "performer": null,
      "doing": "Tunnelling the skip branch to its bottom under the bench, a chalk X at the mouth of an exhausted tunnel, the consume branch still dark ahead",
      "face": "Determination — brows down and in, lower lip pushed out over a set jaw, pickaxe mid-swing, headlamp steady on the work"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Holding the short pattern rail under the long text rail and sliding it forward along the tiles",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands laying the next tile straight"
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Two tiles A, A on the long rail; the short pattern rail beneath holds A and a star tile; four small jars under them.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the one bare jar under the current pairing — the slot exists but nothing is computed in it yet"
    }
  ],
  "turn": "Star means skip or consume",
  "oddity": "Two warm arcs spring from the A star pattern pair to the two A text tiles, showing the star consuming both before the cached answer jar glows green.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; one low lamp deep behind the rail is the room's single source, raking along the tiles",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Expand every possible star count and re-match from the start — the same (i, j) pairing walked exponentially often.",
  "probe": {
    "room": "the print shop bench with a long tile rail and a short rail under it",
    "who": "the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; a big-headed small girl with a finger on an earlier jar, a miner badger tunnelling, a tortoise on the rails",
    "impossible": "two golden arcs carrying the A star pattern across both text A tiles into a green cached answer",
    "means": "a* may skip or consume another a; consuming both characters makes aa match the full pattern"
  },
  "notes": "Three rules fire: memoized DP (big-head), the recursive descent through the branches (Badger — DFS is binding), and strings (Buffer, here on his matching verb, the short pattern rail). Big Idea whispers the memo, and the ladder puts paradigm above traversal, so big-head anchors and both owners stay as support. Room is at the three-character cap with fired rules alone, so no witness fits: state-forward exemption named — element count 7 (Tya, Badger, Buffer, the tiles-and-jars group, the oddity, rug, climb); big-head keeps its state face, Badger and Buffer their owner faces. Tya cast because a big head reads fastest on the smallest frame. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_455 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cramped print shop: one long tile rail on the compositor's bench, type cases stacked beneath it.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin, shoulders at most one-third head width; points to the filled cached answer jar beside the two separated text and pattern rails.; Calm already-know-it: brows level.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunnelling the skip branch to its bottom under the bench, a chalk X at the mouth of an exhausted tunnel, the consume branch still dark ahead; Determination — brows down and in, lower lip pushed out over a set jaw.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Holding the short pattern rail under the long text rail and sliding it forward along the tiles; Unbothered serenity — half-lidded, tiny smile.

[MODIFIERS] cross-empty-slot: the one bare jar under the current pairing — the slot exists but nothing is computed in it yet

[DATA] Two tiles A, A on the long rail; the short pattern rail beneath holds A and a star tile; four small jars under them.

[ODDITY] Two warm arcs spring from the A star pattern pair to the two A text tiles, showing the star consuming both before the cached answer jar glows green.

[TONE] hushed wonder, theatrical: Cool dimness; one low lamp deep behind the rail is the room's single source, raking along the tiles. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Expand every possible star count and re-match from the start — the same (i, j) pairing walked exponentially often.)
```

## Recall probe (§15)
1. **Which room?** the print shop bench with a long tile rail and a short rail under it
2. **Who is in it, doing what?** the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; a big-headed small girl with a finger on an earlier jar, a miner badger tunnelling, a tortoise on the rails
3. **What is impossible?** two golden arcs carrying the A star pattern across both text A tiles into a green cached answer
4. **What does it mean?** a* may skip or consume another a; consuming both characters makes aa match the full pattern

## Encoder notes
Three rules fire: memoized DP (big-head), the recursive descent through the branches (Badger — DFS is binding), and strings (Buffer, here on his matching verb, the short pattern rail). Big Idea whispers the memo, and the ladder puts paradigm above traversal, so big-head anchors and both owners stay as support. Room is at the three-character cap with fired rules alone, so no witness fits: state-forward exemption named — element count 7 (Tya, Badger, Buffer, the tiles-and-jars group, the oddity, rug, climb); big-head keeps its state face, Badger and Buffer their owner faces. Tya cast because a big head reads fastest on the smallest frame. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body.
