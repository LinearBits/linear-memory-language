# Clean directories recursively — memory room

> Medium · Streams & I/O / Streams & I/O · pattern: Recursive directory walk · O(entries log entries)
> Folder: `problems/nesting-drawers/badger/prep-streams-io-clean-directories-recursively/` · legacy plate: `memory-scenes/problems/streams-io/clean-directories.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the path of a root directory, delete every directory in its tree, the root included, that is empty or becomes empty once its empty subdirectories are deleted; files are never deleted, and the answer is the tree left on disk.
- **Idea:** Recurse depth-first; delete each directory once it's empty.
- **Recipe:** recurse children; if no entries remain -> Remove(root)
- **Tags:** design · **Shared code:** guard-empty, dequeue, sort-call

## The turn (five words)
**Children first, then the parent.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-clean-directories-recursively",
  "setting": "nesting-drawers",
  "kit": "badger",
  "settingLine": "Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [],
  "witness": null,
  "null_marker": null,
  "data": "Before: root/a/b is empty and root/keep/data.txt is nonempty. After: b and a are gone; root/keep/ and root/keep/data.txt remain.",
  "modifiers": [],
  "props": [],
  "turn": "Children first, then the parent.",
  "oddity": "The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(entries)"
  },
  "trap": "Test each directory for emptiness on the way down — a parent is never empty until its children go first.",
  "probe": {
    "room": "Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.",
    "who": "Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.",
    "impossible": "The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.",
    "means": "postorder recurse into children, delete a directory only once it has no remaining entries, preserve every file-bearing branch"
  },
  "notes": "Worked-example audit: The prior drawers did not identify the published root/a/b and keep/data.txt case. Both reviewed bitmaps show the two postorder removals and exact surviving paths."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`nesting-drawers`](../../../../assets/settings/nesting-drawers/prompt.md) — Wall of tiny nesting drawers
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_232 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Before: root/a/b is empty and root/keep/data.txt is nonempty. After: b and a are gone; root/keep/ and root/keep/data.txt remain.

[ODDITY] The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test each directory for emptiness on the way down — a parent is never empty until its children go first.)
```

## Recall probe (§15)
1. **Which room?** Archive drawer wall with root, nested empty a/b drawers, and a separate keep drawer containing data.txt.
2. **Who is in it, doing what?** Badger removes empty b first, then newly empty a, leaving the keep/data.txt drawer untouched.
3. **What is impossible?** The nested b drawer vanishes before its parent a, while the nonempty keep branch persists.
4. **What does it mean?** postorder recurse into children, delete a directory only once it has no remaining entries, preserve every file-bearing branch

## Encoder notes
Worked-example audit: The prior drawers did not identify the published root/a/b and keep/data.txt case. Both reviewed bitmaps show the two postorder removals and exact surviving paths.
