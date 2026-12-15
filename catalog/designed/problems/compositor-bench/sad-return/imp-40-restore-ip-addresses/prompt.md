# Restore IP Addresses — memory room

> Medium · Backtracking / Reference problems · pattern: Backtracking IP address partition · O(1)
> Folder: `problems/compositor-bench/sad-return/imp-40-restore-ip-addresses/` · legacy plate: `memory-scenes/problems/backtracking/restore-addresses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string digits made only of decimal digits, return every valid IPv4 address that can be formed by inserting exactly three dots into it without reordering or removing digits, in any order; a valid address is four integers 0–255 with no leading zeros (a lone 0 is fine).
- **Idea:** Place dots after 1-3 digit segments; each octet must be 0-255.
- **Recipe:** Backtracking IP address partition; Place dots after 1-3 digit segments; each octet must be 0-255
- **Tags:** backtracking, string · **Shared code:** guard-empty

## The turn (five words)
**three dots, four legal octets**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-40-restore-ip-addresses",
  "setting": "compositor-bench",
  "kit": "sad-return",
  "settingLine": "A print shop: one long tile rail of digit tiles on the bench, a flat output tray beside it.",
  "anchor": {
    "owner": null,
    "beacon": "sad-return",
    "performer": "ness",
    "action": "Walking back from an invalid dot placement among the eleven input digit tiles before the two valid four-segment addresses are shown.",
    "face": "Empty-handed return — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms out, walking."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail laying the next digit tile, a trail of tile footprints behind him, untouched tiles ahead",
      "face": "Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried."
    }
  ],
  "cast": [
    "ness",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall at the plate's near edge, a composing stick in both hands",
    "face": "Wince — shoulders up, teeth showing, head turned to the reversing dot tile, flinching lean-back, weight off the rail."
  },
  "null_marker": null,
  "data": "Input digit string 25525511135. Exactly two valid addresses: 255.255.11.135 and 255.255.111.35.",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "the three low blank spacer tiles standing in the rail wherever a dot was placed"
    },
    {
      "id": "output-bench",
      "where": "the flat tray of set tiles at the bench's light end holding the finished addresses in arrival order"
    }
  ],
  "turn": "three dots, four legal octets",
  "oddity": "A failed dot tile backs itself out of the digit rail; the digits slide together without changing their order.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Door-side wash down the bench, the rail's far end falling into long shadow, the air completely still.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Place dots anywhere and validate the whole address at the end instead of rejecting an octet the moment it passes 255.",
  "probe": {
    "room": "the print shop bench with one long digit-tile rail",
    "who": "a teen detective trudging back empty-handed along her own prints, a tortoise laying the next tile",
    "impossible": "a dot tile reversing out of the rail by itself, the digits closing the gap",
    "means": "place a dot after one to three digits, recurse, and undo the dot when the octet or the tail is illegal"
  },
  "notes": "Backtracking over a choice space with genuinely failing branches (an octet over 255, a leading zero, a bad tail at three dots) — §4.2 gives the backtracking-family beacon the anchor, and nothing walks a structure here, so sad-return anchors. String input fires Buffer, who stays support (owners are never dropped). No Mr. Null: the 0-255 and leading-zero checks are non-positional, so invalidity stays a human matter and no doorway is staged; no barrier either — the checks are validity filters, not a bound tested before descending. Sad-return is a state beacon and keeps its state face, so the reaction goes to a cast witness (rule 2); Buffer may never witness (§3.5). Ness cast for variety and the lean frame that reads the trudge in silhouette. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_423 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A print shop: one long tile rail of digit tiles on the bench, a flat output tray beside it.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by NESS] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — Walking back from an invalid dot placement among the eleven input digit tiles before the two valid four-segment addresses are shown.; Empty-handed return — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms out, walking.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail laying the next digit tile, a trail of tile footprints behind him, untouched tiles ahead; Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, a composing stick in both hands; Wince — shoulders up, teeth showing, head turned to the reversing dot tile, flinching lean-back, weight off the rail.

[MODIFIERS] spacer-blanks: the three low blank spacer tiles standing in the rail wherever a dot was placed · output-bench: the flat tray of set tiles at the bench's light end holding the finished addresses in arrival order

[DATA] Input digit string 25525511135. Exactly two valid addresses: 255.255.11.135 and 255.255.111.35.

[ODDITY] A failed dot tile backs itself out of the digit rail; the digits slide together without changing their order.

[TONE] quiet suspense, medium: Door-side wash down the bench, the rail's far end falling into long shadow, the air completely still. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Place dots anywhere and validate the whole address at the end instead of rejecting an octet the moment it passes 255.)
```

## Recall probe (§15)
1. **Which room?** the print shop bench with one long digit-tile rail
2. **Who is in it, doing what?** a teen detective trudging back empty-handed along her own prints, a tortoise laying the next tile
3. **What is impossible?** a dot tile reversing out of the rail by itself, the digits closing the gap
4. **What does it mean?** place a dot after one to three digits, recurse, and undo the dot when the octet or the tail is illegal

## Encoder notes
Backtracking over a choice space with genuinely failing branches (an octet over 255, a leading zero, a bad tail at three dots) — §4.2 gives the backtracking-family beacon the anchor, and nothing walks a structure here, so sad-return anchors. String input fires Buffer, who stays support (owners are never dropped). No Mr. Null: the 0-255 and leading-zero checks are non-positional, so invalidity stays a human matter and no doorway is staged; no barrier either — the checks are validity filters, not a bound tested before descending. Sad-return is a state beacon and keeps its state face, so the reaction goes to a cast witness (rule 2); Buffer may never witness (§3.5). Ness cast for variety and the lean frame that reads the trudge in silhouette. Three characters.
