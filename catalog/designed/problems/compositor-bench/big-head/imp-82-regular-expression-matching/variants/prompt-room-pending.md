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

## Room spec (grammar v2.17)
```json
{
  "id": "imp-82-regular-expression-matching",
  "grammar": "v2.17",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Cramped print shop with two tile rails on a bench and type cases behind.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Top-down memoization: Tya and her identical full-size twin each have a whole cranium at least 1.5x canonical width and 1.3x crown-to-chin height above a visible pencil-thin body, at least 3:1 head to body. They attend text and pattern indices at one cached answer jar.",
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
  "dimensionClones": {
    "rank": 2,
    "human": "tya",
    "positions": [
      "Tya at text-index row",
      "identical Tya at pattern-index column"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Text rail A A; pattern rail A *. One cached green-success jar and one still-empty jar sit beside four small state jars.",
  "modifiers": [],
  "props": [],
  "turn": "Star means skip or consume",
  "oddity": "Two golden arcs carry the A-star pattern across both text A tiles into one green cached answer.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; one low lamp deep behind the rail is the room's single source, raking along the tiles",
    "deepSource": true
  },
  "probe": {
    "room": "the print shop bench with a long tile rail and a short rail under it",
    "who": "the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; a big-headed small girl with a finger on an earlier jar, a miner badger tunnelling, a tortoise on the rails; the identical full-size tya twin attends the second array dimension.",
    "impossible": "two golden arcs carrying the A star pattern across both text A tiles into a green cached answer",
    "means": "a* may skip or consume another a; consuming both characters makes aa match the full pattern"
  },
  "notes": "Text aa matches pattern a*: the star can skip its atom or consume a matching a while keeping the same pattern index. Here two consuming steps reach the successful full match; one memo jar glows green and one uncomputed jar remains empty. The Go reference memoizes each (text index, pattern index) once, giving O(m·n) time and space. Array-dimension cue: The top-down memo table is two-dimensional by text and pattern indices. Exactly two full-size identical tya figures occupy its two directions; they are not minions. Fired-rule overflow: the two full-size Tya copies plus required Badger and Buffer make four characters. Both memoization heads grow in width and height, not hair alone.",
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "fine crack behind typecase"
    },
    {
      "surface": "furniture",
      "detail": "chipped bench near corner",
      "nearCue": true
    },
    {
      "surface": "asset",
      "detail": "faint scuff on empty glass jar"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "person",
      "detail": "cloth bandage on Tya finger"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../../memory-language/characters/tya/tya.md)
- Support owner: [BADGER](../../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_528 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cramped print shop with two tile rails on a bench and type cases behind.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down memoization: Tya and her identical full-size twin each have a whole cranium at least 1.5x canonical width and 1.3x crown-to-chin height above a visible pencil-thin body, at least 3:1 head to body. They attend text and pattern indices at one cached answer jar.; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunnelling the skip branch to its bottom under the bench, a chalk X at the mouth of an exhausted tunnel, the consume branch still dark ahead; Determination — brows down and in, lower lip pushed out over a set jaw, pickaxe mid-swing, headlamp steady on the work

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Holding the short pattern rail under the long text rail and sliding it forward along the tiles; Unbothered serenity — half-lidded, tiny smile, deliberate hands laying the next tile straight

[DIMENSIONS] 2D array: tya plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Tya at text-index row; identical Tya at pattern-index column. Keep the array and answer uncovered.

[DATA] Text rail A A; pattern rail A *. One cached green-success jar and one still-empty jar sit beside four small state jars.

[ODDITY] Two golden arcs carry the A-star pattern across both text A tiles into one green cached answer.

[TONE] hushed wonder, theatrical: Cool dimness; one low lamp deep behind the rail is the room's single source, raking along the tiles. The single primary source sits deep in the room, not at the door (deep-source exception, named). Preserve each authored expression: BADGER: lower lip pushed out over a set jaw; BUFFER: Unbothered serenity — half-lidded, tiny smile; TYA: lids half-lowered, small closed smile.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] fine crack behind typecase; chipped bench near corner; faint scuff on empty glass jar; frayed near rug corner; cloth bandage on Tya finger.
```

## Recall probe (§15)
1. **Which room?** the print shop bench with a long tile rail and a short rail under it
2. **Who is in it, doing what?** the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; a big-headed small girl with a finger on an earlier jar, a miner badger tunnelling, a tortoise on the rails; the identical full-size tya twin attends the second array dimension.
3. **What is impossible?** two golden arcs carrying the A star pattern across both text A tiles into a green cached answer
4. **What does it mean?** a* may skip or consume another a; consuming both characters makes aa match the full pattern

## Encoder notes
Text aa matches pattern a*: the star can skip its atom or consume a matching a while keeping the same pattern index. Here two consuming steps reach the successful full match; one memo jar glows green and one uncomputed jar remains empty. The Go reference memoizes each (text index, pattern index) once, giving O(m·n) time and space. Array-dimension cue: The top-down memo table is two-dimensional by text and pattern indices. Exactly two full-size identical tya figures occupy its two directions; they are not minions. Fired-rule overflow: the two full-size Tya copies plus required Badger and Buffer make four characters. Both memoization heads grow in width and height, not hair alone.
