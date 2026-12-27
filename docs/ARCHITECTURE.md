# Architecture

This page explains which files are the source of truth, what is generated from them, how the public site and LinearBits Learn consume them, and which checks hold the parts together. Paths that start with `../linear-bits/` belong to the [host repository](https://github.com/LinearBits/linear-bits), checked out beside this one.

- [The parts](#the-parts)
- [Sources of truth](#sources-of-truth)
- [Two kinds of room specification](#two-kinds-of-room-specification)
- [The grammar and its copies](#the-grammar-and-its-copies)
- [Generators](#generators)
- [The city build and pin](#the-city-build-and-pin)
- [Artwork](#artwork)
- [The Learn screens in `web/`](#the-learn-screens-in-web)
- [Gates](#gates)

## The parts

| Part | Role | Consumer |
| --- | --- | --- |
| `docs/` | The v3.1 grammar, a retained copy of the v2.19 grammar, the v3.1 room specs and the historical book | Generators in `linear-bits`; the v3.1 text also feeds the city's Grammar page |
| `catalog/designed/` | The asset workstation: cast, settings, beacons, props, cues, the alphabet, and one spec and render prompt per catalog problem | Generators in `linear-bits`; the alphabet also feeds the city |
| `assets/` | Room paintings that are under review or selected for Learn | The catalog publisher in `linear-bits` |
| `city/` | The public site and its content export: grammar, room specs, prompts and source paintings | `city.linearbits.com`; the grammar and manifest are pinned into `linear-bits` |
| `web/` | React screens for Learn | The Learn bundle, through the `@memory/*` and `@memory-platform/*` aliases |

This repository contains no backend and no 3D scene code. The district scenes and the city's world data live in [`packages/rooms-3d`](https://github.com/LinearBits/linear-bits/tree/main/packages/rooms-3d) in `linear-bits`.

## Sources of truth

| Subject | Edit this | Do not edit |
| --- | --- | --- |
| v3.1 grammar | `docs/memory-room-grammar-v3-human-inference.md` | `city/src/data/grammar-sections/v3-*.json` |
| v2.19 grammar | `city/content/memory-language/grammar.md` and the matching file in `city/content/memory-language/sections/` | The [copies listed below](#the-grammar-and-its-copies) |
| v3.1 room specs | `docs/memory-room-specs/*.md` | `localDepthRoomSpecs.generated.ts` and `depth_rooms.json` in `linear-bits` |
| Catalog problem rooms | `catalog/designed/problems/rooms.json` | `INDEX.md` and the `BY-*.md` files in `catalog/designed/problems/` |
| Settings, beacons, props, channels | `catalog/designed/assets/` | — |
| Memory Alphabet | `catalog/designed/memory-alphabet/index.json` and each `prompt.md` | `city/src/data/alphabet.json` |
| Inference cues | Section 3.7 of the v2.19 grammar | `catalog/designed/memory-language/inference-cues/` |
| Public room library | `city/content/rooms/<id>.json` and `<id>.md` | `city/public/data/` |
| Quiz chapters | `web/apps/memory-language/reader/memoryLanguageQuiz*.ts` | `memoryLanguageChapters.ts` in `linear-bits` |
| Districts | `../linear-bits/packages/rooms-3d/src/` | — |

`catalog/designed/tools/assemble-rooms.mjs` writes each room's `prompt.md` from `rooms.json`, but many committed prompts also hold reviewed wording that `rooms.json` does not. Treat them as reviewed text: assemble one room at a time and check the diff.

`docs/memory-language-book.md`, its two JSON files, `docs/memory-language-rule-summaries.json` and `docs/memory-room-language.html` are kept as historical artifacts or build inputs. They are not competing rules; section 0 of the v3.1 grammar sets the order of precedence.

## Two kinds of room specification

The repository holds two families of specification. They have different schemas, checks and destinations.

| | Catalog problem rooms | v3.1 room specs |
| --- | --- | --- |
| File | `catalog/designed/problems/rooms.json` | One Markdown file with a YAML block in `docs/memory-room-specs/` |
| Grammar | v2 room sentence: setting, anchor, data, oddity, tone, climb, probe | v3.1: adds `causal_inference`, `temporal_mode`, `style_mode` and depth zones |
| Entries | 381 problems, exactly one each | 467 files: 457 in v3.1 and 10 archived. A problem can have several |
| State | Image reviews in `visual-cue-reviews.json`, withdrawn images in `retired-room-images.json` | `publication_state`: `test`, `published` or `archived` |
| Check | `make specs-check`, plus `catalog/designed/tools/validate-rooms.mjs` | The inference linter, inside `make grammar-check` |
| Reaches Learn through | `build-memory-room-specs` | `export-depth-rooms` |

The 380 rooms in the public library are the city's export of the first family. The [authoring guide](AUTHORING.md) covers the second.

## The grammar and its copies

Learn's generators read the v2.19 grammar from a pinned release, not from this checkout. [`publicMemoryLanguageSource.mts`](https://github.com/LinearBits/linear-bits/blob/main/web/scripts/generators/publicMemoryLanguageSource.mts) opens the pinned copy and fails when its hash differs from the pin.

```mermaid
flowchart TD
  src["city/content/memory-language/grammar.md"]
  pub["city/public/content/memory-language/grammar.md"]
  manifest["city/content/manifest.json"]
  pin["linear-bits: web/content/big-o-city-release/<br/>grammar.md, manifest.json, pin.json"]
  served["linear-bits: web/public/erp-apps/big-o-city/<br/>content/memory-language/grammar.md"]
  gen["linear-bits: web/src/content/_generated/<br/>memoryRoomGrammar.ts and others"]
  mirror["catalog/designed/memory-language/<br/>grammar mirror, sections, inference cues"]

  src -->|"npm run refresh:manifest"| pub
  src -->|"npm run refresh:manifest"| manifest
  src -->|"big-o-city:import"| pin
  manifest -->|"big-o-city:import"| pin
  pin -->|"big-o-city:import"| served
  pin -->|"build-memory-room-grammar"| gen
  pin -->|"build-memory-language-inference-assets"| mirror
```

`docs/memory-room-grammar.md` is a separate, retained copy that other documents link to. Its text differs from the pinned grammar in places, such as prime rule 3 on lettering. Only `build-memory-language-inference-assets -- --authoring` reads it.

To change the v2.19 grammar:

1. Edit `city/content/memory-language/grammar.md` and the matching file in `city/content/memory-language/sections/`. No script in this repository splits the full text into sections.
2. Run `npm --prefix city run refresh:manifest`, then `node city/scripts/compile-language-data.mjs`.
3. Commit here. The next step reads committed files, not the working tree.
4. Run `npm --prefix ../linear-bits run big-o-city:import`.
5. Run `npm --prefix ../linear-bits/web run build-memory-room-grammar` and `npm --prefix ../linear-bits/web run build-memory-language-inference-assets`.
6. Run `make grammar-check`. It stops at the first file that is out of date. Run the matching `build-` script below, then run the check again until it passes.
7. Commit the results in both repositories.

## Generators

Every generator that reads this repository runs from `linear-bits`, and its output is committed there. The scripts find this checkout through [`memoryLanguage.mjs`](https://github.com/LinearBits/linear-bits/blob/main/web/scripts/lib/memoryLanguage.mjs), which expects `../linear-memory-language` beside `linear-bits`.

Run each as `npm --prefix ../linear-bits/web run <script>`.

| Script | Reads | Writes |
| --- | --- | --- |
| `build-memory-room-grammar` | The pinned grammar | `memoryRoomGrammar.ts` and `memoryLanguageShowcase.ts` |
| `build-memory-language-inference-assets` | The pinned grammar | The mirror in `catalog/designed/memory-language/`, and the cue entries in `asset-index.json` |
| `build-memory-room-specs` | `rooms.json`, `problems.json` and `asset-index.json` in `catalog/designed/` | The room index, one shard per setting, and the lexicon |
| `export-depth-rooms` | `docs/memory-room-specs/` | `localDepthRoomSpecs.generated.ts` and the backend's `depth_rooms.json` |
| `build-memory-language-public-quiz` | The generated `memoryLanguageShowcase.ts` | The learner copy of the inference quiz |
| `build-memory-language-cipher-art` | Reference sheets in `catalog/designed/` | Cropped WebP images and their manifest |
| `build-memory-language-quiz-sources` | `web/apps/memory-language/reader/memoryLanguageQuizCore.ts` | The responsive quiz-image manifest |
| `build-memory-language-chapters` | `web/apps/memory-language/reader/memoryLanguageQuizData.ts` | Chapter metadata for public pages |
| `build-memory-language-book` | `docs/memory-language-book.md` and its JSON files | The historical book and its metadata |

The [build guide](https://github.com/LinearBits/linear-bits/blob/main/docs/BUILD.md) in `linear-bits` documents the outputs and the order in full.

| Variable | Default | Purpose |
| --- | --- | --- |
| `MEMORY_LANGUAGE_DIR` | `../linear-memory-language` beside `linear-bits` | Read the sources from another checkout. The Makefile here sets it to this directory |
| `MEMORY_ROOM_WORKSTATION` | `catalog/designed` in this checkout | Read or write another copy of the asset workstation |
| `MEMORY_ROOM_SPECS_DIR` | `docs/memory-room-specs` in this checkout | Lint another folder of specifications |
| `LINEARBITS_REQUIRE_MEMORY_LANGUAGE_SOURCE` | Unset | `1` makes a check fail when this checkout is missing instead of skipping. The Makefile here sets it to `1` |

## The city build and pin

`city/` is a Vite and React project with its own lockfile and license files. It builds without `linear-bits`.

1. `city/scripts/compile-language-data.mjs` turns the grammar sections, cast sheets, cues, asset index and alphabet into JSON under `city/src/data/`. Those files are committed, so you run it only after changing a source.
2. `city/scripts/build-seo-assets.mjs` writes `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt` into `city/public/`. It runs at the start of every build.
3. `tsc` checks types and `vite build` writes `city/dist/`. The build also copies the license files, the third-party notices and `revision.txt` into `dist/`.

The 3D districts come from `@linearbits/rooms-3d`. By default, local builds and CI use the release package pinned in `city/package-lock.json` (and `city/tsconfig.json` resolves it first). Set `LINEARBITS_USE_SIBLING_ROOMS_3D=1` to opt into `../linear-bits/packages/rooms-3d/src` in Vite and `check:content`.

`city/content/manifest.json` lists every exported file with its SHA-256 hash and license, and every room with its paintings. `linear-bits` stores a snapshot of the manifest and the grammar, with the commit they came from, in `../linear-bits/web/content/big-o-city-release/`. `make city-pin-check` fails when the snapshot differs from its recorded hashes, when Learn's published rooms no longer match the release, or when the counts change from 380 rooms and 476 paintings.

Learn's own Big O City pages read their room index from `../linear-bits/web/public/erp-apps/big-o-city/data/rooms.json`, not from `city/`.

## Artwork

| Location | Stored in | Contents |
| --- | --- | --- |
| `city/art/`, `city/content/**/*.png` | Git LFS | Approved source paintings and reference sheets for the public city |
| `assets/memory-scene-previews/` | Git LFS | Plates for v3.1 rooms. `catalog/designed/depth-room-preview-sources.json` names the selected ones and locks their hashes |
| `catalog/room-backplates/` | Git LFS | A background plate for the wooden-rods version of Two Sum II |
| `catalog/source-corrections/` | Git | Corrected source images used by `assets:render-corrections` in `linear-bits` |
| `catalog/designed/**` images | Mostly ignored by Git | Working renders kept in object storage. Only selected paintings are committed |
| `catalog/generated/` | Ignored by Git | Local build output |

The catalog publisher in `linear-bits` optimizes the selected paintings and uploads them to the image CDN under `/catalog/`. The city and Learn both load the optimized files, so neither needs the source paintings at run time.

## The Learn screens in `web/`

Learn mounts `web/` as a sibling suite. The mount is declared in [`siblingSuites.mjs`](https://github.com/LinearBits/linear-bits/blob/main/web/scripts/lib/siblingSuites.mjs). Without this checkout, Learn builds against typed stubs in `../linear-bits/web/src/lib/memory/unavailableMemoryLanguage/` and shows no Memory Language entry in its navigation.

| Folder | Alias | What it holds |
| --- | --- | --- |
| `web/apps/memory-language/chrome/` | `@memory/chrome` | Page frame, sections, error boundaries and shared hooks |
| `web/apps/memory-language/reader/` | `@memory/reader` | The grammar reference, chapter pages and picture quizzes |
| `web/apps/memory-language/rooms/` | `@memory/rooms` | One room: the dialog, the scene decoder and the study rail |
| `web/apps/memory-language/house/` | `@memory/house` | The Memory House: foyer, walks between rooms, comparisons and drills |
| `web/apps/memory-language/similar/` | `@memory/similar` | The similar-problems dialog |
| `web/apps/memory-language/city/` | `@memory/city` | Big O City inside Learn: the 3D stage, room library and grammar pages |
| `web/apps/memory-language/palaces/` | `@memory/palaces` | Memory Palaces, a walkable 2D memory game |
| `web/memoryPlatform/` | `@memory-platform` | A review screen for Learn's admin console |
| `web/modules/learning/` | — | Three platform manifests: `memory-language`, `big-o-city` and `palaces` |

Learn shows the reader at `/learn/memory`, the Memory House at `/learn/memory/rooms`, and the city and palaces at `/learn/memory/worlds`. The `/learn/memory/city` and `/learn/memory/palaces` addresses in the manifests, and the older `/learn/memory-language` address, redirect to those pages.

An arrow means "may import":

```mermaid
flowchart LR
  similar --> house
  similar --> rooms
  similar --> reader
  house --> rooms
  house --> reader
  house --> chrome
  rooms --> reader
  reader --> chrome
  city --> chrome
  palaces --> chrome
  manifests["modules/learning"] -.->|"lazy pages only"| city
  manifests -.->|"lazy pages only"| palaces
```

Two boundaries matter most when you change these screens:

- **Into Learn.** Import the host only through `@/lib`, `@/platform`, `@/design` and `@/shell`. Older imports from other host folders are frozen in [`scripts/hostImportBaseline.json`](../scripts/hostImportBaseline.json), and that list may only shrink.
- **From Learn.** Learn loads this suite through [`memoryLanguageChunks.ts`](https://github.com/LinearBits/linear-bits/blob/main/web/src/shell/memoryLanguageChunks.ts), its module loader and its admin console. If you rename or change an export that Learn imports, change the stub too. `unavailableMemoryLanguageParity.test.ts` in `linear-bits` compares them.

The city pages import one file from outside `web/`: `city/src/RoomSceneHost.tsx`, which falls back to text when WebGL is missing or a scene fails.

## Gates

Prepare the workspace once. Clone [`linear-bits`](https://github.com/LinearBits/linear-bits) beside this repository. In it, run `node scripts/release/prepare-courses.mjs`, then `npm ci`, then `npm run build:workspaces`. The first command fetches [`linear-courses`](https://github.com/LinearBits/linear-courses) and [`linear-encyclopedia`](https://github.com/LinearBits/linear-encyclopedia) as siblings, at the commits in `../linear-bits/.github/workspace-revisions.json`. The room-spec check loads Learn's problem catalog from them.

| Gate | What fails it |
| --- | --- |
| `make grammar-check` | A generated grammar, cue, quiz, chapter or book file that is out of date, or a specification that breaks the [linter rules](AUTHORING.md#what-the-linter-checks) |
| `make specs-check` | Generated room modules that differ from `catalog/designed/problems/rooms.json`, or an inventory other than 381 problems and 381 rooms |
| `make city-pin-check` | A city snapshot in `linear-bits` that does not match its pin |
| `make city-check` | A public file that is missing, unlisted, changed or unlicensed; a wrong count; or private review data in a public spec. Needs the Git LFS paintings |
| `make web-arch` | A disallowed layer import, a circular import, a new host import, or a file over 600 lines that is not on the shrink-only list |
| `make web-test` | A failing UI test in `web/` |

`make check` runs the first five. It does not run `make web-test`, and it does not check `export-depth-rooms`; that check is `npm --prefix ../linear-bits/web run check-depth-rooms`.

On pull requests, GitHub Actions installs, tests, checks and builds the city. The jobs that need `linear-bits` run on pushes to `main` when the repository variable `LINEARBITS_HOST_CHECKS` is `true`.
