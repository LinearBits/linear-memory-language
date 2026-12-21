# ![The Memory Language](docs/showcase/cover.svg)

The Memory Language is a visual grammar for turning an algorithm, a rule or a concept into one picture of a room that you can read back into the idea. This repository holds the grammar, the room specifications, the cast and asset briefs, the public Big O City site, and the Memory Language screens that LinearBits Learn mounts. It is written for people who want to read rooms, author new ones, or work on the site.

[**Explore the site**](https://city.linearbits.com/) · [Read the grammar](https://city.linearbits.com/?page=grammar) · [Browse the rooms](https://city.linearbits.com/?view=gallery) · [Documentation](docs/README.md) · [Write a room](docs/AUTHORING.md) · [Discussions](https://github.com/LinearBits/linear-memory-language/discussions)

[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-2f6f4f)](LICENSE) [![Content: CC BY-NC-SA 4.0](https://img.shields.io/badge/content-CC%20BY--NC--SA%204.0-2f6f4f)](LICENSE-CONTENT.md) [![Node.js 24.19 or newer](https://img.shields.io/badge/node-%3E%3D24.19-2f6f4f)](.nvmrc)

<a href="https://city.linearbits.com/">
  <img src="docs/showcase/hero-diorama.png" alt="Three connected 1:12 handcrafted miniature walnut-and-brass Memory Palace rooms illuminated warmly against an obsidian-forest backdrop" width="100%">
</a>

A definition or a flashcard states a rule. A Memory Language room shows what the rule does: one physical event in the scene looks wrong, asking why it happens leads to the rule, and the rule leads to the code. The same characters, settings and objects keep the same meanings in every room, so a scene you have never seen is still readable.

[LinearBits Learn](https://github.com/LinearBits/linear-bits) builds its Memory Language reader, memory rooms and Memory Palaces from this repository. [city.linearbits.com](https://city.linearbits.com/) is the standalone public site, built from [`city/`](city/README.md).

## How a room is read

<picture>
  <source media="(max-width: 640px)" srcset="docs/showcase/steps.svg">
  <img src="docs/showcase/workflow.svg" alt="Step 01 Visual paradox → Step 02 Constraint question → Step 03 Invariant rule → Step 04 Concept or code" width="100%">
</picture>

Take the room for finding two numbers in a sorted list that add up to a target. Four jars stand on a pantry shelf in order: 2, 7, 11 and 15. The target is 9.

1. **Visual paradox.** The balance across Ness's shoulders dips and drags only her right hand inward, past 11, to 7.
2. **Constraint question.** Why did the right hand move and not the left?
3. **Invariant rule.** The jars are sorted, so when the sum is too large, moving the left hand could only make it larger.
4. **Code.** `if current_sum > target: r -= 1`

The [full specification of this room](docs/memory-room-specs/two-sum-sorted-v2.md) also records what would change with a different target. Every v3.1 room carries the same four steps and a counterfactual.

## Features

- **A two-part grammar.** [v2.19](docs/memory-room-grammar.md) defines the vocabulary: settings, owners, beacons, props, difficulty rugs and the cast. [v3.1](docs/memory-room-grammar-v3-human-inference.md) adds the causal chain above, plus palace wings, temporal modes and style modes.
- **A fixed cast.** Four non-human owners stand for one technique each: Badger for depth-first search, Gigabyte for breadth-first search, Buffer for strings and Mr. Null for invalid or missing values. Nine human performers own nothing. Destiny marks the wrong turn.
- **A memory alphabet.** [36 pegs](catalog/designed/memory-alphabet/README.md) give each digit and letter one object, one character action and one address.
- **Inference cues with near misses.** [26 cues](catalog/designed/memory-language/inference-cues/README.md) each pair something visible with the rule it implies, and with a similar scene that means something else.
- **A room library.** Search and filter 380 rooms and 476 paintings by topic, pattern, setting or complexity.
- **Big O City in 3D.** 16 districts drawn with the MIT-licensed `@linearbits/rooms-3d` package.
- **Checked sources.** A linter validates every v3.1 specification, and an export check compares every public file with a hash inventory.

<img src="docs/showcase/paradox-diorama.png" alt="Handcrafted miniature workshop where three clear glass cubes of still blue and emerald water hover calmly above dry felt pads beside a cast-iron rainwater trough" width="100%">

## Explore the site

| Page | What it shows |
| --- | --- |
| [Overview](https://city.linearbits.com/) | An introduction and an interactive four-step example |
| [The Grammar](https://city.linearbits.com/?page=grammar) | All 40 sections, searchable: 16 from v3.1 and 24 from v2.19 |
| [Memory Alphabet](https://city.linearbits.com/?page=alphabet) | The 36 pegs with their addresses, actions and prompts |
| [The Cast](https://city.linearbits.com/?page=cast) | The 14 characters: what each one means, how to recognize them, and the prompt text that keeps them consistent |
| [Inference Cues](https://city.linearbits.com/?page=cues) | The 26 cues as self-test cards |
| [Big O City 3D](https://city.linearbits.com/?page=city) | The 16 districts. This page needs WebGL |
| [Room Library](https://city.linearbits.com/?view=gallery) | The 380 public rooms with their paintings |
| [Extend](https://city.linearbits.com/?page=extend) | Ideas for using the grammar in other subjects, and the settings list |

Algorithms are the only subject with finished rooms here. The physics, medicine, language and history examples on the Extend page are design sketches.

<img src="docs/showcase/alphabet-diorama.png" alt="Dark walnut specimen cabinet holding eight handcrafted miniature objects in forest-green velvet cubbies: anchor, bell, drum, skeleton key, hourglass, guitar, quill in inkwell, and trophy cup" width="100%">

<details>
<summary><strong>Preview the Learn picture-quiz reader</strong></summary>

In [Tell the searches apart](https://linearbits.com/learn/memory/grammar/search-and-order), learners read the miniature scenes before naming the algorithm.

![Tell the searches apart in the LinearBits Learn reader](docs/showcase/book.png)

</details>

## Quick start

### Build Big O City

You need Git and Node.js 24.19 or newer (`.nvmrc` pins 24.19.0). No other repository, account or API key is required. `GIT_LFS_SKIP_SMUDGE=1` leaves the large source paintings as pointer files; the site loads optimized images from `linearbits.com`.

```sh
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/LinearBits/linear-memory-language.git
cd linear-memory-language
npm --prefix city ci
npm --prefix city run dev
```

Vite prints a local address, `http://localhost:5173/` by default. Open it to see the Overview page. Before you open a pull request, run the tests and the production build:

```sh
npm --prefix city test
npm --prefix city run build
```

The build type-checks the site and writes it to `city/dist/`. See the [city guide](city/README.md) for content updates, embedding and the checks that need the source paintings.

### Write a room

1. Read section 0 of the [v3.1 grammar](docs/memory-room-grammar-v3-human-inference.md) and one finished specification, such as [Two Sum II](docs/memory-room-specs/two-sum-sorted-v2.md).
2. Copy that file to a new name in [`docs/memory-room-specs/`](docs/memory-room-specs) and replace every field. Set `publication_state: test`.
3. Lint it from a checkout with [`linear-bits`](https://github.com/LinearBits/linear-bits) beside this one. Pass an absolute path:

   ```sh
   npm --prefix ../linear-bits/web run lint-memory-room-inferences -- "$PWD/docs/memory-room-specs/<your-room>.md"
   ```

The [authoring guide](docs/AUTHORING.md) walks through every field and the review that follows.

## How it works

The sources live here. The generators that read them live in `linear-bits`, and their output is committed there.

```mermaid
flowchart LR
  subgraph here["linear-memory-language"]
    grammar["Grammar v2.19<br/>city/content/memory-language/"]
    specs["Room specs, v3.1<br/>docs/memory-room-specs/"]
    catalog["Asset workstation<br/>catalog/designed/"]
    art["Source paintings, Git LFS<br/>assets/ and city/art/"]
    ui["Learn screens<br/>web/"]
    city["Public site<br/>city/"]
  end
  subgraph bits["linear-bits"]
    pin["City release pin<br/>web/content/big-o-city-release/"]
    gen["Generators<br/>web/scripts/generators/"]
    rooms3d["3D districts<br/>packages/rooms-3d"]
    learn["LinearBits Learn"]
  end
  cdn["Catalog image CDN"]
  site["city.linearbits.com"]

  grammar --> city
  grammar -->|"big-o-city:import"| pin
  pin --> gen
  specs --> gen
  catalog --> gen
  gen -->|"committed modules"| learn
  ui -->|"mounted as @memory/*"| learn
  rooms3d --> learn
  rooms3d --> city
  art -->|"optimized images"| cdn
  cdn --> learn
  cdn --> site
  city --> site
```

Learn does not read the grammar straight from this checkout. It reads a pinned copy of `city/content/memory-language/grammar.md`, so a grammar change reaches Learn only after a re-pin. Room specs and catalog files are read directly, and `linear-bits` pins the commit of this repository it was built with. [Architecture](docs/ARCHITECTURE.md) covers each path, the web layers and the gates.

## What the numbers count

| Number | What it counts | Source |
| --- | --- | --- |
| 40 grammar sections | 16 in v3.1 and 24 in v2.19 | [`city/src/data/grammar-toc.json`](city/src/data/grammar-toc.json) |
| 19 settings, 32 beacons, 43 props, 14 characters, 26 cues | The shared vocabulary | [`catalog/designed/assets/asset-index.json`](catalog/designed/assets/asset-index.json) |
| 36 pegs | Digits 0–9 and letters A–Z | [`catalog/designed/memory-alphabet/index.json`](catalog/designed/memory-alphabet/index.json) |
| 380 public rooms, 476 paintings | One room per problem in the public library | [`city/content/manifest.json`](city/content/manifest.json) |
| 467 room specifications | 457 in v3.1 (77 `published`, 380 `test`) and 10 archived in older grammars | [`docs/memory-room-specs/`](docs/memory-room-specs) |
| 16 districts | Big O City in 3D | [`big-o-city.json`](https://github.com/LinearBits/linear-bits/blob/main/packages/rooms-3d/src/data/big-o-city.json) in `linear-bits` |

The number 380 appears twice by coincidence. The 380 public rooms are the city library, exported from the 381-problem list in `catalog/designed/problems/rooms.json`; the remaining problem has no public painting. The 380 `test` specifications are v3.1 files still waiting for review, and one problem can have several.

## Commands

Commands in `city/` need only this repository. The `make` targets run from the repository root and need `../linear-bits`; see [Verify with the host checkout](docs/ARCHITECTURE.md#gates).

| Command | What it does |
| --- | --- |
| `npm --prefix city run dev` | Serve the public site locally |
| `npm --prefix city test` | Test the export rules, the gallery filter and the manifest refresh |
| `npm --prefix city run build` | Type-check and build the site into `city/dist/` |
| `npm --prefix city run check:content` | Compare every public file with the hash inventory. Needs the Git LFS paintings |
| `make grammar-check` | Check the generated grammar, lint the v3.1 specs, and check the cues, quiz, chapters and book |
| `make specs-check` | Check Learn's room modules against `catalog/designed/problems/rooms.json` |
| `make city-pin-check` | Check the Big O City release that Learn pins |
| `make city-check` | Same as `check:content` |
| `make web-arch` | Check the layer order, isolation and file-size limits in `web/` |
| `make check` | Run the five checks above |
| `make web-test` | Run the UI tests in `web/` through Learn's test setup |

## Repository layout

| Path | Contents |
| --- | --- |
| [`docs/`](docs/README.md) | The grammar, the authoring guide, room specifications, the technical cast and the historical book |
| [`catalog/designed/`](catalog/designed/README.md) | The asset workstation: cast sheets, setting, beacon and prop briefs, the alphabet, and one folder per problem room |
| [`catalog/source-corrections/`](catalog/source-corrections) | Corrected source images for two catalog paintings |
| [`assets/memory-scene-previews/`](assets/memory-scene-previews) | Room paintings under review or selected for Learn (Git LFS) |
| [`city/`](city/README.md) | The public site, its content export and its source paintings, with its own licenses and npm project |
| [`web/`](web/apps/memory-language/README.md) | The Memory Language screens that Learn mounts |
| [`scripts/`](scripts/README.md) | The architecture gate for `web/` and the photo-catalog tools |

## Documentation

| Guide | Read it to |
| --- | --- |
| [Documentation index](docs/README.md) | Find any document in this repository |
| [Architecture](docs/ARCHITECTURE.md) | See which file is the source of truth and what is generated from it |
| [Authoring](docs/AUTHORING.md) | Write, lint and hand over a room specification |
| [Grammar v3.1](docs/memory-room-grammar-v3-human-inference.md) | Look up the causal chain, palace wings, modes and review rules |
| [Grammar v2.19](docs/memory-room-grammar.md) | Look up settings, owners, beacons, rugs and cast |
| [Big O City](city/README.md) | Run, update or embed the public site |
| [Learn screens](web/apps/memory-language/README.md) | Work on the reader, rooms, house, city and palaces |

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Hash mismatch: art/rooms/…` from `check:content`, `make city-check` or `make check` | The paintings are Git LFS pointer files | Run `git lfs pull --include="city/**"` (about 1.2 GB) |
| `Missing artwork for … Run git lfs pull before refreshing.` | `refresh:manifest` met a pointer file | Same as above |
| `needs linear-bits checked out beside linear-memory-language` | `make web-arch` loads the gate from the host repository | Clone `linear-bits` next to this repository |
| `Parse Error: ENOENT` when linting one spec | npm runs the script inside `linear-bits/web`, so a relative path points there | Pass an absolute path, for example with `$PWD` |
| `does not match its pinned release` or `differs from its pinned digests` | The copy of the grammar or manifest in `linear-bits` changed without a re-pin | Commit here, then run `npm --prefix ../linear-bits run big-o-city:import` |
| "3D view unavailable" on the City page | The browser has no WebGL | Turn on hardware acceleration or use another browser. The district text still works |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Contributions need a signed [contributor agreement](CLA.md), and every image or borrowed text needs a source and a license. [AGENTS.md](AGENTS.md) holds the rules for coding agents and the cross-repository steps.

Ask questions in [Discussions](https://github.com/LinearBits/linear-memory-language/discussions), see [SUPPORT.md](SUPPORT.md) before you file an issue, and report vulnerabilities through [SECURITY.md](SECURITY.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licenses

- **Software & UI:** [AGPL-3.0-or-later](LICENSE) with attribution terms in [NOTICE](NOTICE)
- **Grammar, specs, book, prompts:** [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- **Artwork:** [CC BY-NC-ND 4.0](LICENSE-CONTENT.md)
- Commercial licensing & map: [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) · [LICENSE-MAP.md](LICENSE-MAP.md) · [TRADEMARKS.md](TRADEMARKS.md)
