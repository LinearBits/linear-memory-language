# Find files size larger than 5M — memory room

> Medium · Streams & I/O / Streams & I/O · pattern: Filesystem walk with size filter · O(entries log entries)
> Folder: `problems/stairwell-landing/badger/prep-streams-io-find-files-size-larger-than-5m/` · legacy plate: `memory-scenes/problems/streams-io/large-files.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a directory tree (listed as entries with path, size in bytes and isDir; the first entry is the root directory), return the sorted paths of every file strictly larger than 5 MiB (5 × 1024 × 1024 = 5,242,880 bytes); directories are never counted.
- **Idea:** Walk every entry, skip directories, collect the paths of files over 5 MiB, then sort them.
- **Recipe:** filepath.Walk; skip dirs; keep Size()>5*1024*1024; sort.Strings(matches)
- **Tags:** design · **Shared code:** sort-call

## The turn (five words)
**Walk all; keep only heavy.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-find-files-size-larger-than-5m",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "root/small.txt is 1 KiB and root/medium.dat is 3 MiB, both rejected; root/big.bin is 6 MiB and root/huge.zip is 10 MiB, both accepted.",
  "modifiers": [],
  "props": [],
  "turn": "Walk all; keep only heavy.",
  "oddity": "The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(entries)"
  },
  "trap": "Read each file's bytes to learn how big it is — the directory entry already carries the size.",
  "probe": {
    "room": "File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.",
    "who": "Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.",
    "impossible": "The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.",
    "means": "walk filesystem entries, skip directories, keep file Size()>5*1024*1024, then sort matches to [root/big.bin,root/huge.zip]"
  },
  "notes": "Worked-example audit: The prior generic sacks did not show any file paths or size test. Both reviewed bitmaps preserve the published classifications and sorted paths; MiB labels are exact equivalents of the byte values."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_317 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.; Attentive reaction directed toward the checked output.

[DATA] root/small.txt is 1 KiB and root/medium.dat is 3 MiB, both rejected; root/big.bin is 6 MiB and root/huge.zip is 10 MiB, both accepted.

[ODDITY] The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.

[TONE] warm triumph, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read each file's bytes to learn how big it is — the directory entry already carries the size.)
```

## Recall probe (§15)
1. **Which room?** File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.
2. **Who is in it, doing what?** Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.
3. **What is impossible?** The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.
4. **What does it mean?** walk filesystem entries, skip directories, keep file Size()>5*1024*1024, then sort matches to [root/big.bin,root/huge.zip]

## Encoder notes
Worked-example audit: The prior generic sacks did not show any file paths or size test. Both reviewed bitmaps preserve the published classifications and sorted paths; MiB labels are exact equivalents of the byte values.
