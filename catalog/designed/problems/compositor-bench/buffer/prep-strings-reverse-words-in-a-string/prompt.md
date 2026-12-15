# Reverse Words in a String — memory room

> Easy · Strings / Strings · pattern: Split + Reverse · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-reverse-words-in-a-string/` · legacy plate: `memory-scenes/problems/strings/reverse-words-in-a-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of words separated by one or more spaces (possibly with leading or trailing spaces), return its words in reverse order joined by single spaces, with no spaces at either end.
- **Idea:** Split on whitespace, reverse the resulting word list, and join it with single spaces.
- **Recipe:** split on whitespace, reverse the word list, and join it with single spaces
- **Tags:** string · **Shared code:** window-slide, swap, binary-search-init

## The turn (five words)
**split, reverse words, rejoin**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-reverse-words-in-a-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Sunlit street-front type shop with four input word cards and a complete four-word output tray.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer guides the four input blocks THE SKY IS BLUE into output order BLUE IS SKY THE.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level toward the tray, deliberate hands, weight even mid-step."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the tray, a dustpan in his hands, eyes down at the blank dust",
    "face": "Sheepish oops: shoulders to ears, half-smile, eyes down at the crumbled blank dust at his boots."
  },
  "null_marker": null,
  "data": "Exact input \"the sky is blue\" becomes output \"blue is sky the\"; all four words appear once in each row.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the word row turned about onto the tray — last word first, standing still, no footprints"
    }
  ],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "single visible gaps between the whole-word cards"
    },
    {
      "id": "output-bench",
      "where": "the complete reversed four-word row below the input"
    }
  ],
  "turn": "split, reverse words, rejoin",
  "oddity": "The four whole-word blocks reverse their order while each word retains its letters.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "bright shopfront light, dust puffing up mid-crumble, one sheepish witness, the tortoise mid-work",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "a street-front shop with four input and four output word cards",
    "who": "Buffer guiding the reversal and Dex watching beside the bench",
    "impossible": "the word blocks rearranging themselves into the exact reverse order",
    "means": "split on whitespace, reverse the word list, join with single spaces"
  },
  "notes": "Published example: \"the sky is blue\" becomes \"blue is sky the\". Both images show the complete input and output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_272 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit street-front type shop with four input word cards and a complete four-word output tray.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer guides the four input blocks THE SKY IS BLUE into output order BLUE IS SKY THE.; Unbothered serenity: lids half-lowered, tiny closed smile, head level toward the tray, deliberate hands, weight even mid-step.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the tray, a dustpan in his hands, eyes down at the blank dust; Sheepish oops: shoulders to ears, half-smile, eyes down at the crumbled blank dust at his boots.

[MODIFIERS] reversal: the word row turned about onto the tray — last word first, standing still, no footprints · spacer-blanks: single visible gaps between the whole-word cards · output-bench: the complete reversed four-word row below the input

[DATA] Exact input "the sky is blue" becomes output "blue is sky the"; all four words appear once in each row.

[ODDITY] The four whole-word blocks reverse their order while each word retains its letters.

[TONE] comic chaos, theatrical: bright shopfront light, dust puffing up mid-crumble, one sheepish witness, the tortoise mid-work. Only DEX reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** a street-front shop with four input and four output word cards
2. **Who is in it, doing what?** Buffer guiding the reversal and Dex watching beside the bench
3. **What is impossible?** the word blocks rearranging themselves into the exact reverse order
4. **What does it mean?** split on whitespace, reverse the word list, join with single spaces

## Encoder notes
Published example: "the sky is blue" becomes "blue is sky the". Both images show the complete input and output.
