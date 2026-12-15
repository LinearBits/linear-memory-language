# Number of Matching Subsequences — memory room

> Medium · Strings / Strings · pattern: Multi-pointer Buckets · O(|s| + Σ|word|)
> Folder: `problems/key-cabinet/buffer/prep-strings-number-of-matching-subsequences/` · legacy plate: `memory-scenes/problems/strings/number-of-matching-subsequences.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s and an array of non-empty words, return how many of the words are subsequences of s, counting duplicate words separately.
- **Idea:** Bucket every word cursor by its next required character; scanning s advances only the cursors waiting for the current character.
- **Recipe:** bucket each word cursor by its next needed character; scanning s advances only that bucket and counts finished cursors
- **Tags:** string · **Shared code:** dequeue, node-struct, sort-call, window-slide, binary-search-mid

## The turn (five words)
**words wait at next letter**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-number-of-matching-subsequences",
  "setting": "key-cabinet",
  "kit": "buffer",
  "settingLine": "Entry hall with a free-standing pegboard of lettered hooks, the long tile rail of s running along the wall beneath it.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer at the rail's c tile, lifting two short word rails off the c hook, each slid one tile forward, about to re-hang them on the d and e hooks.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level toward the hooks, deliberate hands, weight even."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall, a crate of spare hooks in his arms, goggles turned to the crawling rails",
    "face": "Flustered scramble: knees bent, arms juggling the crate, mouth open, eyes and goggles turned to the self-hanging rails, weight forward."
  },
  "null_marker": null,
  "data": "the rail a b c d e; word rails a, bb, acd, ace — a finished on the tray, bb hung at b, acd and ace lifted off c",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP — each hook wears one letter tag and hangs the short word rails waiting for that letter"
    },
    {
      "id": "bare-hook",
      "where": "the d and e hooks bare until the rails arrive; a letter with no waiting word is met by a bare hook"
    },
    {
      "id": "output-bench",
      "where": "a flat tray at the light end holding the finished word rail a"
    }
  ],
  "turn": "words wait at next letter",
  "oddity": "The word rails are hanging themselves: the two in Buffer's grip tug free and crawl tile by tile through the air toward their next hooks.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash down the hall, unhurried, motes over the pegboard",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(|s| + Σ|word|)"
  },
  "trap": "test each word against s on its own — park every word on the hook of the letter it needs next and walk s once",
  "probe": {
    "room": "an entry hall with a lettered pegboard and the long tile rail beneath it",
    "who": "a tortoise lifting two short word rails off one hook, an old explorer juggling a crate",
    "impossible": "the word rails pulling free of his hands and crawling to their next hooks on their own",
    "means": "bucket words by next needed char; for each char of s, advance its bucket's words one step and re-bucket; count completions"
  },
  "notes": "Rules fired: Buffer (strings; the short word rails are his pattern rails). The bucket map is a held dict — zero technique rule — so key-cabinet is the invariant-carrying setting and the s rail nests within reach. Buffer anchors as the only fired owner; no magnifying glass (not a structure-star room). Buffer never witnesses; Quest cast as beacon-free witness for variety, not by default. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_394 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Entry hall with a free-standing pegboard of lettered hooks, the long tile rail of s running along the wall beneath it.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer at the rail's c tile, lifting two short word rails off the c hook, each slid one tile forward, about to re-hang them on the d and e hooks.; Unbothered serenity: lids half-lowered, tiny closed smile, head level toward the hooks, deliberate hands, weight even.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall, a crate of spare hooks in his arms, goggles turned to the crawling rails; Flustered scramble: knees bent, arms juggling the crate, mouth open, eyes and goggles turned to the self-hanging rails, weight forward.

[MODIFIERS] map-bare-tag-vs-keyed-tag: MAP — each hook wears one letter tag and hangs the short word rails waiting for that letter · bare-hook: the d and e hooks bare until the rails arrive; a letter with no waiting word is met by a bare hook · output-bench: a flat tray at the light end holding the finished word rail a

[DATA] the rail a b c d e; word rails a, bb, acd, ace — a finished on the tray, bb hung at b, acd and ace lifted off c

[ODDITY] The word rails are hanging themselves: the two in Buffer's grip tug free and crawl tile by tile through the air toward their next hooks.

[TONE] steady craft, medium: warm even wash down the hall, unhurried, motes over the pegboard. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (test each word against s on its own — park every word on the hook of the letter it needs next and walk s once)
```

## Recall probe (§15)
1. **Which room?** an entry hall with a lettered pegboard and the long tile rail beneath it
2. **Who is in it, doing what?** a tortoise lifting two short word rails off one hook, an old explorer juggling a crate
3. **What is impossible?** the word rails pulling free of his hands and crawling to their next hooks on their own
4. **What does it mean?** bucket words by next needed char; for each char of s, advance its bucket's words one step and re-bucket; count completions

## Encoder notes
Rules fired: Buffer (strings; the short word rails are his pattern rails). The bucket map is a held dict — zero technique rule — so key-cabinet is the invariant-carrying setting and the s rail nests within reach. Buffer anchors as the only fired owner; no magnifying glass (not a structure-star room). Buffer never witnesses; Quest cast as beacon-free witness for variety, not by default. Element count 6.
