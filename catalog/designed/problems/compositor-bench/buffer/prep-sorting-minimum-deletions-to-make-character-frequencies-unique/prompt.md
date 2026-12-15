# Minimum Deletions to Make Character Frequencies Unique — memory room

> Medium · Sorting / Sorting · pattern: Frequency Count + Used-Set Collision Decrement · O(n)
> Folder: `problems/compositor-bench/buffer/prep-sorting-minimum-deletions-to-make-character-frequencies-unique/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-minimum-deletions-to-make-character-frequencies-unique.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of lowercase English letters, return the minimum number of characters to delete so that no two different letters remaining in s occur the same number of times.
- **Idea:** Count frequencies, sort descending.
- **Recipe:** Count frequencies, sort descending; For each frequency, if already used, decrement it until it's unique or 0
- **Tags:** sorting, hash-map · **Shared code:** sort-call, running-best, hashmap-count, visited-mark

## The turn (five words)
**No two heights may match.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-minimum-deletions-to-make-character-frequencies-unique",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Printer's compositor bench under a skylight: long tile rail, flat wooden type case, ink-dark shelves behind.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer counts two a tiles and one b tile; the used-frequency set accepts 2 and 1 without a collision or deletion.",
    "face": "Unbothered serenity — half-lidded eyes, tiny smile, head level, shoulders easy, one hand lifting the tile perfectly straight up."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace inside the room at the bench's side, a tile-stick held loose in both hands",
    "face": "Wince — shoulders up, teeth showing, head turned to the sinking stack, flinching lean-back"
  },
  "null_marker": null,
  "data": "The exact three-character input aab has frequencies a:2 and b:1. They are already unique, so no tile is removed and the minimum deletion count is 0.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "tile stacks in the fixed compartments of the type case, taller stack meaning more of that letter"
    },
    {
      "name": "sorting",
      "where": "the filled compartments read tallest to shortest along the bench, his hand starting at the tall end"
    },
    {
      "name": "duplicate detection",
      "where": "the two stacks standing at exactly equal height, side by side under his hand"
    }
  ],
  "props": [
    {
      "id": "string-type-case",
      "where": "the flat wooden type case on the bench, one fixed compartment per letter, most of them visibly empty"
    }
  ],
  "turn": "No two heights may match.",
  "oddity": "The cord between the frequency stacks hangs slack because heights two and one never collide; all three letter tiles remain.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Cool even skylight wash down the length of the bench, fine sawdust drifting, nothing hurried.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Delete one character and re-count the whole string, again and again, until no two counts collide.",
  "probe": {
    "room": "the compositor's bench with its flat type case of letter compartments",
    "who": "a tortoise lifting the third b tile above the two b tiles left seated in their compartment",
    "impossible": "a red cord knots itself across the b and c stacks when both stand two tiles high",
    "means": "count each letter, then walk the counts from largest down, shaving each until its height is one nobody else holds"
  },
  "notes": "Buffer is the string anchor; the count, sort, and used-set remain modifiers. In the exact aab example, counts 2 and 1 are unique, so no deletion occurs and all input characters remain. Link reacts to the non-collision while Buffer keeps the work face. Element count 4."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`string-type-case`](../../../../assets/props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_380 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Printer's compositor bench under a skylight: long tile rail, flat wooden type case, ink-dark shelves behind.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer counts two a tiles and one b tile; the used-frequency set accepts 2 and 1 without a collision or deletion.; Unbothered serenity — half-lidded eyes, tiny smile, head level, shoulders easy, one hand lifting the tile perfectly straight up.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace inside the room at the bench's side, a tile-stick held loose in both hands; Wince — shoulders up, teeth showing, head turned to the sinking stack, flinching lean-back

[MODIFIERS] frequency counting: tile stacks in the fixed compartments of the type case, taller stack meaning more of that letter · sorting: the filled compartments read tallest to shortest along the bench, his hand starting at the tall end · duplicate detection: the two stacks standing at exactly equal height, side by side under his hand · string-type-case: the flat wooden type case on the bench, one fixed compartment per letter, most of them visibly empty

[DATA] The exact three-character input aab has frequencies a:2 and b:1. They are already unique, so no tile is removed and the minimum deletion count is 0.

[ODDITY] The cord between the frequency stacks hangs slack because heights two and one never collide; all three letter tiles remain.

[TONE] steady craft, subtle: Cool even skylight wash down the length of the bench, fine sawdust drifting, nothing hurried. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Delete one character and re-count the whole string, again and again, until no two counts collide.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with its flat type case of letter compartments
2. **Who is in it, doing what?** a tortoise lifting the third b tile above the two b tiles left seated in their compartment
3. **What is impossible?** a red cord knots itself across the b and c stacks when both stand two tiles high
4. **What does it mean?** count each letter, then walk the counts from largest down, shaving each until its height is one nobody else holds

## Encoder notes
Buffer is the string anchor; the count, sort, and used-set remain modifiers. In the exact aab example, counts 2 and 1 are unique, so no deletion occurs and all input characters remain. Link reacts to the non-collision while Buffer keeps the work face. Element count 4.
