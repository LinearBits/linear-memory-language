# Check palindrome in stream — memory room

> Medium · Streams & I/O / Streams & I/O · pattern: Buffered mirror compare · O(n) total
> Folder: `problems/compositor-bench/buffer/prep-streams-io-check-palindrome-in-stream/` · legacy plate: `memory-scenes/problems/streams-io/stream-palindrome.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a stream of characters delivered one at a time through letter(c), return whether the complete stream reads the same forwards and backwards, comparing characters exactly.
- **Idea:** Buffer the whole stream; every mirrored pair must match.
- **Recipe:** letter() buffers; isPalindrome(): left/right sweep inward, any mismatch -> false
- **Tags:** design, string · **Shared code:** window-slide, binary-search-init, two-pointer-move

## The turn (five words)
**Every mirrored pair must match.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-check-palindrome-in-stream",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Brick compositor room with a six-tile buffer, paired mirror arches, and a true result lamp.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the far rail end, lifting his tile toward his twin — the second half of one shared comparison",
      "face": "Unbothered serenity — half-lidded, tiny smile, hands deliberate, the tile held perfectly level"
    }
  ],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Six buffered letters a,b,c,c,b,a form exactly three matching mirrored pairs.",
  "modifiers": [],
  "props": [],
  "turn": "Every mirrored pair must match.",
  "oddity": "Three nested mirror arches connect only equal letters and light the true result after the inner c pair matches.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n) total"
  },
  "trap": "Re-check the whole buffer after every arriving letter — quadratic work for one yes-or-no answer.",
  "probe": {
    "room": "Brick compositor room with a six-tile buffer, paired mirror arches, and a true result lamp.",
    "who": "Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.",
    "impossible": "Three nested mirror arches connect only equal letters and light the true result after the inner c pair matches.",
    "means": "buffer the stream, compare mirrored positions inward, and return true after all three pairs match"
  },
  "notes": "Worked-example audit: The prior room displayed abba instead of the published abccba. Both reviewed bitmaps have six letters, the three correct pairings, and true."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_316 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick compositor room with a six-tile buffer, paired mirror arches, and a true result lamp.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the far rail end, lifting his tile toward his twin — the second half of one shared comparison; Unbothered serenity — half-lidded, tiny smile, hands deliberate, the tile held perfectly level

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.; Attentive reaction directed toward the checked output.

[DATA] Six buffered letters a,b,c,c,b,a form exactly three matching mirrored pairs.

[ODDITY] Three nested mirror arches connect only equal letters and light the true result after the inner c pair matches.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-check the whole buffer after every arriving letter — quadratic work for one yes-or-no answer.)
```

## Recall probe (§15)
1. **Which room?** Brick compositor room with a six-tile buffer, paired mirror arches, and a true result lamp.
2. **Who is in it, doing what?** Two Buffers compare a-to-a, b-to-b, and c-to-c from the ends inward while Ben sees the true lamp.
3. **What is impossible?** Three nested mirror arches connect only equal letters and light the true result after the inner c pair matches.
4. **What does it mean?** buffer the stream, compare mirrored positions inward, and return true after all three pairs match

## Encoder notes
Worked-example audit: The prior room displayed abba instead of the published abccba. Both reviewed bitmaps have six letters, the three correct pairings, and true.
