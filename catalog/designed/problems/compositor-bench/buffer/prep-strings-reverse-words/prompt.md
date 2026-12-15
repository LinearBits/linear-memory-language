# Reverse words — memory room

> Medium · Strings / Strings · pattern: Reverse in place · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-reverse-words/` · legacy plate: `memory-scenes/problems/strings/reverse-words.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of words separated by spaces, return s with its words in reverse order and its leading and trailing spaces removed; each gap between two words keeps its width ("a good day" → "day good a").
- **Idea:** Reverse the whole string, then reverse each word back.
- **Recipe:** trim; rev(all); rev(each word span)
- **Tags:** string · **Shared code:** window-slide, swap, two-pointer-move

## The turn (five words)
**reverse all, then each word**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-reverse-words",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Sunlit compositor bench with three input word blocks and three reversed output word blocks.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer guides the exact three-word transformation from THE SKY IS to IS SKY THE.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level over the slot, deliberate hands, weight even."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut in hand, head snapped toward the righting words",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the flipping word, weight back."
  },
  "null_marker": null,
  "data": "Input string \"the sky is\" has three words. The complete output string is \"is sky the\" with word order reversed and letters intact.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the whole rail turned about — every tile facing back the way it came — then each word turned about again under his hands"
    }
  ],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "the visible gaps between the three word blocks in each complete row"
    }
  ],
  "turn": "reverse all, then each word",
  "oddity": "A curved arrow carries the three blocks into reversed order while each block keeps its letters.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even sunlight across the bench, sleeves-rolled quiet, motes",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "split into a new list and join — the trick is two reversals in place with no second array",
  "probe": {
    "room": "the sunlit bench with INPUT and OUTPUT rows of three word blocks",
    "who": "Buffer guiding the word reversal while Ben watches with his donut",
    "impossible": "whole word blocks switching order while their internal letters remain untouched",
    "means": "trim; reverse the whole array in place; then reverse each word span back"
  },
  "notes": "Published example: \"the sky is\" becomes \"is sky the\". Both images show complete input and output with exactly the same three words."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_321 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit compositor bench with three input word blocks and three reversed output word blocks.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer guides the exact three-word transformation from THE SKY IS to IS SKY THE.; Unbothered serenity: lids half-lowered, tiny closed smile, head level over the slot, deliberate hands, weight even.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut in hand, head snapped toward the righting words; Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the flipping word, weight back.

[MODIFIERS] reversal: the whole rail turned about — every tile facing back the way it came — then each word turned about again under his hands · spacer-blanks: the visible gaps between the three word blocks in each complete row

[DATA] Input string "the sky is" has three words. The complete output string is "is sky the" with word order reversed and letters intact.

[ODDITY] A curved arrow carries the three blocks into reversed order while each block keeps its letters.

[TONE] steady craft, subtle: warm even sunlight across the bench, sleeves-rolled quiet, motes. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (split into a new list and join — the trick is two reversals in place with no second array)
```

## Recall probe (§15)
1. **Which room?** the sunlit bench with INPUT and OUTPUT rows of three word blocks
2. **Who is in it, doing what?** Buffer guiding the word reversal while Ben watches with his donut
3. **What is impossible?** whole word blocks switching order while their internal letters remain untouched
4. **What does it mean?** trim; reverse the whole array in place; then reverse each word span back

## Encoder notes
Published example: "the sky is" becomes "is sky the". Both images show complete input and output with exactly the same three words.
