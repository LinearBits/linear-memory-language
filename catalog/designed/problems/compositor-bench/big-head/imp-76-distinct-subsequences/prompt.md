# Distinct Subsequences — memory room

> Hard · Dynamic Programming / Reference problems · pattern: 2D DP distinct subsequences · O(m*n)
> Folder: `problems/compositor-bench/big-head/imp-76-distinct-subsequences/` · legacy plate: `memory-scenes/problems/dynamic-programming/distinct-subsequences.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings s and t, return the number of distinct subsequences of s that equal t. Two subsequences are different when they use different index positions of s.
- **Idea:** dp[i][j] = ways s[:i] forms t[:j]; add diagonal when chars match.
- **Recipe:** 2D DP distinct subsequences; dp[i][j] = ways s[:i] forms t[:j]; add diagonal when chars match
- **Tags:** dynamic-programming, string · **Shared code:** memo-hit, dp-transition

## The turn (five words)
**Skip it, or use it.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-76-distinct-subsequences",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Bindery bench: two parallel tile rails, one long and one short, under a rack of jar shelves; brick walls.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "dex",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing with both hands between the source and target rails at the three source b positions.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the upper source rail with letters R A B B B I T",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, the tile held perfectly level"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower target rail with letters R A B B I T",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even"
    }
  ],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The source rail reads r a b b b i t and the target rail reads r a b b i t; choosing two of the three source b tiles gives exactly 3 distinct subsequences.",
  "modifiers": [],
  "props": [],
  "turn": "Skip it, or use it.",
  "oddity": "Three source b tiles glow while golden choices branch toward the two target b slots beneath them.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Even cool workshop wash from the door side; paper dust in the air; steady flat light on both rails.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Generate every subsequence of the source and compare each to the target — exponential for a two-term table.",
  "probe": {
    "room": "the bindery bench with a long rail and a short rail under jar shelves",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy between the rails, two tortoises holding up matching tiles",
    "impossible": "three source b tiles glowing and branching toward two target b slots",
    "means": "carry the count down from the row above, and add the diagonal when the two tiles match"
  },
  "notes": "Rules fired: big-head (the 2D table built from the row above and the diagonal) and Buffer twice — two strings compared character by character is the two-Buffer combo. The Big Idea sentence names the table, so big-head anchors and the two Buffers support the shared comparison rather than co-anchoring. Three characters, at cap: big-head is a state beacon and Buffer may never witness, so no reaction face — state-forward exemption named, every character in frame carrying an owner or state face the inference needs. Dex cast for variety; he stars no neighbouring room. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_393 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bindery bench: two parallel tile rails, one long and one short, under a rack of jar shelves; brick walls.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:big-head performed by DEX] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing with both hands between the source and target rails at the three source b positions.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper source rail with letters R A B B B I T; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, the tile held perfectly level

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower target rail with letters R A B B I T; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even

[DATA] The source rail reads r a b b b i t and the target rail reads r a b b i t; choosing two of the three source b tiles gives exactly 3 distinct subsequences.

[ODDITY] Three source b tiles glow while golden choices branch toward the two target b slots beneath them.

[TONE] steady craft, medium: Even cool workshop wash from the door side; paper dust in the air; steady flat light on both rails.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every subsequence of the source and compare each to the target — exponential for a two-term table.)
```

## Recall probe (§15)
1. **Which room?** the bindery bench with a long rail and a short rail under jar shelves
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy between the rails, two tortoises holding up matching tiles
3. **What is impossible?** three source b tiles glowing and branching toward two target b slots
4. **What does it mean?** carry the count down from the row above, and add the diagonal when the two tiles match

## Encoder notes
Rules fired: big-head (the 2D table built from the row above and the diagonal) and Buffer twice — two strings compared character by character is the two-Buffer combo. The Big Idea sentence names the table, so big-head anchors and the two Buffers support the shared comparison rather than co-anchoring. Three characters, at cap: big-head is a state beacon and Buffer may never witness, so no reaction face — state-forward exemption named, every character in frame carrying an owner or state face the inference needs. Dex cast for variety; he stars no neighbouring room. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
