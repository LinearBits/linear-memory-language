# Valid Palindrome III — memory room

> Hard · Dynamic Programming / Reference problems · pattern: LPS space-optimized DP · O(n²)
> Folder: `problems/compositor-bench/big-head/imp-85-valid-palindrome-iii/` · legacy plate: `memory-scenes/problems/dynamic-programming/valid-palindrome-iii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s and an integer k, return true if s is a k-palindrome, meaning it can become a palindrome by deleting at most k of its characters, and false otherwise.
- **Idea:** Rolling dp[j] = longest palindromic subsequence of s[i..j] while row i is filled.
- **Recipe:** LPS space-optimized DP; Rolling dp[j] = longest palindromic subsequence of s[i..j] while row i is filled
- **Tags:** dynamic-programming, string · **Shared code:** dp-transition

## The turn (five words)
**Keep the longest palindromic subsequence**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-85-valid-palindrome-iii",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "A seaside compositor's bench: one long tile rail with an under-shelf of pebble jars, salt-bleached walls.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "ness",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; points at the seven-letter rail and the four pairing arcs over the selected palindrome.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "At the rail's far end, lifting his end tile and holding it up toward the other tortoise",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "At the rail's near end, lifting the matching end tile and holding it up along the rail",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Seven source tiles read a b c d e c a; crossing out b and e leaves a c d c a, a palindrome of length 5, so 2 deletions meet k = 2.",
  "modifiers": [],
  "props": [],
  "turn": "Keep the longest palindromic subsequence",
  "oddity": "The two crossed-out tiles B and E dim while the remaining A C D C A tiles link themselves into mirrored pairs across the D.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One lamp pool over the rail's middle, both ends of the bench fading into cool dark, still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Try every set of up to k deletions and palindrome-test each result, instead of measuring what may be kept.",
  "probe": {
    "room": "the salt-bleached compositor's bench, tile rail over a shelf of pebble jars",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed teen detective with a finger on an earlier jar, two tortoises holding up the end tiles",
    "impossible": "B and E darkening under red deletion strokes while A C D C A pair into a palindrome",
    "means": "the longest palindromic subsequence has length 5, so n - LPS = 7 - 5 = 2 <= k"
  },
  "notes": "Two rules fire: the DP row of remembered answers (big-head — one kept row, so not the rolled sheet, which forbids a table in frame) and the two-ends-of-one-string comparison, which by the two-pointer selector is two Buffers and never long-arms or two-windows. Ladder puts paradigm above the owners' substrate rung, so big-head anchors and the two Buffers support. Fired rules fill the three-character cap, so state-forward exemption named — element count 7 (Ness, two Buffers, the tiles-and-jars group, the oddity, rug, climb); big-head keeps its state face and Buffers never witness. Ness cast for a lean frame under the big head and for spread across the batch's big-head rooms. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_423 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A seaside compositor's bench: one long tile rail with an under-shelf of pebble jars, salt-bleached walls.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; points at the seven-letter rail and the four pairing arcs over the selected palindrome.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — At the rail's far end, lifting his end tile and holding it up toward the other tortoise; Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — At the rail's near end, lifting the matching end tile and holding it up along the rail; Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight

[DATA] Seven source tiles read a b c d e c a; crossing out b and e leaves a c d c a, a palindrome of length 5, so 2 deletions meet k = 2.

[ODDITY] The two crossed-out tiles B and E dim while the remaining A C D C A tiles link themselves into mirrored pairs across the D.

[TONE] quiet suspense, medium: One lamp pool over the rail's middle, both ends of the bench fading into cool dark, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every set of up to k deletions and palindrome-test each result, instead of measuring what may be kept.)
```

## Recall probe (§15)
1. **Which room?** the salt-bleached compositor's bench, tile rail over a shelf of pebble jars
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed teen detective with a finger on an earlier jar, two tortoises holding up the end tiles
3. **What is impossible?** B and E darkening under red deletion strokes while A C D C A pair into a palindrome
4. **What does it mean?** the longest palindromic subsequence has length 5, so n - LPS = 7 - 5 = 2 <= k

## Encoder notes
Two rules fire: the DP row of remembered answers (big-head — one kept row, so not the rolled sheet, which forbids a table in frame) and the two-ends-of-one-string comparison, which by the two-pointer selector is two Buffers and never long-arms or two-windows. Ladder puts paradigm above the owners' substrate rung, so big-head anchors and the two Buffers support. Fired rules fill the three-character cap, so state-forward exemption named — element count 7 (Ness, two Buffers, the tiles-and-jars group, the oddity, rug, climb); big-head keeps its state face and Buffers never witness. Ness cast for a lean frame under the big head and for spread across the batch's big-head rooms. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
