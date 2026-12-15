# Minimum Deletions to Make String Balanced — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Single pass DP · O(n)
> Folder: `problems/compositor-bench/rolled-sheet/imp-75-minimum-deletions-to-make-string-balanced/` · legacy plate: `memory-scenes/problems/dynamic-programming/minimum-deletions-balanced.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s made only of 'a' and 'b', return the minimum number of characters to delete so that no 'b' comes before an 'a' in what remains.
- **Idea:** Track bCount and min deletions so no 'a' after 'b'.
- **Recipe:** Single pass DP; Track bCount and min deletions so no 'a' after 'b'
- **Tags:** dynamic-programming, string · **Shared code:** running-best

## The turn (five words)
**One a versus all b's.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-75-minimum-deletions-to-make-string-balanced",
  "grammar": "v2.15",
  "setting": "compositor-bench",
  "kit": "rolled-sheet",
  "settingLine": "Newspaper composing room: one long tile rail on a scarred bench, galley trays racked above, tall dusty windows.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "ness",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; beside the eight-tile rail, holding a two-mark clipboard as the third b and seventh a are crossed and the retained six-tile row settles below.",
    "face": "Direct recognition — brows gently raised, small smile, gaze on the crossed tiles and retained row; long grounded legs support the bottom-up state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the eight-letter source rail as two tiles cross out",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Eight source tiles read a a b a b b a b. Removing the b at index 2 and the a at index 6 leaves a a a b b b with two deletions.",
  "modifiers": [],
  "props": [],
  "turn": "One a versus all b's.",
  "oddity": "The third b and seventh a cross out while aaabbb settles beneath the eight-tile source; the two-mark tally remains.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late wash from the door side, dust motes lifting over the rail, chins catching the warm edge.",
    "deepSource": false
  },
  "probe": {
    "room": "the composing room's long tile rail",
    "who": "the bottom-up performer with compact upper body over long grounded legs holding a two-mark clipboard, with one tortoise steadying the source rail",
    "impossible": "the third b and seventh a crossing themselves out while six retained tiles settle into A A A B B B",
    "means": "one pass keeping deletions-so-far and the b count; take the cheaper of the two"
  },
  "notes": "The Go reference scans once with a count of seen b and a minimum-deletions tally: at each a, delete that a or earlier b values. Crossing source indexes 2 and 6 leaves aaabbb. Exact time O(n), space O(1); five small wear details remain subordinate.",
  "danger": {
    "complexity": "O(n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline crack in rear plaster"
    },
    {
      "surface": "furniture",
      "detail": "chipped bench front edge",
      "nearCue": true
    },
    {
      "surface": "asset",
      "detail": "small dent in paper bucket"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "person",
      "detail": "cloth wrap on Tya wrist"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`rolled-sheet`](../../../../../assets/beacons/rolled-sheet/prompt.md) performed by [NESS](../../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_376 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Newspaper composing room: one long tile rail on a scarred bench, galley trays racked above, tall dusty windows.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by NESS] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; beside the eight-tile rail, holding a two-mark clipboard as the third b and seventh a are crossed and the retained six-tile row settles below.; Direct recognition — brows gently raised, small smile, gaze on the crossed tiles and retained row; long grounded legs support the bottom-up state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the eight-letter source rail as two tiles cross out; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even

[DATA] Eight source tiles read a a b a b b a b. Removing the b at index 2 and the a at index 6 leaves a a a b b b with two deletions.

[ODDITY] The third b and seventh a cross out while aaabbb settles beneath the eight-tile source; the two-mark tally remains.

[TONE] warm triumph, medium: Golden late wash from the door side, dust motes lifting over the rail, chins catching the warm edge. Preserve each authored expression: BUFFER: Unbothered serenity — half-lidded eyes, tiny smile; NESS: small smile.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline crack in rear plaster; chipped bench front edge; small dent in paper bucket; frayed near rug corner; cloth wrap on Tya wrist.
```

## Recall probe (§15)
1. **Which room?** the composing room's long tile rail
2. **Who is in it, doing what?** the bottom-up performer with compact upper body over long grounded legs holding a two-mark clipboard, with one tortoise steadying the source rail
3. **What is impossible?** the third b and seventh a crossing themselves out while six retained tiles settle into A A A B B B
4. **What does it mean?** one pass keeping deletions-so-far and the b count; take the cheaper of the two

## Encoder notes
The Go reference scans once with a count of seen b and a minimum-deletions tally: at each a, delete that a or earlier b values. Crossing source indexes 2 and 6 leaves aaabbb. Exact time O(n), space O(1); five small wear details remain subordinate.
