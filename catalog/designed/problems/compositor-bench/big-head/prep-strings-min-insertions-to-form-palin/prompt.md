# Minimum Insertions to Form a Palindrome — memory room

> Medium · Strings / Strings · pattern: DP palindrome · O(n^2)
> Folder: `problems/compositor-bench/big-head/prep-strings-min-insertions-to-form-palin/` · legacy plate: `memory-scenes/problems/strings/min-insertions-to-form-palin.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the minimum number of characters that must be inserted (at any positions) to make s a palindrome.
- **Idea:** Answer is n minus the longest palindromic subsequence.
- **Recipe:** LPS interval DP; match -> +2 inside, else max(drop end); n-dp[0][n-1]
- **Tags:** string · **Shared code:** running-best, prefix-sum, dp-transition

## The turn (five words)
**matching ends add two inside**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-min-insertions-to-form-palin",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Low tile room: the rail on the bench, a stepped triangle of small jars on the shelf above, one jar per span.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Tya, head twice canon, body half height, fingertip on the inner span's jar, other hand holding the current span's jar beneath the two end tiles the Buffers raise.",
    "face": "Calm already-know-it: brows level and relaxed, lids half-lowered, small closed smile, head tilted toward the inner jar, weight still on both feet."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the span's left end tile m, lifting it toward his twin at the other end",
      "face": "serene: half-lidded, tiny smile, deliberate hands"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the span's right end tile m, lifting it toward his twin; the two tiles identical",
      "face": "serene: half-lidded, tiny smile, deliberate hands"
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "the rail m b a d m; the jar triangle on the shelf, one pebble in each diagonal jar, the inner span's jar holding one, the current jar receiving",
  "modifiers": [],
  "props": [],
  "turn": "matching ends add two inside",
  "oddity": "The two matching end tiles slide out of the Buffers' grips through the air into Tya's jar, settling on the inner jar's pebbles already inside.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim room; the lit jar shelf and rail are the single primary source, slow dust, wide stillness",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n^2)"
  },
  "trap": "greedily insert at whichever end mismatches first — it is the LPS length you need, n minus it",
  "probe": {
    "room": "a low tile room with a stepped triangle of jars on the shelf above the rail",
    "who": "a big-headed small girl with a fingertip on an inner jar, two tortoises raising the span's end tiles",
    "impossible": "the two matching end tiles flying out of the tortoises' hands into her jar",
    "means": "dp over spans: ends match, inner plus two; else max of dropping either end; answer n minus dp[0][n-1]"
  },
  "notes": "Rules fired: big-head (interval DP table) anchors by the Big Idea; Buffer twice (two ends of one span compared char by char, the palindrome combo) as a support pair sharing one action, so no long-arms. Big-head is a state beacon, never replaced; Tya cast for the smallest frame (spread law keeps Leo and Ness off a third big-head). Element count 7 at cap (Tya, two Buffers, jar table, oddity, rug, climb), so the state-forward exemption is named: no witness, every body carries an inference; the oddity is an event. The jar triangle is the staged DATA group (table of earlier answers); the rail is the input."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_408 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Low tile room: the rail on the bench, a stepped triangle of small jars on the shelf above, one jar per span.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Tya, head twice canon, body half height, fingertip on the inner span's jar, other hand holding the current span's jar beneath the two end tiles the Buffers raise.; Calm already-know-it: brows level and relaxed, lids half-lowered, small closed smile, head tilted toward the inner jar, weight still on both feet.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the span's left end tile m, lifting it toward his twin at the other end; serene: half-lidded, tiny smile, deliberate hands

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the span's right end tile m, lifting it toward his twin; the two tiles identical; serene: half-lidded, tiny smile, deliberate hands

[DATA] the rail m b a d m; the jar triangle on the shelf, one pebble in each diagonal jar, the inner span's jar holding one, the current jar receiving

[ODDITY] The two matching end tiles slide out of the Buffers' grips through the air into Tya's jar, settling on the inner jar's pebbles already inside.

[TONE] hushed wonder, theatrical: cool dim room; the lit jar shelf and rail are the single primary source, slow dust, wide stillness. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (greedily insert at whichever end mismatches first — it is the LPS length you need, n minus it)
```

## Recall probe (§15)
1. **Which room?** a low tile room with a stepped triangle of jars on the shelf above the rail
2. **Who is in it, doing what?** a big-headed small girl with a fingertip on an inner jar, two tortoises raising the span's end tiles
3. **What is impossible?** the two matching end tiles flying out of the tortoises' hands into her jar
4. **What does it mean?** dp over spans: ends match, inner plus two; else max of dropping either end; answer n minus dp[0][n-1]

## Encoder notes
Rules fired: big-head (interval DP table) anchors by the Big Idea; Buffer twice (two ends of one span compared char by char, the palindrome combo) as a support pair sharing one action, so no long-arms. Big-head is a state beacon, never replaced; Tya cast for the smallest frame (spread law keeps Leo and Ness off a third big-head). Element count 7 at cap (Tya, two Buffers, jar table, oddity, rug, climb), so the state-forward exemption is named: no witness, every body carries an inference; the oddity is an event. The jar triangle is the staged DATA group (table of earlier answers); the rail is the input.
