<img align="right" src=".github/icon.svg" width="84" height="84" alt="An arched doorway opening onto a floating staircase">

# The Memory Language

[Discussions](https://github.com/LinearBits/linear-memory-language-oss/discussions) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

[**Explore Big O City**](https://linearbits.github.io/linear-memory-language-oss/) · [Mobile screenshot](docs/screenshots/big-o-city-mobile.png) · [Room library](docs/screenshots/room-library.png) · [Source release and 3D utilities](https://github.com/LinearBits/linear-memory-language-oss/releases/tag/release/2026-12-15-oss)

[![Big O City and the open room library](docs/screenshots/big-o-city.png)](https://linearbits.github.io/linear-memory-language-oss/)

**A visual language for remembering algorithms.** Each coding problem becomes a room: a small, physical scene in which one impossible event shows the decision the code has to make. You read the scene, name what you see, and rebuild the algorithm from it.

> A key cabinet. A magnifying glass. Tags marked 2 and 7 knot together and tap the lens; the other tags stay below.
>
> That is Two Sum: look up the complement before you store the value.

The Memory Language started inside LinearBits Learn. This repository gives it a home of its own: the grammar, the book that teaches it, every room written in it, the workstation that turns those rooms into art, and Big O City, the explorable city where the rooms live.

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

Use Node.js 24.19 or newer and npm. You can build the public city and room library in a clean directory using the optimized images in the repository. The lockfile downloads the [3D utilities](https://github.com/LinearBits/linear-memory-language-oss/releases/tag/release/2026-12-15-oss).

```sh
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/LinearBits/linear-memory-language-oss.git
cd linear-memory-language-oss
npm --prefix city ci
npm --prefix city test
npm --prefix city run build
npm --prefix city run dev
```

For artwork inventory and export checks, see the [city guide](city/README.md).

## Learn integration for maintainers

The reader, room pages and review interface live in `web/`. Maintainers with access to the private Learn host can place this repository next to `linear-bits-oss` or set `MEMORY_LANGUAGE_DIR` to this checkout. Learn's generators read the teaching sources and write their outputs to the host repository.

After installing the host dependencies, run `make web-test` and `make check` here to verify the Learn integration, room specifications and Big O City pin.

## Licenses

The software uses [AGPL-3.0-or-later](LICENSE) with the attribution terms in [NOTICE](NOTICE). You can run it commercially under those terms. The grammar, book, room specs, prompts and other written material use CC BY-NC-SA 4.0. Artwork uses CC BY-NC-ND 4.0. Commercial reuse of material covered only by these [content licenses](LICENSE-CONTENT.md) requires separate permission. See [commercial licensing](COMMERCIAL-LICENSE.md), the [license map](LICENSE-MAP.md) and [Big O City’s earlier releases](city/LICENSE-MAP.md).

The [trademark policy](TRADEMARKS.md) covers names and logos. See [Contributing](CONTRIBUTING.md) and the [Contributor Assignment Agreement](CLA.md) for incoming work.
