# Is strobogrammatic number — memory room

> Easy · Math / Math · pattern: Strobogrammatic map · O(n)
> Folder: `problems/compositor-bench/buffer/prep-math-is-strobogrammatic-number/` · legacy plate: `memory-scenes/problems/math/strobogrammatic-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of digits, return true if s reads the same after a 180° rotation (0, 1 and 8 rotate to themselves, 6 and 9 rotate into each other, and 2, 3, 4, 5, 7 cannot be rotated), otherwise false.
- **Idea:** Two pointers; each outer pair must map via 0/1/8/6/9.
- **Recipe:** pairs map; outer chars must map to each other or fail
- **Tags:** math · **Shared code:** guard-empty, window-slide, binary-search-init, two-pointer-move

## The turn (five words)
**Each pair must survive rotation.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-is-strobogrammatic-number",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Compositor's alcove: one long tile rail on a scarred bench, a blank spacer tile at each end.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two tortoises at opposite ends of one rail, each lifting his end tile and holding it up toward the other, tiles level.",
    "face": "Both serene: half-lidded eyes, tiny smiles, deliberate hands holding each tile level and perfectly straight, shells square to the rail."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall at the bench's near edge, donut in one hand, the other flat on the bench top",
    "face": "Wide-eyed surprise: brows shot up, round O-mouth, chin back, weight rocked onto his heels, body and gaze turned to the turning tiles"
  },
  "null_marker": null,
  "data": "Four numeral tiles on the rail — 1, 9, 6, 1 — with a blank spacer tile lying lower at each end.",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "the blank, slightly lower spacer tiles at each end of the rail, stepped over untouched"
    }
  ],
  "turn": "Each pair must survive rotation.",
  "oddity": "Both held tiles turn a slow half-circle in the tortoises' hands and swap identities mid-air — the six becoming a nine, the nine a six.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash raking from beside the doorway along the rail, fine ink dust hanging still above it.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Checking only that the two ends look alike, so 2 and 5 slip through — a turned digit must map through 0, 1, 8 and the 6/9 swap.",
  "probe": {
    "room": "the compositor's alcove with one long tile rail",
    "who": "two tortoises at opposite ends of the rail, each holding his end tile up",
    "impossible": "both held tiles turning half a circle and swapping identities in mid-air",
    "means": "lo and hi from the ends; each outer pair must map through 0/1/8/6/9 or the answer is false"
  },
  "notes": "The input is a string and the two ends of one string are compared character by character, so the §3.5 combo fires: two Buffers at opposite ends of one rail as co-anchors, and neither long-arms nor two-windows may appear. Owner-anchored, so performer is none; both wear the fixed serenity working face. Buffer may never witness, so a beacon-free human carries the reaction (Ben, cast for the wide recoil and legal one-handed as a witness). The failing check is a character map, not a positional line check, so Mr. Null stays out (null_marker null). Co-anchors spend 2 of the 3 character slots. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_349 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's alcove: one long tile rail on a scarred bench, a blank spacer tile at each end.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two tortoises at opposite ends of one rail, each lifting his end tile and holding it up toward the other, tiles level.; Both serene: half-lidded eyes, tiny smiles, deliberate hands holding each tile level and perfectly straight, shells square to the rail.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the bench's near edge, donut in one hand, the other flat on the bench top; Wide-eyed surprise: brows shot up, round O-mouth, chin back, weight rocked onto his heels, body and gaze turned to the turning tiles

[MODIFIERS] spacer-blanks: the blank, slightly lower spacer tiles at each end of the rail, stepped over untouched

[DATA] Four numeral tiles on the rail — 1, 9, 6, 1 — with a blank spacer tile lying lower at each end.

[ODDITY] Both held tiles turn a slow half-circle in the tortoises' hands and swap identities mid-air — the six becoming a nine, the nine a six.

[TONE] steady craft, subtle: Warm even wash raking from beside the doorway along the rail, fine ink dust hanging still above it. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Checking only that the two ends look alike, so 2 and 5 slip through — a turned digit must map through 0, 1, 8 and the 6/9 swap.)
```

## Recall probe (§15)
1. **Which room?** the compositor's alcove with one long tile rail
2. **Who is in it, doing what?** two tortoises at opposite ends of the rail, each holding his end tile up
3. **What is impossible?** both held tiles turning half a circle and swapping identities in mid-air
4. **What does it mean?** lo and hi from the ends; each outer pair must map through 0/1/8/6/9 or the answer is false

## Encoder notes
The input is a string and the two ends of one string are compared character by character, so the §3.5 combo fires: two Buffers at opposite ends of one rail as co-anchors, and neither long-arms nor two-windows may appear. Owner-anchored, so performer is none; both wear the fixed serenity working face. Buffer may never witness, so a beacon-free human carries the reaction (Ben, cast for the wide recoil and legal one-handed as a witness). The failing check is a character map, not a positional line check, so Mr. Null stays out (null_marker null). Co-anchors spend 2 of the 3 character slots. Element count 6.
