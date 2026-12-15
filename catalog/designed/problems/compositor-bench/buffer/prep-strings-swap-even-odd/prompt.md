# Swap even odd — memory room

> Easy · Strings / Strings · pattern: Adjacent swap · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-swap-even-odd/` · legacy plate: `memory-scenes/problems/strings/swap-even-odd.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, swap the characters at indices 0 and 1, 2 and 3, and so on (each even index with the index after it), leave a final unpaired character in place, and return the resulting string.
- **Idea:** Swap neighbors two at a time.
- **Recipe:** i+=2: swap b[i],b[i+1]
- **Tags:** string · **Shared code:** swap

## The turn (five words)
**Swap pairs, stride by two**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-swap-even-odd",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Basement compositor bench under a bare bulb with two complete six-letter rows and three swap arrows.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer gestures to the three adjacent-pair swaps that turn A B C D E F into B A D C F E.",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, head bent to the slot, both hands flat on the sliding tile, weight even"
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace inside on the side wall, goggles up, a crate of tile boxes in his arms, eyes turned down to the swapped footprints",
    "face": "Flustered scramble: knees bent, arms juggling the crate, mouth open, eyes and goggles turned to the swapped prints, weight forward"
  },
  "null_marker": null,
  "data": "Input \"abcdef\" has six letters. Swap positions (0,1), (2,3), and (4,5) to produce exact output \"badcfe\".",
  "modifiers": [],
  "props": [],
  "turn": "Swap pairs, stride by two",
  "oddity": "Three arrows appear between the six-letter input and output rows, one above each adjacent pair.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from the bulb overhead along the rail, small hard shadows under each tile, workshop stillness",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "the basement bench under a bare bulb",
    "who": "Buffer pointing to the final pair swap while Quest watches the complete rows",
    "impossible": "three neighboring pairs trading places together under the arrows",
    "means": "i stepping by two: swap b[i] and b[i+1] in place through a temp"
  },
  "notes": "Published example: ABCDEF becomes BADCFE. Both images show all six input and output letters and the three pair swaps; no partial row remains."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_272 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Basement compositor bench under a bare bulb with two complete six-letter rows and three swap arrows.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer gestures to the three adjacent-pair swaps that turn A B C D E F into B A D C F E.; Unbothered serenity: half-lidded eyes, tiny smile, head bent to the slot, both hands flat on the sliding tile, weight even

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace inside on the side wall, goggles up, a crate of tile boxes in his arms, eyes turned down to the swapped footprints; Flustered scramble: knees bent, arms juggling the crate, mouth open, eyes and goggles turned to the swapped prints, weight forward

[DATA] Input "abcdef" has six letters. Swap positions (0,1), (2,3), and (4,5) to produce exact output "badcfe".

[ODDITY] Three arrows appear between the six-letter input and output rows, one above each adjacent pair.

[TONE] steady craft, medium: Warm even wash from the bulb overhead along the rail, small hard shadows under each tile, workshop stillness. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the basement bench under a bare bulb
2. **Who is in it, doing what?** Buffer pointing to the final pair swap while Quest watches the complete rows
3. **What is impossible?** three neighboring pairs trading places together under the arrows
4. **What does it mean?** i stepping by two: swap b[i] and b[i+1] in place through a temp

## Encoder notes
Published example: ABCDEF becomes BADCFE. Both images show all six input and output letters and the three pair swaps; no partial row remains.
