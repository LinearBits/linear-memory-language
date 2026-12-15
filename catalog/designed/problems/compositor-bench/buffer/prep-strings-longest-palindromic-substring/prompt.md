# Longest palindromic substring — memory room

> Medium · Strings / Strings · pattern: Expand center · O(n^2)
> Folder: `problems/compositor-bench/buffer/prep-strings-longest-palindromic-substring/` · legacy plate: `memory-scenes/problems/strings/longest-palindromic-substring.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the longest substring of s that is a palindrome (reads the same forwards and backwards); if several substrings share the maximum length, any one of them is accepted.
- **Idea:** Every index is a mirror center; grow outward while chars match.
- **Recipe:** expand(i,i) and expand(i,i+1); keep longest span
- **Tags:** string · **Shared code:** guard-empty, window-slide

## The turn (five words)
**grow outward from every centre**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-longest-palindromic-substring",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Compositor's bench under one hanging lamp, a single long tile rail, a sliding peg on the bench's end post.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two Buffers back to back at the centre tile, each one step outward, holding up the tile just reached; both held tiles identical, footprints fanning out from centre.",
    "face": "Unbothered serenity on both: lids half-lowered, tiny closed smile, head level, deliberate hands lifting the tiles, weight even on flat feet."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "the second Buffer of the co-anchor pair, one step the other way from the centre, holding up his matching tile toward his twin",
      "face": "the same serenity: lids half-lowered, tiny smile, tile held up level, weight even"
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall, a tile brush in his hand, body turned to the mirror strip on the rail",
    "face": "Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the mirror strip, weight rocked back."
  },
  "null_marker": null,
  "data": "the rail b a b a d; the two Buffers one step either side of the centre a of b a b; the peg on the post three tiles high",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the bench's end post at three tiles high, the longest span so far, no hand on it"
    }
  ],
  "turn": "grow outward from every centre",
  "oddity": "The tiles between the two Buffers have turned into a standing mirror strip; each tortoise's held tile reflects exactly onto the other's hand.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one warm pool of lamplight over the centre tiles, the rail ends falling to shadow, still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n^2)"
  },
  "trap": "test every substring start and end, then check each one for palindromicity — the third loop that never needed to exist",
  "probe": {
    "room": "the compositor's bench with one long tile rail and a mirror strip standing on it",
    "who": "two tortoises back to back at the centre, each holding up a matching tile, a small boy in glasses watching",
    "impossible": "the tiles between them turned into a mirror that reflects each held tile onto the other's hand",
    "means": "every index is a centre; expand l and r outward while the ends match; keep the longest span"
  },
  "notes": "Rules fired: Buffer (strings) and the two-Buffers combo (the two ends of one span compared char by char, so no long-arms). Co-anchor pair recorded as anchor plus a support entry sharing one action (expanding from a centre), counting 2 of 3 characters. Buffers never witness, so Leo is the beacon-free witness and takes the reaction; no direct contact (the oddity is the rail between them). Batch has no example; the canonical b a b a d used. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_427 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench under one hanging lamp, a single long tile rail, a sliding peg on the bench's end post.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two Buffers back to back at the centre tile, each one step outward, holding up the tile just reached; both held tiles identical, footprints fanning out from centre.; Unbothered serenity on both: lids half-lowered, tiny closed smile, head level, deliberate hands lifting the tiles, weight even on flat feet.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — the second Buffer of the co-anchor pair, one step the other way from the centre, holding up his matching tile toward his twin; the same serenity: lids half-lowered, tiny smile, tile held up level, weight even

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a tile brush in his hand, body turned to the mirror strip on the rail; Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the mirror strip, weight rocked back.

[MODIFIERS] high-water-peg: a sliding peg on the bench's end post at three tiles high, the longest span so far, no hand on it

[DATA] the rail b a b a d; the two Buffers one step either side of the centre a of b a b; the peg on the post three tiles high

[ODDITY] The tiles between the two Buffers have turned into a standing mirror strip; each tortoise's held tile reflects exactly onto the other's hand.

[TONE] quiet suspense, medium: one warm pool of lamplight over the centre tiles, the rail ends falling to shadow, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (test every substring start and end, then check each one for palindromicity — the third loop that never needed to exist)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with one long tile rail and a mirror strip standing on it
2. **Who is in it, doing what?** two tortoises back to back at the centre, each holding up a matching tile, a small boy in glasses watching
3. **What is impossible?** the tiles between them turned into a mirror that reflects each held tile onto the other's hand
4. **What does it mean?** every index is a centre; expand l and r outward while the ends match; keep the longest span

## Encoder notes
Rules fired: Buffer (strings) and the two-Buffers combo (the two ends of one span compared char by char, so no long-arms). Co-anchor pair recorded as anchor plus a support entry sharing one action (expanding from a centre), counting 2 of 3 characters. Buffers never witness, so Leo is the beacon-free witness and takes the reaction; no direct contact (the oddity is the rail between them). Batch has no example; the canonical b a b a d used. Element count 6.
