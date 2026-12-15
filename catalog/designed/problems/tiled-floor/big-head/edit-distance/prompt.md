# Edit Distance — memory room

> Medium · Dynamic Programming / 2-D tables · pattern: 2D DP edit distance · O(m*n)
> Folder: `problems/tiled-floor/big-head/edit-distance/` · legacy plate: `memory-scenes/problems/dynamic-programming/edit-distance.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings word1 and word2 of lowercase letters, return the minimum number of single-character insertions, deletions, and replacements needed to turn word1 into word2.
- **Idea:** Grid: equal chars take the diagonal; else 1+min(up,left,diag).
- **Recipe:** 2D DP edit distance; Grid: equal chars take the diagonal; else 1+min(up,left,diag)
- **Tags:** dynamic-programming, string · **Shared code:** —

## The turn (five words)
**Equal letters take the diagonal**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "edit-distance",
  "grammar": "v2.2",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "A workshop floor tiled in bold checkerboard, low tile rails running along its top and left edges.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "link",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; Kneeling at the current floor chip, one finger resting on the diagonal chip behind him, the other hand pressing the new chip into its tile.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Laying the first word's letter tiles along the floor's top rail, tile footprints behind him",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, each tile laid perfectly straight"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Laying the second word's letter tiles down the left rail, holding one up against the other rail's tile",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight"
    }
  ],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The top letter rail reads HORSE and the left rail reads ROS; the final table chip at their far corner reads 3 edits.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each answered cell is a palm-sized chip in the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "the wooden skirting strip along the top and left edges — the first row and column, filled by position alone"
    }
  ],
  "turn": "Equal letters take the diagonal",
  "oddity": "The chip under his finger is climbing the diagonal by itself, a new chip forming at every corner where the two rails' tiles match.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late rake from beside and above the doorway across the tiles, dust motes, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Recurse on insert, delete and replace without memoizing — the same suffix pair re-solved exponentially often.",
  "probe": {
    "room": "the checkerboard workshop floor with letter rails on its top and left edges",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed goggled boy kneeling with a finger on the diagonal chip, two tortoises on the rails",
    "impossible": "chips climbing the diagonal on their own wherever the two rails' tiles match",
    "means": "equal letters take the diagonal unchanged; otherwise one plus the smallest of up, left and diagonal"
  },
  "notes": "Two rules fire: the two-dimensional table of earlier answers (big-head) and the character-by-character comparison of two strings, which by the two-pointer selector is two Buffers, never long-arms or two-windows. Paradigm outranks the owners' substrate rung, so big-head anchors and both Buffers support. Setting is the grid the table lives on — the DP floor — with the two word rails nested at its edges, which also keeps it architecturally apart from the batch's other big-head rooms. At the three-character cap with fired rules alone: state-forward exemption named — element count 7 (Link, two Buffers, the tiles-and-chips group, the oddity, rug, climb). Link cast for steady kneeling hands, chains left clipped at his belt so they read as costume, not a list cue. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_448 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A workshop floor tiled in bold checkerboard, low tile rails running along its top and left edges.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:big-head performed by LINK] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; Kneeling at the current floor chip, one finger resting on the diagonal chip behind him, the other hand pressing the new chip into its tile.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the first word's letter tiles along the floor's top rail, tile footprints behind him; Unbothered serenity — half-lidded, tiny smile, deliberate hands, each tile laid perfectly straight

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the second word's letter tiles down the left rail, holding one up against the other rail's tile; Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight

[MODIFIERS] checker-chip-state: each answered cell is a palm-sized chip in the floor's own checker pattern · skirting-bounds: the wooden skirting strip along the top and left edges — the first row and column, filled by position alone

[DATA] The top letter rail reads HORSE and the left rail reads ROS; the final table chip at their far corner reads 3 edits.

[ODDITY] The chip under his finger is climbing the diagonal by itself, a new chip forming at every corner where the two rails' tiles match.

[TONE] warm triumph, medium: Golden late rake from beside and above the doorway across the tiles, dust motes, lifted chins.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on insert, delete and replace without memoizing — the same suffix pair re-solved exponentially often.)
```

## Recall probe (§15)
1. **Which room?** the checkerboard workshop floor with letter rails on its top and left edges
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed goggled boy kneeling with a finger on the diagonal chip, two tortoises on the rails
3. **What is impossible?** chips climbing the diagonal on their own wherever the two rails' tiles match
4. **What does it mean?** equal letters take the diagonal unchanged; otherwise one plus the smallest of up, left and diagonal

## Encoder notes
Two rules fire: the two-dimensional table of earlier answers (big-head) and the character-by-character comparison of two strings, which by the two-pointer selector is two Buffers, never long-arms or two-windows. Paradigm outranks the owners' substrate rung, so big-head anchors and both Buffers support. Setting is the grid the table lives on — the DP floor — with the two word rails nested at its edges, which also keeps it architecturally apart from the batch's other big-head rooms. At the three-character cap with fired rules alone: state-forward exemption named — element count 7 (Link, two Buffers, the tiles-and-chips group, the oddity, rug, climb). Link cast for steady kneeling hands, chains left clipped at his belt so they read as costume, not a list cue. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
