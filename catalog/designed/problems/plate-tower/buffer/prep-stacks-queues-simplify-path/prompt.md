# Simplify Path — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Stack · O(n)
> Folder: `problems/plate-tower/buffer/prep-stacks-queues-simplify-path/` · legacy plate: `memory-scenes/problems/stacks-queues/simplify-path.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an absolute Unix-style path, return its simplified canonical path: a single leading slash followed by the remaining directory names separated by single slashes, where empty parts and "." are ignored and each ".." removes the previous name (doing nothing at the root).
- **Idea:** Split by "/", iterate parts: skip empty and ".", pop on "..", push otherwise.
- **Recipe:** Split by "/", iterate parts: skip empty and ".", pop on ".." unless the stack is empty, push otherwise; join the stack with "/" and prepend "/"
- **Tags:** stack · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**Dot-dot drops the latest folder**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-simplify-path",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Plate Tower directory corridor with six path-component doors and a stack below each.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The dot keeps the current directory; the two dot-dot steps pop b then a before c enters.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Components a,.,b,..,..,c produce successive stack states [a], [a], [a,b], [a], [], [c].",
  "modifiers": [],
  "props": [],
  "turn": "Dot-dot drops the latest folder",
  "oddity": "Six separate doors reveal exact stack state after each component.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Text-replace /./ and /../ in place: chained dot-dots and the root case break.",
  "probe": {
    "room": "Plate Tower directory corridor with six path-component doors and a stack below each.",
    "who": "The dot keeps the current directory; the two dot-dot steps pop b then a before c enters.",
    "impossible": "Six separate doors reveal exact stack state after each component.",
    "means": "ignore .; pop one directory for each ..; push ordinary names; join the surviving c"
  },
  "notes": "Worked-example audit: The old generic plates did not show the published path. Early drafts had wrong printed states and were rejected; both reviewed images show exact path and six correct states."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_194 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower directory corridor with six path-component doors and a stack below each.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The dot keeps the current directory; the two dot-dot steps pop b then a before c enters.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Components a,.,b,..,..,c produce successive stack states [a], [a], [a,b], [a], [], [c].

[ODDITY] Six separate doors reveal exact stack state after each component.

[TONE] comic chaos, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Text-replace /./ and /../ in place: chained dot-dots and the root case break.)
```

## Recall probe (§15)
1. **Which room?** Plate Tower directory corridor with six path-component doors and a stack below each.
2. **Who is in it, doing what?** The dot keeps the current directory; the two dot-dot steps pop b then a before c enters.
3. **What is impossible?** Six separate doors reveal exact stack state after each component.
4. **What does it mean?** ignore .; pop one directory for each ..; push ordinary names; join the surviving c

## Encoder notes
Worked-example audit: The old generic plates did not show the published path. Early drafts had wrong printed states and were rejected; both reviewed images show exact path and six correct states.
