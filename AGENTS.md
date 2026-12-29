# linear-memory-language agent contract

These instructions apply to every AI or automation agent working in this repository. The host platform's contract in [LinearBits](https://github.com/LinearBits/linear-bits/blob/main/AGENTS.md) also applies.

This repository owns the Memory Language sources:

- `docs/`: the grammar (v2.19 and v3.1), the book and its data, the room specifications, and the technical cast
- `catalog/`: the Designed-Asset workstation, room backplates, and source corrections
- `assets/`: authoring art (Git LFS)
- `city/`: Big O City, with its own licenses and `npm` project. It draws its districts with `@linearbits/rooms-3d`, built from `../linear-bits/packages/rooms-3d/src`, which owns the district scenes and the city's world data
- `web/`: the Memory Language UI. `apps/memory-language/` (`@memory/*`) holds the reader (`reader/`), the memory rooms (`rooms/`), the Memory House (`house/`), the similar-problems dialog (`similar/`), the Big O City pages (`city/`), the Memory Palaces game (`palaces/`) and their page frame (`chrome/`, built on `@linearbits/sdk/ui`); `memoryPlatform/` (`@memory-platform/*`) holds the admin review; `modules/` holds its platform modules: `memory-language`, and `big-o-city` and `palaces`, whose manifests declare `/learn/memory/city` and `/learn/memory/palaces` (Learn redirects those, `/erp/big-o-city` and `/erp/palaces` to `/learn/memory/worlds`)

## Authoring

- Room authoring follows [Memory Room Grammar v3.1](docs/memory-room-grammar-v3-human-inference.md); [docs/AUTHORING.md](docs/AUTHORING.md) lists the steps. Every room defines a `causal_inference` block (Visual Paradox → Constraint Question → Invariant Rule → Code Mapping), declares `temporal_mode` and `style_mode`, draws from its Palace Wing, and uses real physical interactions in the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic. Never replace a character interaction with an icon or diagram.
- Art goes through Git LFS (`assets/**/*.png`, `catalog/**/*.png`, and the paths in `city/.gitattributes`). Renders under `catalog/designed/` and `catalog/generated/` are working copies whose bytes live in R2; they stay ignored.
- Big O City is public content. Keep learner data, private reference solutions, and unreleased authoring material out of `city/`.

## Cross-repository boundaries

- Keep this checkout beside `../linear-bits`.
- The generators that read these sources live in `../linear-bits/web/scripts/generators/` and `../linear-bits/scripts/`, and run from there. They find this checkout through `../linear-bits/web/scripts/lib/memoryLanguage.mjs` (`MEMORY_LANGUAGE_DIR` overrides the path). Their outputs are committed in `linear-bits`.
- After changing a source here, regenerate in `linear-bits` (for example `npm --prefix ../linear-bits/web run build-memory-room-specs` after editing `catalog/designed/problems/rooms.json`) and commit both repositories. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#generators) maps each source to its generator.
- After committing a change Learn consumes, update `../linear-bits/.github/workspace-revisions.json` (`make workspace-sync` in `../linear-bits`). After changing `city/content/manifest.json` or `city/content/memory-language/grammar.md`, commit it and re-pin with `npm --prefix ../linear-bits run big-o-city:import`, then run `build-memory-room-grammar` and `build-memory-language-inference-assets`, which read the pinned grammar, and `make grammar-check`, which reports any other file to rebuild. `docs/memory-room-grammar.md` is a retained copy those generators do not read.
- Learn mounts `web/` as the `memory-language` sibling suite (`../linear-bits/web/scripts/lib/siblingSuites.mjs`); without this checkout it builds against the stubs in `../linear-bits/web/src/lib/memory/unavailableMemoryLanguage/`. Changing an export Learn imports from `@memory/*` or `@memory-platform/*` means changing its stub too (`unavailableMemoryLanguageParity.test.ts` beside the stubs checks it), and a detached build offers no Memory Language nav entry or sitemap row (`memoryLanguageAttached()`). The UI imports the host only through `@/`; the room kernel other Learn features embed (`@/surfaces/learning/learn/memory-room/`) and the generated data (`@/content/_generated/`) stay in Learn. Test it with `make web-test`. `make web-arch` (`scripts/check-arch.mjs`, part of `make check`) holds the layer order reader ← rooms ← house ← similar and chrome ← city, palaces, keeps each module manifest to the SDK (a manifest may lazy-load only `@memory/city/pages/*` and `@memory/palaces/pages/*`), the shrink-only file-size ratchet, and the host imports outside `@/lib`, `@/platform`, `@/design` and `@/shell`, which are frozen in `scripts/hostImportBaseline.json`.

## Verification

- `make check` runs Learn's Memory Language checks against this checkout, the Big O City pin check, and Big O City's public export check.
- Run the smallest check that proves a change; `make help` lists them.
- Preserve unrelated work, and never commit secrets.

## Cross-repo engineering standards

Follow the canonical [LinearBits cross-repo standards](https://github.com/LinearBits/.github/blob/main/standards/INDEX.md) (local sibling path: `../.github/standards/INDEX.md`).

- Before any non-trivial change or refactor (>1 file, core/shared code, public contract, DB schema, or dependency), read `LLM-PLAYBOOK.md` and write the pre-refactor Change Contract.
- Follow the matching `languages/*.md` guide, `ARCHITECTURE-AND-EXTENSIBILITY.md`, `LOGGING-ERRORS-AND-OBSERVABILITY.md`, and `CANONICAL-LIBRARIES.md`.
- Repo-specific rules in this file narrow or override org defaults only where explicitly stated. Never add unapproved libraries, bypass extension points, or drive-by rewrite unrelated files.
