# Sum of Prefix Scores of Strings — memory room

> Medium · Strings / Strings · pattern: Trie (count at each node) · O(n·L)
> Folder: `problems/nesting-drawers/buffer/prep-strings-sum-of-prefix-scores-of-strings/` · legacy plate: `memory-scenes/problems/strings/sum-of-prefix-scores-of-strings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array words of n non-empty lowercase strings, return an array answer of length n where answer[i] is the sum, over every non-empty prefix p of words[i], of the number of words that start with p (a word counts as a prefix of itself).
- **Idea:** Build a trie whose nodes count words sharing each prefix; a word's score is the sum of the counts along its path.
- **Recipe:** insert every word, adding 1 to each trie node it enters; then walk each word again and sum the counts on its path
- **Tags:** string, trie · **Shared code:** node-struct, hashmap-count

## The turn (five words)
**Each drawer counts passing words**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-sum-of-prefix-scores-of-strings",
  "setting": "nesting-drawers",
  "kit": "buffer",
  "settingLine": "Floor-to-ceiling nesting drawers in a dim archive, a plank bench of word rails before them, one word's drawers pulled open",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Carrying an unmarked wooden marker for the lowercase c of a b c into the third nested drawer as a pebble drops in; the a and b drawers behind him open, two pebbles each",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, head level at the open drawer, tile held out in both hands, weight forward"
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "the depth-scale body: full height at the drawer wall beside Buffer's path, one palm on an open drawer's edge, the wall rising a body-height above his raised hand",
      "face": "Measuring stillness: chin lifted, gaze running up the wall, palm flat on the drawer edge, spine straight, brows level, mouth closed"
    }
  ],
  "cast": [
    "bruno",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "mid-depth at the bench's end, a word rail half-lifted, head craned toward the dropping pebbles",
    "face": "Doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled aside, head turned to the falling pebbles, weight back on the far hip"
  },
  "null_marker": null,
  "data": "Four lowercase word rails on the bench: a b c, a b, b c, b; their prefix scores are 5, 4, 3, 2 respectively; the open a drawer holds two pebbles, its b drawer two, its c drawer one",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "a pile of identical pebbles on each open drawer's floor — one pebble per word that passed through; taller pile, more words share the prefix"
    }
  ],
  "props": [],
  "turn": "Each drawer counts passing words",
  "oddity": "Each drawer Buffer opens already holds one pebble per word on the bench behind him — pebbles dropping from empty air as the drawer slides out",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim archive, one lamp on the open drawer path as the single source, wide eyes, slow air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·L)"
  },
  "trap": "For every word, count how many other words share each of its prefixes by scanning the whole list — n-squared times L.",
  "probe": {
    "room": "the dim archive with a wall of nesting drawers",
    "who": "a tortoise carrying a tile into a nested drawer, a big bearded man standing as the wall's measure, a girl detective doubting",
    "impossible": "pebbles dropping from empty air into each drawer he opens, one per word behind him",
    "means": "insert every word into a trie, bumping a count at each node; a word's score is the sum of counts down its path"
  },
  "notes": "Techniques from the code: trie (setting), string (a string trie fires Buffer, who anchors), a per-node counter staged as the frequency modifier; the code has no end-of-word flag, so no closed box. Trie rooms stage the depth-scale body — Bruno, adult frame, recorded as beacon-free support (counts as starring). Causal oddity, serene face kept; Buffer never witnesses so Ness is the witness. Three characters; element count 7, at cap, witness kept."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`nesting-drawers`](../../../../assets/settings/nesting-drawers/prompt.md) — Wall of tiny nesting drawers
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_393 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Floor-to-ceiling nesting drawers in a dim archive, a plank bench of word rails before them, one word's drawers pulled open

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Carrying an unmarked wooden marker for the lowercase c of a b c into the third nested drawer as a pebble drops in; the a and b drawers behind him open, two pebbles each; Unbothered serenity: half-lidded eyes, tiny smile, head level at the open drawer, tile held out in both hands, weight forward

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — mid-depth at the bench's end, a word rail half-lifted, head craned toward the dropping pebbles; Doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled aside, head turned to the falling pebbles, weight back on the far hip

[MODIFIERS] frequency counting: a pile of identical pebbles on each open drawer's floor — one pebble per word that passed through; taller pile, more words share the prefix

[DATA] Four lowercase word rails on the bench: a b c, a b, b c, b; their prefix scores are 5, 4, 3, 2 respectively; the open a drawer holds two pebbles, its b drawer two, its c drawer one

[ODDITY] Each drawer Buffer opens already holds one pebble per word on the bench behind him — pebbles dropping from empty air as the drawer slides out

[TONE] hushed wonder, theatrical: Cool dim archive, one lamp on the open drawer path as the single source, wide eyes, slow air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (For every word, count how many other words share each of its prefixes by scanning the whole list — n-squared times L.)
```

## Recall probe (§15)
1. **Which room?** the dim archive with a wall of nesting drawers
2. **Who is in it, doing what?** a tortoise carrying a tile into a nested drawer, a big bearded man standing as the wall's measure, a girl detective doubting
3. **What is impossible?** pebbles dropping from empty air into each drawer he opens, one per word behind him
4. **What does it mean?** insert every word into a trie, bumping a count at each node; a word's score is the sum of counts down its path

## Encoder notes
Techniques from the code: trie (setting), string (a string trie fires Buffer, who anchors), a per-node counter staged as the frequency modifier; the code has no end-of-word flag, so no closed box. Trie rooms stage the depth-scale body — Bruno, adult frame, recorded as beacon-free support (counts as starring). Causal oddity, serene face kept; Buffer never witnesses so Ness is the witness. Three characters; element count 7, at cap, witness kept.
