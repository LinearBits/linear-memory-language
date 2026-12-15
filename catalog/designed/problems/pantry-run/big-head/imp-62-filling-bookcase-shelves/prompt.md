# Filling Bookcase Shelves — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Bottom-Up DP · O(n²)
> Folder: `problems/pantry-run/big-head/imp-62-filling-bookcase-shelves/` · legacy plate: `memory-scenes/problems/dynamic-programming/filling-bookcase-shelves.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given books[i] = [thicknessᵢ, heightᵢ] and an integer shelfWidth, place the books on shelves in their given order, each shelf holding books of total thickness at most shelfWidth and standing as tall as its tallest book; return the minimum possible total height of the bookcase.
- **Idea:** Try each shelf start j..i; dp[i] = min height ending at book i.
- **Recipe:** Bottom-Up DP; Try each shelf start j..i; dp[i] = min height ending at book i
- **Tags:** dynamic-programming · **Shared code:** running-best, window-slide, prefix-sum, dp-transition

## The turn (five words)
**A shelf costs its tallest.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-62-filling-bookcase-shelves",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A reading-room book-cubby run under a clerestory: oak bins in one line, brass shelf-posts, an adjustable overhead board.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing along the three book-shelf heights 1, 3 and 2 above seven ordered books.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "standing beside the shelves, one hand at his chin while observing their heights",
    "face": "Measured recognition — brows raised, mouth closed, gaze on the shelf-height arrows"
  },
  "null_marker": null,
  "data": "Seven books in order have width-height pairs (1,1), (2,3), (2,3), (1,1), (1,1), (1,1), (1,2); each shelf fits width 4, and the minimum total height is 6.",
  "modifiers": [
    {
      "name": "prefix accumulation",
      "where": "a graduated brass width-gauge in her free hand, its level climbing as each book joins the current shelf"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the shelf-height arrows 1, 3 and 2 that mark the tallest spine on each shelf"
    },
    {
      "id": "lidded-run-ahead",
      "where": "the next bin's lid stays shut where the width gauge overflows — the inner loop breaks there"
    }
  ],
  "turn": "A shelf costs its tallest.",
  "oddity": "Shelf-height arrows light up one, three and two beside the fixed groups of books, adding themselves to the result plaque 6.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Cool even daylight from the clerestory washing the whole run door-side; dust drifting, no lamp lit.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Fill every shelf as full as it will go — a greedy shelf can trap a tall book and cost more total height.",
  "probe": {
    "room": "the reading-room book-cubby run under a clerestory",
    "who": "the bottom-up performer with compact upper body over long grounded legs, a pink-hoodie girl pointing at three shelf heights and a tall man watching",
    "impossible": "three shelf-height arrows lighting 1, 3 and 2 and adding themselves to the result plaque 6",
    "means": "dp[i] = min over shelf starts j of dp[j-1] + the tallest book in j..i, while the width fits"
  },
  "notes": "Rules fired: bottom-up DP (big-head), with the running width as the prefix-accumulation modifier and the running shelf height as the best-so-far peg — both modifiers/props, never a second focal action. One anchor-grade rule, so no tiebreak. Cast Tya: the smallest frame reads a big head fastest, and Leo starred the neighbour. Causal oddity under her hand, so H carries the one reaction. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_379 words after the style block, budget 415 · faces compressed to their tell · dropped from the tail: [TRAP]. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A reading-room book-cubby run under a clerestory: oak bins in one line, brass shelf-posts, an adjustable overhead board.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing along the three book-shelf heights 1, 3 and 2 above seven ordered books.; Calm upward build: brows level.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — standing beside the shelves, one hand at his chin while observing their heights; Measured recognition — brows raised, mouth closed, gaze on the shelf-height arrows

[MODIFIERS] prefix accumulation: a graduated brass width-gauge in her free hand, its level climbing as each book joins the current shelf · high-water-peg: the shelf-height arrows 1, 3 and 2 that mark the tallest spine on each shelf · lidded-run-ahead: the next bin's lid stays shut where the width gauge overflows — the inner loop breaks there

[DATA] Seven books in order have width-height pairs (1,1), (2,3), (2,3), (1,1), (1,1), (1,1), (1,2); each shelf fits width 4, and the minimum total height is 6.

[ODDITY] Shelf-height arrows light up one, three and two beside the fixed groups of books, adding themselves to the result plaque 6.

[TONE] steady craft, medium: Cool even daylight from the clerestory washing the whole run door-side; dust drifting, no lamp lit. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the reading-room book-cubby run under a clerestory
2. **Who is in it, doing what?** the bottom-up performer with compact upper body over long grounded legs, a pink-hoodie girl pointing at three shelf heights and a tall man watching
3. **What is impossible?** three shelf-height arrows lighting 1, 3 and 2 and adding themselves to the result plaque 6
4. **What does it mean?** dp[i] = min over shelf starts j of dp[j-1] + the tallest book in j..i, while the width fits

## Encoder notes
Rules fired: bottom-up DP (big-head), with the running width as the prefix-accumulation modifier and the running shelf height as the best-so-far peg — both modifiers/props, never a second focal action. One anchor-grade rule, so no tiebreak. Cast Tya: the smallest frame reads a big head fastest, and Leo starred the neighbour. Causal oddity under her hand, so H carries the one reaction. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
