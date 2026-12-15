# Add Spaces Around Parentheses in a String — memory room

> Medium · Streams & I/O / Streams & I/O · pattern: String builder scan · O(n)
> Folder: `problems/compositor-bench/buffer/prep-streams-io-add-spaces-around-parentheses-in/` · legacy plate: `memory-scenes/problems/streams-io/parenthesis-spacing.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return it with every '(' and ')' set apart from its neighbours by exactly one space, every run of spaces reduced to one space, and no space at either end.
- **Idea:** Wrap each '(' and ')' with single spaces, collapsing runs.
- **Recipe:** on paren pad both sides; track prevSpace; trim ends
- **Tags:** design, string · **Shared code:** —

## The turn (five words)
**Pad both sides, squeeze runs.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-add-spaces-around-parentheses-in",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Sunlit compositor workshop with a typesetting roller, one input strip, and one spaced output strip.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Seven input tokens ( a ( b ) c ) are contiguous as (a(b)c); the output keeps the seven tokens in order with one intervening space.",
  "modifiers": [],
  "props": [],
  "turn": "Pad both sides, squeeze runs.",
  "oddity": "Four parenthesis tiles pass through the roller and stand individually apart without changing the a,b,c sequence.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Rebuild the text with += inside the loop — a fresh copy of everything for every single character.",
  "probe": {
    "room": "Sunlit compositor workshop with a typesetting roller, one input strip, and one spaced output strip.",
    "who": "Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.",
    "impossible": "Four parenthesis tiles pass through the roller and stand individually apart without changing the a,b,c sequence.",
    "means": "scan the string, pad each parenthesis, collapse space runs, and trim ends to produce exactly ( a ( b ) c )"
  },
  "notes": "Worked-example audit: The prior image showed only a(b) and could not substantiate the published (a(b)c) example. Both reviewed bitmaps preserve all seven symbols and the exact spaced output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_285 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit compositor workshop with a typesetting roller, one input strip, and one spaced output strip.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.; Attentive reaction directed toward the checked output.

[DATA] Seven input tokens ( a ( b ) c ) are contiguous as (a(b)c); the output keeps the seven tokens in order with one intervening space.

[ODDITY] Four parenthesis tiles pass through the roller and stand individually apart without changing the a,b,c sequence.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Rebuild the text with += inside the loop — a fresh copy of everything for every single character.)
```

## Recall probe (§15)
1. **Which room?** Sunlit compositor workshop with a typesetting roller, one input strip, and one spaced output strip.
2. **Who is in it, doing what?** Buffer turns the exact input strip into seven separated output tiles while Tya checks their order.
3. **What is impossible?** Four parenthesis tiles pass through the roller and stand individually apart without changing the a,b,c sequence.
4. **What does it mean?** scan the string, pad each parenthesis, collapse space runs, and trim ends to produce exactly ( a ( b ) c )

## Encoder notes
Worked-example audit: The prior image showed only a(b) and could not substantiate the published (a(b)c) example. Both reviewed bitmaps preserve all seven symbols and the exact spaced output.
