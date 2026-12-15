# Algorithm pattern music signatures

This folder defines one short, original mnemonic melody for every pattern memory scene in Learn: the 24 canonical course patterns plus the separate directed-cycle canvas scene. The stable integration key is the `pattern-*` ID; `source.memorySceneId` keeps the corresponding Algorithms House painting alias.

Each pattern folder contains:

- `signature.json` — the authoritative tempo, meter, tonality, eight-event motif, timbre, semantic mapping, render contract, and future problem bindings.
- `prompt.md` — a ready-to-paste music-generation prompt plus its negative prompt.
- Reserved future renders: `motif.mid`, `loop-master.wav`, `loop.ogg`, and `loop.mp3`. These files are intentionally absent while the record is `designed`.

The motif is the identity. A generator may vary accompaniment in bar 3, but it must preserve the listed scale degrees and durations. Duration tokens are `s` = sixteenth note, `e` = eighth note, `q` = quarter note, and `dq` = dotted quarter note.

## Shared sound contract

- Exactly four bars, with the hook audible immediately and a sample-accurate loop back to bar 1.
- Entirely original, wordless, melody-forward, sparse, playful, and comfortable beneath focused learning.
- At most four layers, mono-compatible, no fades, no tempo/key drift, and no imitation of artists, songs, games, or franchises.
- Render masters at 48 kHz / 24-bit, -18 LUFS integrated, and no higher than -1 dBTP; derive OGG and MP3 from the approved master.
- Keep Fast & Slow Pointers (`pattern-cycle-detection`) distinct from Directed Graph Cycle Detection (`pattern-directed-cycle-detection`).

`bindings.problemIds` is empty by design. Learn currently owns 381 problem paintings but no authoritative pattern-to-problem ID map; those bindings can be added when the product integration is defined.

Run the focused catalog check from the repository root:

```bash
node catalog/designed/assets/music-signatures/validate.mjs
```
