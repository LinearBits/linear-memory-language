# Check if An Original String Exists Given Two Encoded Strings — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Memoized DFS (i, j, diff) · O(m·n·2000)
> Folder: `problems/compositor-bench/big-head/imp-57-check-if-an-original-string-exists-given-two-enc/` · legacy plate: `memory-scenes/problems/dynamic-programming/original-string-exists.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** A lowercase original string is encoded by splitting it into non-empty pieces and replacing any of those pieces with their lengths written in decimal. Given two encoded strings s1 and s2 (lowercase letters and digits 1–9), return true if some original string could be encoded as both, otherwise false.
- **Idea:** Parse digit runs on either side; reconcile diff with letter consumption.
- **Recipe:** Memoized DFS (i, j, diff); Parse digit runs on either side; reconcile diff with letter consumption
- **Tags:** dynamic-programming, string · **Shared code:** guard-empty, dequeue, enqueue, visited-mark, memo-hit

## The turn (five words)
**Digits are debt, not letters.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-57-check-if-an-original-string-exists-given-two-enc",
  "grammar": "v2.17",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "A walkable brick-vaulted print shop with two bench rails, memo jars, receding presses and an open far doorway.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "dex",
    "action": "Top-down: Dex’s whole head widens 1.5x and rises 1.3x over a visible pencil-thin body; he holds the cached jar beside the 2/e/e gap.",
    "face": "Calm already-know-it: half-lidded eyes, small closed smile, gaze on the cached answer and spanned letters."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the upper l, 2, t rail while the digit 2 spans the lower letters",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower l, e, e, t rail as the upper 2 spans both e tiles",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the rail"
    }
  ],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Upper l, 2, t; lower l, e, e, t. The 2 spans exactly the two e tiles; matching l and t close the debt at zero. The answer jar glints green without words.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the one bare answer jar on the shelf — the (i, j, diff) key not yet computed"
    }
  ],
  "turn": "Digits are debt, not letters.",
  "oddity": "The upper 2 stretches one short golden brace over exactly two lower e tiles; the same resolved debt gives the unlabeled memo jar a small green glint.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One warm overhead bench lamp keys the rail gap; deeper print-shop fixtures remain subordinate.",
    "deepSource": true
  },
  "danger": {
    "complexity": "O(m·n·2000)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "branched side-wall plaster crack"
    },
    {
      "surface": "asset",
      "detail": "chipped bench lip beside 2",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Buffer knee"
    },
    {
      "surface": "rug",
      "detail": "short frayed rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark floor scuff by threshold"
    }
  ],
  "trap": "Expand both encodings into every possible original string and compare — the digit runs blow the count past any machine.",
  "probe": {
    "room": "the deep brick-vaulted print shop with two complete small letter rails and a memo shelf",
    "who": "large-minded Dex holds one remembered jar while two serene Buffers steady the rails",
    "impossible": "the upper 2 spans the two lower e tiles as one memo jar gives a small success glint",
    "means": "memoize (i, j, diff); a digit run creates unmatched-letter debt, letters pay it down, and matched end positions with zero debt succeed"
  },
  "notes": "The designated Go solution memoizes boolean results by (i,j,diff). For s1=l2t and s2=leet, the l letters match, the upper digit adds debt 2, the two lower e letters reduce it to 0, and the final t letters match, so the result is true. Digit runs may be parsed to several lengths; the image freezes the successful one-digit branch and does not promise every parse succeeds. Catalog bounds are O(m·n·2000) time and space in the bounded debt-state model, worst-case; the green route means linear traversal of total bounded states, not O(m+n). Top-down big-head anchors; both Buffers support the separate rails. The jar has no written Boolean. Memoization head grows in both width and height, not hair alone. The (i,j,diff) map key is a tuple, not a 3-D array, so Dex has no dimension clone."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [DEX](../../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`cross-empty-slot`](../../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n·2000) (worst-case); family O(n)
- Trap door: [`trap-door`](../../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_490 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A walkable brick-vaulted print shop with two bench rails, memo jars, receding presses and an open far doorway.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:big-head performed by DEX] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down: Dex’s whole head widens 1.5x and rises 1.3x over a visible pencil-thin body; he holds the cached jar beside the 2/e/e gap.; Calm already-know-it: half-lidded eyes, small closed smile, gaze on the cached answer and spanned letters.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper l, 2, t rail while the digit 2 spans the lower letters; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower l, e, e, t rail as the upper 2 spans both e tiles; Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the rail

[MODIFIERS] cross-empty-slot: the one bare answer jar on the shelf — the (i, j, diff) key not yet computed

[DATA] Upper l, 2, t; lower l, e, e, t. The 2 spans exactly the two e tiles; matching l and t close the debt at zero. The answer jar glints green without words.

[ODDITY] The upper 2 stretches one short golden brace over exactly two lower e tiles; the same resolved debt gives the unlabeled memo jar a small green glint.

[TONE] quiet suspense, medium: One warm overhead bench lamp keys the rail gap; deeper print-shop fixtures remain subordinate. The single primary source sits deep in the room, not at the door (deep-source exception, named). Preserve each authored expression: BUFFER 1: Serene tile-laying: lids half-closed, tiny closed smile; BUFFER 2: Serene tile-laying: lids half-closed, tiny closed smile; DEX: Calm already-know-it: half-lidded eyes, small closed smile.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Expand both encodings into every possible original string and compare — the digit runs blow the count past any machine.)

[TEXTURE] branched side-wall plaster crack; chipped bench lip beside 2; bandage on Buffer knee; short frayed rug corner; dark floor scuff by threshold.
```

## Recall probe (§15)
1. **Which room?** the deep brick-vaulted print shop with two complete small letter rails and a memo shelf
2. **Who is in it, doing what?** large-minded Dex holds one remembered jar while two serene Buffers steady the rails
3. **What is impossible?** the upper 2 spans the two lower e tiles as one memo jar gives a small success glint
4. **What does it mean?** memoize (i, j, diff); a digit run creates unmatched-letter debt, letters pay it down, and matched end positions with zero debt succeed

## Encoder notes
The designated Go solution memoizes boolean results by (i,j,diff). For s1=l2t and s2=leet, the l letters match, the upper digit adds debt 2, the two lower e letters reduce it to 0, and the final t letters match, so the result is true. Digit runs may be parsed to several lengths; the image freezes the successful one-digit branch and does not promise every parse succeeds. Catalog bounds are O(m·n·2000) time and space in the bounded debt-state model, worst-case; the green route means linear traversal of total bounded states, not O(m+n). Top-down big-head anchors; both Buffers support the separate rails. The jar has no written Boolean. Memoization head grows in both width and height, not hair alone. The (i,j,diff) map key is a tuple, not a 3-D array, so Dex has no dimension clone.
