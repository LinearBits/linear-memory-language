# Find top K tweet words in a recent window — memory room

> Medium · Hash Maps / Hash maps · pattern: Time-window filter + frequency map · O(t log t)
> Folder: `problems/key-cabinet/buffer/prep-hash-maps-find-top-k-tweet-words-in-last/` · legacy plate: `memory-scenes/problems/hash-maps/find-top-k-tweet-words-in-last.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given tweets that each carry one word and a timestamp, the current time now, a window length and k, return the k most frequent words among tweets with now − window ≤ timestamp ≤ now, ordered by count (highest first) with ties in alphabetical order — or every such word if there are fewer than k.
- **Idea:** Keep tweets inside [now-window, now], count words, take top k.
- **Recipe:** filter by time; count; sort by cnt desc, then word asc; first k words
- **Tags:** hash-map · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**Recent words only, tallest piles first**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-top-k-tweet-words-in-last",
  "setting": "key-cabinet",
  "kit": "buffer",
  "settingLine": "Telegraph-office entry hall, a pegboard of hooks hung with word tiles, the tweet tray on a bench, a flat output tray beyond.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer crosses out cat@3 as stale and dog@12 as future, counts only four active events, then Link takes cat and alphabetical dog before fox.",
    "face": "Unbothered serenity, half-lidded, tiny smile, deliberate hands; the gag: eyes closed mid-blink, the tile still landing perfectly straight on its hook."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall, hands empty at his belt chains, flinching back from the sliding hooks",
    "face": "Wince: shoulders up, teeth showing, head turned to the sliding hooks, flinching lean-back."
  },
  "null_marker": null,
  "data": "Events cat@3,dog@6,cat@7,fox@9,cat@10,dog@12 with now=10, window=5, k=2. Inclusive active timestamps [5,10] leave dog@6,cat@7,fox@9,cat@10; counts cat:2,dog:1,fox:1, alphabetical tie gives [cat,dog].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical word tiles stacked on one hook, taller stack = more tweets"
    },
    {
      "name": "sorting",
      "where": "comparator by stack height, tallest first, ties alphabetical: the output tray receives words in that order — no hand sorts"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER: identical word tiles stacked on one hook"
    },
    {
      "id": "output-bench",
      "where": "a flat tray of set word tiles at the light end, the top-k in rank order"
    }
  ],
  "turn": "Recent words only, tallest piles first",
  "oddity": "The stale cat tile and future dog tile turn away from the active rail while the four valid tiles glide toward the count hooks.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash through frosted office windows, sleeves-rolled calm, still air, flat shadows.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(t log t)"
  },
  "trap": null,
  "probe": {
    "room": "the telegraph-office hall with word tiles on a pegboard",
    "who": "a tortoise laying a word tile onto a hook where its twin hangs",
    "impossible": "hooks sliding along the board to sort themselves by pile height",
    "means": "keep tweets inside the window; Counter the words; sort by count desc; first k"
  },
  "notes": "Strings → Buffer fires and is the only anchor-grade rule, so he anchors carrying word tiles. The time filter is a predicate over timestamps, not the sliding-window technique — no frame; the stale tweet is the face-down tile (skipped). Counter stacks = frequency modifier; sort by count = comparator modifier. Buffer never witnesses: Link cast as beacon-free witness (wince), variety after Dex/Ben. Buffer keeps the serene gag beside a true reaction. Steady craft, subtle. Element count 6. Worked-example audit: The time-window filter is a timestamp predicate before frequency counting. Exact six events, active [5,10], cat2/dog1/fox1, alphabetical tie and k=2 give [cat,dog]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_344 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Telegraph-office entry hall, a pegboard of hooks hung with word tiles, the tweet tray on a bench, a flat output tray beyond.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer crosses out cat@3 as stale and dog@12 as future, counts only four active events, then Link takes cat and alphabetical dog before fox.; Unbothered serenity, half-lidded, tiny smile, deliberate hands; the gag: eyes closed mid-blink, the tile still landing perfectly straight on its hook.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall, hands empty at his belt chains, flinching back from the sliding hooks; Wince: shoulders up, teeth showing, head turned to the sliding hooks, flinching lean-back.

[MODIFIERS] frequency counting: identical word tiles stacked on one hook, taller stack = more tweets · sorting: comparator by stack height, tallest first, ties alphabetical: the output tray receives words in that order — no hand sorts · map-bare-tag-vs-keyed-tag: COUNTER: identical word tiles stacked on one hook · output-bench: a flat tray of set word tiles at the light end, the top-k in rank order

[DATA] Events cat@3,dog@6,cat@7,fox@9,cat@10,dog@12 with now=10, window=5, k=2. Inclusive active timestamps [5,10] leave dog@6,cat@7,fox@9,cat@10; counts cat:2,dog:1,fox:1, alphabetical tie gives [cat,dog].

[ODDITY] The stale cat tile and future dog tile turn away from the active rail while the four valid tiles glide toward the count hooks.

[TONE] steady craft, subtle: Warm even wash through frosted office windows, sleeves-rolled calm, still air, flat shadows. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the telegraph-office hall with word tiles on a pegboard
2. **Who is in it, doing what?** a tortoise laying a word tile onto a hook where its twin hangs
3. **What is impossible?** hooks sliding along the board to sort themselves by pile height
4. **What does it mean?** keep tweets inside the window; Counter the words; sort by count desc; first k

## Encoder notes
Strings → Buffer fires and is the only anchor-grade rule, so he anchors carrying word tiles. The time filter is a predicate over timestamps, not the sliding-window technique — no frame; the stale tweet is the face-down tile (skipped). Counter stacks = frequency modifier; sort by count = comparator modifier. Buffer never witnesses: Link cast as beacon-free witness (wince), variety after Dex/Ben. Buffer keeps the serene gag beside a true reaction. Steady craft, subtle. Element count 6. Worked-example audit: The time-window filter is a timestamp predicate before frequency counting. Exact six events, active [5,10], cat2/dog1/fox1, alphabetical tie and k=2 give [cat,dog].
