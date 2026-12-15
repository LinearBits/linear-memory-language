# Rotate string — memory room

> Medium · Strings / Strings · pattern: Double string trick · O(n²)
> Folder: `problems/compositor-bench/buffer/prep-strings-rotate-string/` · legacy plate: `memory-scenes/problems/strings/rotate-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings s and goal, return true if goal can be obtained from s by some number of rotations (each moves the first character of s to the end), otherwise false.
- **Idea:** goal is a window hiding inside s+s.
- **Recipe:** len equal AND goal is substring of s+s
- **Tags:** string · **Shared code:** guard-empty

## The turn (five words)
**The rotation hides inside s+s**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-rotate-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "White-brick skylit compositor room with a ten-tile doubled rail and exact input, goal, and result plaques.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer points to CDEAB at indices 2 through 6 of the doubled ABCDEABCDE rail.",
    "face": "Unbothered serenity: half-lidded eyes, tiny closed smile, head level over the joint, deliberate hands on the short rail, weight even"
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "one pace inside on the side wall, a spare tile box against her hip, body turned to the ring's joint",
    "face": "Doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled aside, head turned to the joint, weight back on the far hip"
  },
  "null_marker": null,
  "data": "s=\"abcde\", goal=\"cdeab\". Doubled s is \"abcdeabcde\"; the goal appears contiguously starting at index 2, so return true.",
  "modifiers": [],
  "props": [],
  "turn": "The rotation hides inside s+s",
  "oddity": "The five-tile CDEAB segment glows inside the doubled source rail as TRUE lights below.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim bench, one hanging lamp pooled on the ring's joint as the only source, dust still in the beam",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Build each rotation separately and compare it; the doubled string already contains every rotation as a window.",
  "probe": {
    "room": "the skylit room with the ABCDEABCDE doubled rail",
    "who": "Buffer pointing to the highlighted CDEAB segment while Ness checks the goal",
    "impossible": "the rotation segment lighting up inside the doubled source",
    "means": "if lengths match, goal is a substring of s+s"
  },
  "notes": "Published example: ABCDE rotates to CDEAB, found in ABCDEABCDE starting at index 2. Both images show the exact strings and TRUE result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_312 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] White-brick skylit compositor room with a ten-tile doubled rail and exact input, goal, and result plaques.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer points to CDEAB at indices 2 through 6 of the doubled ABCDEABCDE rail.; Unbothered serenity: half-lidded eyes, tiny closed smile, head level over the joint, deliberate hands on the short rail, weight even

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a spare tile box against her hip, body turned to the ring's joint; Doubting lean: chin tucked, one eye slitted, cheek up, mouth pulled aside, head turned to the joint, weight back on the far hip

[DATA] s="abcde", goal="cdeab". Doubled s is "abcdeabcde"; the goal appears contiguously starting at index 2, so return true.

[ODDITY] The five-tile CDEAB segment glows inside the doubled source rail as TRUE lights below.

[TONE] hushed wonder, medium: Cool dim bench, one hanging lamp pooled on the ring's joint as the only source, dust still in the beam. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build each rotation separately and compare it; the doubled string already contains every rotation as a window.)
```

## Recall probe (§15)
1. **Which room?** the skylit room with the ABCDEABCDE doubled rail
2. **Who is in it, doing what?** Buffer pointing to the highlighted CDEAB segment while Ness checks the goal
3. **What is impossible?** the rotation segment lighting up inside the doubled source
4. **What does it mean?** if lengths match, goal is a substring of s+s

## Encoder notes
Published example: ABCDE rotates to CDEAB, found in ABCDEABCDE starting at index 2. Both images show the exact strings and TRUE result.
