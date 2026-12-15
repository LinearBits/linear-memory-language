# Is anagram — memory room

> Easy · Strings / Strings · pattern: Frequency count · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-is-anagram/` · legacy plate: `memory-scenes/problems/strings/is-anagram.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings s and t of lowercase English letters, return true if t is an anagram of s (it uses exactly the same letters, each the same number of times) and false otherwise.
- **Idea:** Same letter tally; ++ for s, -- for t cancels to zero.
- **Recipe:** len match; ++s[i] --t[i]; all counts zero
- **Tags:** string · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**Adds and removes cancel out**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-is-anagram",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Whitewashed compositor workroom with two seven-letter rails, a pegboard, and a green result plaque.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two tortoises compare the exact ANAGRAM and NAGARAM rails, whose letter counts cancel.",
    "face": "First tortoise: unbothered serenity — half-lidded, tiny smile, deliberate hands, step matched to his twin."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "The second tortoise checks the NAGARAM rail beside the ANAGRAM rail.",
      "face": "Static gag: eyes fully closed mid-blink while the hand lifts the tag perfectly level — still serene."
    }
  ],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall, a tray of blank tags against his chest, flinching from the dissolving tag",
    "face": "Wince: shoulders up, teeth showing, head turned to the tag dissolving in the second tortoise's hand, flinching lean-back."
  },
  "null_marker": null,
  "data": "s=\"anagram\", t=\"nagaram\": both contain A three times and N, G, R, M once; every count cancels and the result is true.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical tags stacked per letter hook — one hung per s tile, one lifted per t tile"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER: identical tags stacked per letter hook; the pair's hang and lift are the ++ and --"
    }
  ],
  "turn": "Adds and removes cancel out",
  "oddity": "Every counter tag vanishes as matching letter counts cancel, leaving a green TRUE plaque.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "flat even north light over the whitewashed room, both rails evenly lit, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort both strings and compare — n log n for what one counter settles in n.",
  "probe": {
    "room": "the whitewashed workroom with ANAGRAM and NAGARAM rails",
    "who": "two tortoises comparing equal letter counts while Link watches",
    "impossible": "counter tags disappearing as the matching letters cancel",
    "means": "lengths equal first; one pass: +1 for s[i], -1 for t[i]; anagram if every count is zero"
  },
  "notes": "Published example: ANAGRAM and NAGARAM have identical letter multisets and return true. Parent and expanded view show the same input and green TRUE result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_372 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed compositor workroom with two seven-letter rails, a pegboard, and a green result plaque.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two tortoises compare the exact ANAGRAM and NAGARAM rails, whose letter counts cancel.; First tortoise: unbothered serenity — half-lidded, tiny smile, deliberate hands, step matched to his twin.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The second tortoise checks the NAGARAM rail beside the ANAGRAM rail.; Static gag: eyes fully closed mid-blink while the hand lifts the tag perfectly level — still serene.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall, a tray of blank tags against his chest, flinching from the dissolving tag; Wince: shoulders up, teeth showing, head turned to the tag dissolving in the second tortoise's hand, flinching lean-back.

[MODIFIERS] frequency counting: identical tags stacked per letter hook — one hung per s tile, one lifted per t tile · map-bare-tag-vs-keyed-tag: COUNTER: identical tags stacked per letter hook; the pair's hang and lift are the ++ and --

[DATA] s="anagram", t="nagaram": both contain A three times and N, G, R, M once; every count cancels and the result is true.

[ODDITY] Every counter tag vanishes as matching letter counts cancel, leaving a green TRUE plaque.

[TONE] steady craft, subtle: flat even north light over the whitewashed room, both rails evenly lit, still air. Only LINK reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort both strings and compare — n log n for what one counter settles in n.)
```

## Recall probe (§15)
1. **Which room?** the whitewashed workroom with ANAGRAM and NAGARAM rails
2. **Who is in it, doing what?** two tortoises comparing equal letter counts while Link watches
3. **What is impossible?** counter tags disappearing as the matching letters cancel
4. **What does it mean?** lengths equal first; one pass: +1 for s[i], -1 for t[i]; anagram if every count is zero

## Encoder notes
Published example: ANAGRAM and NAGARAM have identical letter multisets and return true. Parent and expanded view show the same input and green TRUE result.
