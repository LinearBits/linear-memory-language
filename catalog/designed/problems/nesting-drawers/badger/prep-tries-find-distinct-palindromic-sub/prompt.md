# Find Distinct Palindromic Substrings — memory room

> Hard · Tries / Tries · pattern: Suffix trie + palindrome check · O(n³)
> Folder: `problems/nesting-drawers/badger/prep-tries-find-distinct-palindromic-sub/` · legacy plate: `memory-scenes/problems/tries/prep-tries-find-distinct-palindromic-sub.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of lowercase letters, return the number of distinct non-empty substrings of s that are palindromes; each different string counts once, however often it occurs.
- **Idea:** Insert every suffix; DFS each trie path and count distinct palindromes.
- **Recipe:** at each node test its path string for a palindrome; one node = one distinct substring
- **Tags:** trie · **Shared code:** guard-empty, node-struct, visited-mark, two-pointer-move, trie-descend

## The turn (five words)
**Paths that read both ways.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-tries-find-distinct-palindromic-sub",
  "setting": "nesting-drawers",
  "kit": "badger",
  "settingLine": "Attic apothecary wall of tiny nesting drawers, floor to ceiling, each opened drawer revealing smaller drawers inside.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger stands beneath five substring drawers while exactly a, aba, and b glow; the two Buffer tortoises each hold an a tile but it counts once.",
    "face": "Startle — brows shot up, mouth open, half-step recoil, weight back, pickaxe paw frozen, free paw thrown toward the flipping rail."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the near end of the tile rail on the open drawer's floor, holding his end tile up toward the far tortoise",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, both deliberate hands raising the tile, shoulders level"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the far end of that same rail holding up the identical tile, tile footprints trailing behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even"
    }
  ],
  "cast": [],
  "witness": null,
  "null_marker": null,
  "data": "Input aba yields five distinct nonempty substrings {a,ab,aba,b,ba}. Only a, aba, and b read the same in both directions, so the distinct-palindrome count is 3.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the two input a positions feed one glowing a drawer, not two answers"
    }
  ],
  "props": [
    {
      "id": "drawer-depth-matches-trench",
      "where": "five opened substring drawers a, ab, aba, b, ba across the wall"
    }
  ],
  "turn": "Paths that read both ways.",
  "oddity": "The two separated a tiles feed a single glowing a drawer, while aba reflects symmetrically; ab and ba stay dark.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Single headlamp pool in a dim attic, cool shadow beyond the drawer wall, dust hanging still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(s^2)"
  },
  "trap": "Generate every substring and test each for a palindrome — the trie's shared drawer paths already are the substrings.",
  "probe": {
    "room": "the attic drawer wall of tiny nesting drawers",
    "who": "Badger under five substring drawers with two tortoises each holding one a tile",
    "impossible": "the two separated a tiles sharing one glowing answer drawer",
    "means": "enumerate each distinct substring once, check whether it equals its reversal, and count a, aba, and b"
  },
  "notes": "Worked-example audit: Exact first Learn case s=aba has unique substrings a,ab,aba,b,ba and palindromes a,aba,b. Repeated occurrences of a count once, giving 3. The old image repeated ABA tiles without a complete distinct-substring inventory."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`nesting-drawers`](../../../../assets/settings/nesting-drawers/prompt.md) — Wall of tiny nesting drawers
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`drawer-depth-matches-trench`](../../../../assets/props/drawer-depth-matches-trench/prompt.md) — DFS carrying a trie node; prune when the child is missing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_415 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Attic apothecary wall of tiny nesting drawers, floor to ceiling, each opened drawer revealing smaller drawers inside.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger stands beneath five substring drawers while exactly a, aba, and b glow; the two Buffer tortoises each hold an a tile but it counts once.; Startle — brows shot up, mouth open, half-step recoil, weight back, pickaxe paw frozen, free paw thrown toward the flipping rail.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the near end of the tile rail on the open drawer's floor, holding his end tile up toward the far tortoise; Unbothered serenity — half-lidded eyes, tiny smile, both deliberate hands raising the tile, shoulders level

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the far end of that same rail holding up the identical tile, tile footprints trailing behind him; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even

[MODIFIERS] duplicate detection: the two input a positions feed one glowing a drawer, not two answers · drawer-depth-matches-trench: five opened substring drawers a, ab, aba, b, ba across the wall

[DATA] Input aba yields five distinct nonempty substrings {a,ab,aba,b,ba}. Only a, aba, and b read the same in both directions, so the distinct-palindrome count is 3.

[ODDITY] The two separated a tiles feed a single glowing a drawer, while aba reflects symmetrically; ab and ba stay dark.

[TONE] quiet suspense, medium: Single headlamp pool in a dim attic, cool shadow beyond the drawer wall, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every substring and test each for a palindrome — the trie's shared drawer paths already are the substrings.)
```

## Recall probe (§15)
1. **Which room?** the attic drawer wall of tiny nesting drawers
2. **Who is in it, doing what?** Badger under five substring drawers with two tortoises each holding one a tile
3. **What is impossible?** the two separated a tiles sharing one glowing answer drawer
4. **What does it mean?** enumerate each distinct substring once, check whether it equals its reversal, and count a, aba, and b

## Encoder notes
Worked-example audit: Exact first Learn case s=aba has unique substrings a,ab,aba,b,ba and palindromes a,aba,b. Repeated occurrences of a count once, giving 3. The old image repeated ABA tiles without a complete distinct-substring inventory.
