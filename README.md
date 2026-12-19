# ![The Memory Language](docs/showcase/cover.svg)

**A human language for turning abstract ideas into unforgettable rooms.** Put any concept inside a handcrafted physical scene, bind its rule to a visible consequence, and recall it by walking back through the door.

[**Explore the site**](https://city.linearbits.com/) · [The Grammar](https://city.linearbits.com/?page=grammar) · [Alphabet](https://city.linearbits.com/?page=alphabet) · [Cast](https://city.linearbits.com/?page=cast) · [Cues](https://city.linearbits.com/?page=cues) · [Big O City 3D](https://city.linearbits.com/?page=city) · [Extend](https://city.linearbits.com/?page=extend)

<a href="https://city.linearbits.com/">
  <img src="docs/showcase/hero-diorama.png" alt="Three connected 1:12 handcrafted miniature walnut-and-brass Memory Palace rooms illuminated warmly against an obsidian-forest backdrop" width="100%">
</a>

## Why a new human language for learning?

Rote flashcards fade because they give memory no place, weight, or consequence. The Memory Language replaces abstract symbols with a shared visual grammar built in the **Handcrafted 1:12 Miniature Diorama** aesthetic:

1. **Architecture & Settings (`19` reusable rooms)** — pantry walls, key cabinets, tiled floors, spiral towers, and workshops make structure legible before you read a word.
2. **Cast & Owners (`14` recurring characters)** — `4` technique-bound owners appear whenever their paradigm fires; `9` human performers carry emotion, effort, and facial reactions; Destiny stages the optional wrong turn.
3. **Memory Alphabet & Props (`36` pegs, `32` beacons, `43` props)** — digits `0–9` and letters `A–Z` map to tactile physical objects paired with kinetic character actions.
4. **Causal Inference (`26` multi-hop cues)** — every scene connects observation to rule in 1–2 mental steps, complete with explicit near-miss traps.

<picture>
  <source media="(max-width: 640px)" srcset="docs/showcase/steps.svg">
  <img src="docs/showcase/workflow.svg" alt="Step 01 Visual paradox → Step 02 Constraint question → Step 03 Invariant rule → Step 04 Concept or code" width="100%">
</picture>

## Built to extend beyond algorithms

Algorithms and **Big O City** are simply **Dialect 01**—a full proof at scale across `16` interactive 3D districts, `380` published room specs, and `476` approved master paintings. The exact same `v3.1` contract adapts directly to any field where rules and structure matter:

| Domain | Example Palace Wing | Physical Staging |
| --- | --- | --- |
| **Algorithms & Systems** | Big O City (Dialect 01) | Two detectives closing in from opposite walls, hot-to-cold binary-search jars, Badger tunneling DFS trenches |
| **Physics & Engineering** | Mechanics Foundry & Pressure Hall | Conservation laws, fields, and thermodynamics staged as brass carts, tensioned springs, and pressure valves |
| **Medicine & Biology** | Apothecary Vault & Conservatory | Pathways, feedback loops, and anatomy built as lock-and-key glass vessels and connected chambers |
| **Languages & History** | Typesetter Hall & Archive Wing | Roots, conjugations, treaties, and timelines anchored to the 36-peg cabinet and two-moment photographs |

<img src="docs/showcase/paradox-diorama.png" alt="Handcrafted miniature workshop where three clear glass cubes of still blue and emerald water hover calmly above dry felt pads beside a cast-iron rainwater trough" width="100%">

## Explore every wing page by page

| Page | What you can explore |
| --- | --- |
| [**Overview**](https://city.linearbits.com/) | Manifesto, interactive 4-step causal inference specimen, and the four grammar layers |
| [**The Grammar**](https://city.linearbits.com/?page=grammar) | All **40 sections** (`16` v3.1 Human Inference + `24` v2.19 base reference) with searchable navigation |
| [**Memory Alphabet**](https://city.linearbits.com/?page=alphabet) | All **36 physical pegs** (`0–9`, `A–Z`) with room addresses, kinetic actions, and canonical prompts |
| [**The Cast**](https://city.linearbits.com/?page=cast) | All **14 characters** with portraits, prop kits, facial recipes, and verbatim paste blocks |
| [**Inference Cues**](https://city.linearbits.com/?page=cues) | All **26 causal cues** as interactive self-test cards (Observation → Ask → Hint → Rule → Near-miss) |
| [**Big O City 3D**](https://city.linearbits.com/?page=city) | **16 interactive 3D districts** built with `@linearbits/rooms-3d` |
| [**Room Library**](https://city.linearbits.com/?view=gallery) | **380 searchable rooms** and **476 paintings** filtered by topic, pattern, setting, or complexity |
| [**Extend**](https://city.linearbits.com/?page=extend) | Non-CS domain blueprints, minimal `v3.1` room spec JSON template, settings lexicon, and license map |

<img src="docs/showcase/alphabet-diorama.png" alt="Dark walnut specimen cabinet holding eight handcrafted miniature objects in forest-green velvet cubbies: anchor, bell, drum, skeleton key, hourglass, guitar, quill in inkwell, and trophy cup" width="100%">

## What lives in this repository

| Path | Contents |
| --- | --- |
| [`docs/memory-room-grammar-v3-human-inference.md`](docs/memory-room-grammar-v3-human-inference.md) | **Grammar v3.1** — canonical Human Inference contract, palace wings, temporal & style modes |
| [`docs/memory-room-grammar.md`](docs/memory-room-grammar.md) | **Grammar v2.19** — base vocabulary for addresses, owners, beacons, modifiers, settings, rugs, cast, and QA |
| [`docs/memory-language-book.md`](docs/memory-language-book.md) | *Read the Scene, Recover the Code* — historical field guide and examples |
| [`docs/memory-room-specs/`](docs/memory-room-specs) | `467` room specifications (`457` current v3.1: `77` published, `380` test; `10` archived) |
| [`docs/TECHNICAL_CAST.md`](docs/TECHNICAL_CAST.md) | Recurring cast and guest reference sheets |
| [`catalog/designed/memory-alphabet/`](catalog/designed/memory-alphabet/README.md) | The 36-peg Classic Memory Alphabet (`n0`–`n9`, `a`–`z`) |
| [`catalog/designed/`](catalog/designed/README.md) | Designed-Asset workstation: grammar sections, cast, props, and problem rooms |
| [`city/`](city/README.md) | Flagship public website: all 8 Obsidian Museum pages + Big O City 3D + 380-room gallery |
| [`web/`](web/apps/memory-language/README.md) | Learn-mounted React suite (`@memory/*`, `@memory-platform/*`) |
| [`assets/memory-scene-previews/`](assets/memory-scene-previews) | Authoring room previews (Git LFS) |

<details>
<summary><strong>Preview the Learn picture-quiz reader</strong></summary>

In [Tell the searches apart](https://linearbits.com/learn/memory-language/search-and-order), learners read the miniature scenes before naming the algorithm.

![Tell the searches apart in the LinearBits Learn reader](docs/showcase/book.png)

</details>

## Run locally

Use Node.js `24.19` or newer. The public site builds standalone without downloading Git LFS artwork:

```sh
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/LinearBits/linear-memory-language.git
cd linear-memory-language
npm --prefix city ci
npm --prefix city test
npm --prefix city run build
npm --prefix city run dev
```

For full verification with the sibling `linear-bits` host checkout, run `make check` and `make web-test` from the repo root.

## Licenses

- **Software & UI:** [AGPL-3.0-or-later](LICENSE) with attribution terms in [NOTICE](NOTICE)
- **Grammar, specs, book, prompts:** [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- **Artwork:** [CC BY-NC-ND 4.0](LICENSE-CONTENT.md)
- Commercial licensing & map: [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) · [LICENSE-MAP.md](LICENSE-MAP.md) · [TRADEMARKS.md](TRADEMARKS.md)

[Contributing](CONTRIBUTING.md) · [CLA](CLA.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Discussions](https://github.com/LinearBits/linear-memory-language/discussions)
