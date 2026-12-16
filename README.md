# ![The Memory Language](docs/showcase/cover.svg)

**What can two detectives teach you about two pointers?** Enter the first district of Big O City, inspect the object in the room and explain which pointer should move next.

[**Walk through Big O City**](https://city.linearbits.com/) · [Features](#features) · [First contribution](#first-contribution) · [Build the city](#build-big-o-city)

<a href="https://city.linearbits.com/">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/showcase/narrow.png">
    <img src="docs/showcase/city.png" alt="A cutaway of the Two Pointers district in Big O City beside the recall question and complexity notes" width="100%">
  </picture>
</a>

## Features

- <img src="docs/showcase/map.svg" width="22" height="22" alt=""> **Walk the city.** Follow a route through 16 districts, from Two Pointers to the Big-O Clock Tower and the Core.
- <img src="docs/showcase/book.svg" width="22" height="22" alt=""> **Read the scenes.** Work through the [field guide](docs/memory-language-book.md) and try the picture quizzes in [Learn](https://linearbits.com/learn/memory-language).
- <img src="docs/showcase/box.svg" width="22" height="22" alt=""> **Explore the library.** Browse [room art](https://city.linearbits.com/?view=gallery) and match the visual clue to the algorithm.
- <img src="docs/showcase/pen.svg" width="22" height="22" alt=""> **Design a room.** Use the [authoring grammar](docs/memory-room-grammar-v3-human-inference.md) to connect a physical event to a rule in code.

<a href="docs/showcase/workflow.svg">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/showcase/steps.svg">
    <img src="docs/showcase/workflow.svg" alt="See the scene → Name the rule → Recover the code" width="100%">
  </picture>
</a>

<details>
<summary><strong>Recall, examples and teaching materials</strong></summary>

- Inspect a district’s memory object. Read the recall question, check when to use the pattern and compare time and space costs.
- Use the [technical cast](docs/TECHNICAL_CAST.md) and familiar settings to recognize a pattern across problems.
- For Two Sum, imagine tags marked 2 and 7 meeting under the magnifying glass. The programming decision is to look for the complement before storing the current value.

</details>

<details>
<summary><strong>Room authoring and publication</strong></summary>

- Describe the visual paradox, constraint question, invariant and code mapping. Pick a palace wing, time sequence and visual style.
- Keep [room specifications](docs/memory-room-specs), prompts and [designed assets](catalog/designed/README.md) aligned. The workstation organizes the cast, props and source corrections.
- Separate test scenes from published rooms. The [city contribution guide](city/CONTRIBUTING.md) covers inventory checks, attribution and artwork review.
- The reader, Memory House, room pages and review tools live in [web](web). Learn imports the teaching sources and generates its own integration files.

</details>

<details>
<summary><strong>See a picture quiz chapter</strong></summary>

In [Tell the searches apart](https://linearbits.com/learn/memory-language/search-and-order), read the pictures before naming the algorithm.

![In Tell the searches apart, read the pictures before naming the algorithm.](docs/showcase/book.png)

</details>

## First contribution

Choose one district and explain the recall question in your own words. If the clue suggests the wrong pointer or data structure, [report it](https://github.com/LinearBits/linear-memory-language/issues/new?template=documentation.yml) with the district name and your interpretation. For a local change, follow [Build Big O City](#build-big-o-city) and check the public content.

```sh
npm --prefix city run check:content
```

[Contributing](CONTRIBUTING.md) · [Open an issue](https://github.com/LinearBits/linear-memory-language/issues/new/choose) · [Discussions](https://github.com/LinearBits/linear-memory-language/discussions) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [License map](LICENSE-MAP.md)

<details>
<summary><strong>Setup help</strong></summary>

If the city works but the full artwork is missing, check Git LFS and the source release exclusions below. The optimized public build can run independently of Learn.

</details>

[City on a phone](docs/screenshots/big-o-city-mobile.png) · [Room library preview](docs/screenshots/room-library.png) · [Source release and 3D utilities](https://github.com/LinearBits/linear-memory-language/releases/tag/release/2026-12-15-oss)

## What is here

| Path | What it holds |
| --- | --- |
| [`docs/memory-room-grammar.md`](docs/memory-room-grammar.md) | The Memory Room Grammar v2.19: room addresses, owners, beacons, modifiers, settings, cast, trap doors, element budgets, and the retrieval loop |
| [`docs/memory-room-grammar-v3-human-inference.md`](docs/memory-room-grammar-v3-human-inference.md) | Grammar v3.1, the current authoring contract: palace wings, the causal inference block (Visual Paradox → Constraint Question → Invariant Rule → Code Mapping), temporal and style modes |
| [`docs/memory-language-book.md`](docs/memory-language-book.md) | *Read the Scene, Recover the Code*, the illustrated field guide, with its examples, rule summaries, and image prompts |
| [`docs/memory-room-specs/`](docs/memory-room-specs) | 467 room specs: 457 current Grammar v3.1 specs (77 `published`, 380 `test`) for 390 problems, 39 of them with a published spec, plus 10 older specs marked `publication_state: archived`. A problem can have more than one room. Only a `published` spec may be served as a verified room |
| [`docs/TECHNICAL_CAST.md`](docs/TECHNICAL_CAST.md) | The recurring cast and the guest sheets |
| [`catalog/designed/`](catalog/designed/README.md) | The Designed-Asset workstation: grammar sections, cast, shared assets, and one folder per problem with its room spec and render prompt |
| `catalog/room-backplates/`, `catalog/source-corrections/` | Room backplates and reviewed corrections to source paintings |
| `assets/memory-scene-previews/` | Authoring previews of the rooms (Git LFS) |
| [`city/`](city/README.md) | Big O City: the 3D city of algorithm districts and the public room library, with its own licenses |

Artwork is stored with Git LFS. Run `git lfs install` before cloning, or `git lfs pull` after.

The source release omits unselected room candidates and the original book illustrations. The host can check the public examples and metadata without these files. Rendering the illustrated PDF requires the original images and their `sources.json` manifest.

## Build Big O City

Use Node.js 24.19 or newer and npm. You can build the public city and room library in a clean directory using the optimized images in the repository. The lockfile downloads the [3D utilities](https://github.com/LinearBits/linear-memory-language/releases/tag/release/2026-12-15-oss).

```sh
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/LinearBits/linear-memory-language.git
cd linear-memory-language
npm --prefix city ci
npm --prefix city test
npm --prefix city run build
npm --prefix city run dev
```

For artwork inventory and export checks, see the [city guide](city/README.md).

## Learn integration for maintainers

The reader, room pages and review interface live in `web/`. To work with the Learn host, place this repository next to `linear-bits` or set `MEMORY_LANGUAGE_DIR` to this checkout. Learn's generators read the teaching sources and write their outputs to the host repository.

After installing the host dependencies, run `make web-test` and `make check` here to verify the Learn integration, room specifications and Big O City pin.

## Licenses

The software uses [AGPL-3.0-or-later](LICENSE) with the attribution terms in [NOTICE](NOTICE). You can run it commercially under those terms. The grammar, book, room specs, prompts and other written material use CC BY-NC-SA 4.0. Artwork uses CC BY-NC-ND 4.0. Commercial reuse of material covered only by these [content licenses](LICENSE-CONTENT.md) requires separate permission. See [commercial licensing](COMMERCIAL-LICENSE.md), the [license map](LICENSE-MAP.md) and [Big O City’s earlier releases](city/LICENSE-MAP.md).

The [trademark policy](TRADEMARKS.md) covers names and logos. See [Contributing](CONTRIBUTING.md) and the [Contributor Assignment Agreement](CLA.md) for incoming work.
