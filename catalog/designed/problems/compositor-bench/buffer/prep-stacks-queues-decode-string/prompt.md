# Decode String — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Dual Stack (counts + strings) · O(n·|out|)
> Folder: `problems/compositor-bench/buffer/prep-stacks-queues-decode-string/` · legacy plate: `memory-scenes/problems/stacks-queues/decode-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a valid encoded string s of lowercase letters, digits and square brackets, where k[text] stands for text repeated k times (k ≥ 1, groups may nest), return the decoded string.
- **Idea:** Two stacks: one for counts, one for strings built so far.
- **Recipe:** accumulate the repeat count; on an opening bracket save the count and prefix; on closing, expand the inner text and append it to the restored prefix
- **Tags:** stack · **Shared code:** dequeue

## The turn (five words)
**close bracket multiplies, then appends**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-decode-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Nested compositor workshop with inner c archive, middle acc workbench, and outer repeat station.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The inner bracket closes before the outer repeat assembles three acc copies.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The inner 2[c] gives cc; a+cc gives acc; three copies give accaccacc.",
  "modifiers": [],
  "props": [],
  "turn": "close bracket multiplies, then appends",
  "oddity": "Nested arches expose cc, then acc, then accaccacc.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·|out|)"
  },
  "trap": null,
  "probe": {
    "room": "Nested compositor workshop with inner c archive, middle acc workbench, and outer repeat station.",
    "who": "The inner bracket closes before the outer repeat assembles three acc copies.",
    "impossible": "Nested arches expose cc, then acc, then accaccacc.",
    "means": "decode bracketed strings from the innermost group outward"
  },
  "notes": "Worked-example audit: The old image was a generic bracket scene. Both reviewed images show exact input, nested expansion, and output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_159 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Nested compositor workshop with inner c archive, middle acc workbench, and outer repeat station.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The inner bracket closes before the outer repeat assembles three acc copies.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The inner 2[c] gives cc; a+cc gives acc; three copies give accaccacc.

[ODDITY] Nested arches expose cc, then acc, then accaccacc.

[TONE] warm triumph, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** Nested compositor workshop with inner c archive, middle acc workbench, and outer repeat station.
2. **Who is in it, doing what?** The inner bracket closes before the outer repeat assembles three acc copies.
3. **What is impossible?** Nested arches expose cc, then acc, then accaccacc.
4. **What does it mean?** decode bracketed strings from the innermost group outward

## Encoder notes
Worked-example audit: The old image was a generic bracket scene. Both reviewed images show exact input, nested expansion, and output.
