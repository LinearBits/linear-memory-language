# The Memory Language & Big O City

The flagship public website for **The Memory Language** — an open human language for visual-spatial learning — built in the **Obsidian Museum** aesthetic with self-hosted `Fraunces`, `Inter`, and `JetBrains Mono` typography.

It ships **8 interactive pages**:

- **Overview** (`/`): manifesto, 1:12 miniature diorama hero, interactive 4-step causal inference specimen, four language layers, and subject-agnostic vision.
- **Grammar** (`?page=grammar`): all **40 sections** (`16` v3.1 Human Inference + `24` v2.19 base reference) with lazy-loaded section chunks and searchable sidebar.
- **Alphabet** (`?page=alphabet`): all **36 physical pegs** (`0–9`, `A–Z`) with room addresses, kinetic actions, and copyable prompts.
- **Cast** (`?page=cast`): all **14 recurring characters** grouped into Owners, Trap Devil, and Free Cast, with portraits, prop kits, and verbatim paste blocks.
- **Cues** (`?page=cues`): all **26 causal inference cues** as progressive self-test cards (Observation → Ask → Hint → Rule → Near-miss trap).
- **City 3D** (`?page=city`): **16 interactive 3D districts** of Big O City (Dialect 01) powered by `@linearbits/rooms-3d`, preserving the `?embed=1&palace=big-o-city&chamber=...` Learn iframe protocol.
- **Library** (`?view=gallery`): searchable catalog of **380 illustrated rooms** and **476 approved master paintings** with filter, sort, and keyboard-navigable room inspector.
- **Extend** (`?page=extend`): non-CS domain blueprints (Physics, Medicine, Languages, History), copyable `v3.1` room spec JSON template, settings lexicon, and license map.

[Live site](https://city.linearbits.com/) · [Third-party notices](https://linearbits.github.io/linear-memory-language/THIRD-PARTY-NOTICES.md) · [3D utilities license](https://linearbits.github.io/linear-memory-language/rooms-3d-LICENSE.txt)

## Run locally

Use Node.js `24.19` or newer. The lockfile pins the [MIT source package for the 3D districts](https://github.com/LinearBits/linear-memory-language/releases/download/release%2F2026-12-15-oss/linearbits-rooms-3d.tgz). A sibling `../linear-bits` checkout takes precedence for local development.

```sh
cd linear-memory-language/city
npm ci
npm test
npm run build
npm run dev
```

To recompile the static JSON data bundle in `src/data/` after editing grammar sections, cast sheets, inference cues, or the Memory Alphabet:

```sh
node city/scripts/compile-language-data.mjs
```

`npm run build` refreshes SEO/LLM discovery assets (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`), type-checks, and builds the static bundle into `dist/`.

## Embed & catalog integration

Pin a Git commit, read `content/manifest.json`, and join its room IDs to your own catalog. Optimized images load from `https://linearbits.com/catalog/<assetKey>` (override with `VITE_CATALOG_ORIGIN`).

For a 3D embed, frame `https://city.linearbits.com/?embed=1&palace=big-o-city&chamber=city-kids-pd` from an allowlisted Learn origin. The child accepts `linearbits:city:select-room` messages and sends `linearbits:city:ready` and `linearbits:city:chamber`.

## Licenses

- **Software & UI:** [AGPL-3.0-or-later](LICENSE) with attribution terms in [NOTICE](NOTICE)
- **Grammar, specs & prompts:** [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- **Master artwork:** [CC BY-NC-ND 4.0](LICENSE-CONTENT.md)
- Commercial reuse: [earlier grants](LICENSE-MAP.md) · [commercial licensing](https://github.com/LinearBits/linear-memory-language/blob/main/COMMERCIAL-LICENSE.md)
