# Designed-Asset — the memory-room workstation

Everything needed to generate Big O City's memory rooms, in one place: the grammar that
defines them, the cast, the unified assets every room quotes, and one folder per problem
holding its room spec and paste-ready render prompt — nested so that problems which share a
room and an anchor (and therefore the same assets) sit together.

```
catalog/designed/
├── README.md                      ← this file
├── memory-language/               ← the grammar (source of truth is city/content/memory-language/grammar.md)
│   │                                (this folder is a generated mirror)
│   ├── sections/                  ← one file per section (00-intro … 23-log)
│   ├── grammar.json · showcase.json  ← machine form (what the tools read)
│   └── characters/<id>/<id>.md    ← 13 cast specs + Destiny's trap-door design + ART DROP FOLDERS
├── assets/                        ← the unified objects — one folder per asset, one prompt.md each + ART DROP
│   ├── STYLE.md                   ← the house [STYLE] block + global rules (paste verbatim)
│   ├── REVIEW.md                  ← audit log: the 54 findings applied across the 95 briefs
│   ├── asset-index.json           ← machine index of every asset id
│   ├── settings/<id>/prompt.md    ← 19 rooms (pantry-run, key-cabinet, stairwell-landing, bike-stand…)
│   ├── beacons/<id>/prompt.md     ← 32 signs (big-head, long-arms, too-hot-too-cold, gear-nest…)
│   ├── props/<id>/prompt.md       ← 43 implementation props (bare-hook, dummy-ring, high-water-peg…)
│   ├── channels/<id>/prompt.md    ← rug, climb picture, trap door
│   └── music-signatures/<pattern-id>/ ← algorithm motifs, render prompts, and future audio
├── memory-alphabet/               ← 36 Classic peg scenes (`n0`–`n9`, `a`–`z`) + ordered index
├── problems/                      ← one folder per problem, nested by setting → anchor kit
│   ├── INDEX.md                   ← every room, by setting and kit
│   ├── BY-SCENE.md                ← scene kits: one setting+anchor, the rooms that reuse it, shared props
│   ├── BY-SHARED-CODE.md          ← problems whose solutions share the same main code block
│   ├── BY-PATTERN.md              ← problems by solving pattern
│   ├── problems.json              ← catalog export (title, tags, pattern, recipe, solution, echoes…)
│   ├── rooms.json                 ← every room spec (the encoder's output; edit here, re-assemble)
│   └── <setting>/<kit>/<problem-id>/prompt.md   ← spec + assets used + paste-ready render prompt + ART DROP
└── tools/                          ← plain Node, no dependencies
    ├── validate-memory-alphabet.mjs ← complete-scene, prompt, cast, and PNG contract checks
    ├── validate-rooms.mjs         ← hard-rule checks over rooms.json (owners, ids, density, tone, probe…)
    ├── assemble-rooms.mjs         ← rooms.json → problems/** prompt.md files + READMEs + INDEX
    ├── build-groupings.mjs        ← rooms.json + problems.json → BY-SCENE / BY-SHARED-CODE / BY-PATTERN
    └── lib.mjs                    ← shared helpers (paste blocks, climb map, rug map, co-anchors)
```

## The pipeline (how to make a room)

1. **Assets first.** Render every visual `assets/{settings,beacons,props,channels}/**/prompt.md` reference sheet once (and every
   `memory-language/characters/*/` sheet). Drop the renders into the same folders. These are
   the canon: every room must quote them, never redesign them — that is what makes a
   pantry, a staircase, a thermostat recognisable across 381 rooms. Music prompts live under
   `assets/music-signatures/` and follow their own audio render contract.
2. **Pick a kit.** Open `problems/INDEX.md`: rooms are grouped by **setting** (the room) and
   **kit** (the anchor: an owner like Badger, or a beacon like `long-arms`). Rooms in one kit
   share the setting asset, the anchor asset and most props — render them as a family.
3. **Render the room.** Each `problems/<setting>/<kit>/<id>/prompt.md` carries the room spec,
   the list of assets it uses (linked), the recall probe, and a paste-ready render prompt in
   §12 order (`[STYLE]` → `[SETTING]` → anchor → supports → `[DATA]` → `[ODDITY]` → `[TONE]`
   → `[RUG]` → `[CLIMB]`). Drop the plate into that folder as `room.png`.
   Once a parent or extended plate is published, preserve it: a visual correction is a new
   `variants/room-visual-cue.png` with `variants/prompt-visual-cue.md`. It is selected first only
   after an `approved` entry in `problems/visual-cue-reviews.json`; rejected or unreviewed cues
   stay in the workstation while the unchanged older rooms remain selected and publishable.
   A variant without its exact submitted prompt can only be recorded as rejected with
   `prompt-provenance-missing`, a null prompt hash, and a null grammar version.
4. **Change a spec, not a prompt.** Edit `problems/rooms.json`, then:

   ```bash
   node tools/validate-rooms.mjs
   node tools/assemble-rooms.mjs --only-ids=<problem-id>
   node tools/build-groupings.mjs
   ```

   The second command overwrites that room's `prompt.md`. Without `--only-ids` it rewrites
   every prompt, including reviewed wording that `rooms.json` does not hold, so read the diff.
   See [Editing a catalog problem room](../../docs/AUTHORING.md#editing-a-catalog-problem-room).
   Amend the grammar itself in
   `city/content/memory-language/grammar.md`, then follow the
   [grammar update steps](../../docs/ARCHITECTURE.md#the-grammar-and-its-copies), which also
   refresh `memory-language/`.

### Google enhanced extra rooms

The optional Vertex AI job sends each authored render prompt, its existing `room.png`,
and the pictured characters' canonical sheets to the `linearpad-196120` project. A
per-problem `variants/brief-google-enhanced.md` can direct the camera and action instant
without changing algorithm meaning. It saves `variants/room-google-enhanced.png`, the
exact submitted prompt, and a hash/provenance record; it never replaces `room.png`.

Inspect a draft beside the authored room, character sheets, and §13 checklist. After approval,
set `publication` to `approved` in that problem's `variants/google-enhanced.json`, run
`npm --prefix ../linear-bits run assets:sync-designed-rooms`, then use the
existing `assets:publish` workflow. Two Sum publishes only its approved Destiny parent and
book-scene alternate, so do not register a Google alternate for it.

## The word budget
The grammar caps a render prompt at **340 words after `[STYLE]`, +75 per extra body** — image
models attend to the head of a prompt and lose the tail, and the tail is where the rug and the
climb live. `assemble-rooms.mjs` enforces it exactly as the grammar prescribes: keep every block
whole if it fits; else compress each face to its tell plus one clause; only then drop from the
tail in the order `[TRAP]` → `[MODIFIERS]` → `[WITNESS]` — never `[RUG]` or `[CLIMB]`. Each
prompt.md states what happened, and the untrimmed wording always remains in the room spec printed
directly above the prompt. Today: **381 of 381 rooms inside budget**, 150 with compressed faces, 69 with a tail block dropped.

## Where to start rendering
`problems/BY-SCENE.md` is ordered by how many rooms reuse a kit — the top rows buy the most
coverage per asset. `problems/BY-SHARED-CODE.md` groups problems whose solutions contain the
same code block, so a family can be authored (and rendered) in one sitting.

## Invariants worth remembering
- Humans own nothing; only Badger (DFS), Gigabyte (BFS), Buffer (strings) and Mr. Null
  (invalidity) own. Every room is one sentence: setting + anchor ! action + data + rug +
  oddity + tone + climb. No readable text, ever. One object, one meaning — see
  `assets/STYLE.md` for the reservations.
- Legacy plates under `memory-scenes/problems/**` were rendered under grammar v1.x (humans
  owned techniques). Each prompt.md links its legacy plate for reference only.
