# Longest Valid Parentheses — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Stack · O(n)
> Folder: `problems/plate-tower/buffer/imp-69-longest-valid-parentheses/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-valid-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s made only of '(' and ')', return the length of its longest contiguous substring that is a well-formed parentheses string, or 0 if there is none.
- **Idea:** Stack of indices; pop on ')', update max span from new top.
- **Recipe:** Stack; Stack of indices; pop on ')', update max span from new top
- **Tags:** dynamic-programming, stack · **Shared code:** dequeue, enqueue, running-best

## The turn (five words)
**Span measured from surviving base.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-69-longest-valid-parentheses",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Walkable print-shop back room with one compact bracket rail and index-plate tower at mid-depth, receding presses and an open far door.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Calm Buffer sets the third close tile on the rail with a bandaged working arm; Link watches the surviving index stack and measuring tape.",
    "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even, the tile set perfectly straight."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "watching the tape and plate tower from beside the rail, one hand near his chin",
    "face": "Startled attention — eyes wide, mouth slightly open, head turned toward the self-measuring tape"
  },
  "null_marker": null,
  "data": "Exactly three tiles read ( ( ) at indices 0,1,2. Stack sentinel -1 and surviving index 0 remain; popped index 1 lies flat. A brass tape measures only indices 1..2, giving longest span 2; tile 0 stays muted.",
  "modifiers": [],
  "props": [
    {
      "id": "plate-and-lid",
      "where": "a two-plate surviving tower -1 under 0, with popped plate 1 lying flat beside it"
    },
    {
      "id": "high-water-peg",
      "where": "single numeral 2 medallion under the measured valid pair"
    }
  ],
  "turn": "Span measured from surviving base.",
  "oddity": "A tape attached to surviving index zero measures only the following valid pair at indices one and two while the earlier unmatched open remains muted.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One warm overhead print-shop lamp keys the rail; deep presses remain secondary.",
    "deepSource": false
  },
  "probe": {
    "room": "the deep print-shop bracket rail beside an index-plate tower",
    "who": "Buffer sets the final close while Link watches the brass tape",
    "impossible": "the surviving zero plate anchors a tape measuring only indices one through two",
    "means": "push open indices, pop on a close, and measure from the surviving stack top; for ((), the valid suffix length is two"
  },
  "notes": "The designated Go reference uses a stack of indices initialized with sentinel -1, not a DP table. For input ((), it pushes indices 0 and 1, pops 1 at close index 2, and measures 2-0=2 from surviving index 0. The first open remains unmatched; only the last two tiles form the longest valid contiguous substring. The plate tower shows -1 and 0, with popped 1 flat beside it. Worst-case O(n) time and O(n) stack space; living green moss follows one continuous floor route through the print shop. Hard rug has three countable stripes. Five small texture marks sit on wall, rail, Buffer, rug and floor. Framed staircase pictures from the old plate were removed.",
  "grammar": "v2.15",
  "danger": {
    "complexity": "O(n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline side-wall plaster crack"
    },
    {
      "surface": "furniture",
      "detail": "chipped rail lip by stack base",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Buffer working arm"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark doorway floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../../memory-language/characters/link/link.md)
- Prop: [`plate-and-lid`](../../../../../assets/props/plate-and-lid/prompt.md) — matching pairs on a stack
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_382 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable print-shop back room with one compact bracket rail and index-plate tower at mid-depth, receding presses and an open far door.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Calm Buffer sets the third close tile on the rail with a bandaged working arm; Link watches the surviving index stack and measuring tape.; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even, the tile set perfectly straight.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — watching the tape and plate tower from beside the rail, one hand near his chin; Startled attention — eyes wide, mouth slightly open, head turned toward the self-measuring tape

[MODIFIERS] plate-and-lid: a two-plate surviving tower -1 under 0, with popped plate 1 lying flat beside it · high-water-peg: single numeral 2 medallion under the measured valid pair

[DATA] Exactly three tiles read ( ( ) at indices 0,1,2. Stack sentinel -1 and surviving index 0 remain; popped index 1 lies flat. A brass tape measures only indices 1..2, giving longest span 2; tile 0 stays muted.

[ODDITY] A tape attached to surviving index zero measures only the following valid pair at indices one and two while the earlier unmatched open remains muted.

[TONE] quiet suspense, medium: One warm overhead print-shop lamp keys the rail; deep presses remain secondary. Only LINK reacts. Preserve each authored expression: BUFFER: Unbothered serenity — half-lidded eyes, tiny smile; LINK: Startled attention — eyes wide, mouth slightly open.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline side-wall plaster crack; chipped rail lip by stack base; bandage on Buffer working arm; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the deep print-shop bracket rail beside an index-plate tower
2. **Who is in it, doing what?** Buffer sets the final close while Link watches the brass tape
3. **What is impossible?** the surviving zero plate anchors a tape measuring only indices one through two
4. **What does it mean?** push open indices, pop on a close, and measure from the surviving stack top; for ((), the valid suffix length is two

## Encoder notes
The designated Go reference uses a stack of indices initialized with sentinel -1, not a DP table. For input ((), it pushes indices 0 and 1, pops 1 at close index 2, and measures 2-0=2 from surviving index 0. The first open remains unmatched; only the last two tiles form the longest valid contiguous substring. The plate tower shows -1 and 0, with popped 1 flat beside it. Worst-case O(n) time and O(n) stack space; living green moss follows one continuous floor route through the print shop. Hard rug has three countable stripes. Five small texture marks sit on wall, rail, Buffer, rug and floor. Framed staircase pictures from the old plate were removed.
