# Memory Alphabet scenes

This family contains the 36 cinematic room plates used by the Classic Memory Alphabet route: `n0`–`n9`, then `a`–`z`. The user-approved `d-drum/room.png` is the visual standard for scale, character contact, room depth, lighting, and readable physical reaction.

Each stable peg ID owns two source artifacts:

- `<peg-id>/prompt.md` — canon references, fixed address, action, camera, exclusions, and retrieval check.
- `<peg-id>/room.png` — 1376 × 768, 8-bit RGB master.

`index.json` is the ordered route manifest. These scenes are separate from the fixed problem-room corpus and must not be added to [`../problems/rooms.json`](../problems/rooms.json).

Validate the complete family from the repo root with:

```sh
node catalog/designed/tools/validate-memory-alphabet.mjs
```

When revising a plate, preserve its stable ID and prompt, keep the character physically connected to the memory object, and replace the render only after checking the interaction, reaction, room coherence, and thumbnail silhouette.
