# The Memory Language & Big O City

The source of [city.linearbits.com](https://city.linearbits.com/), the public site for the Memory Language. It explains the grammar, shows every published room, and lets you walk a 3D city where each district stands for an algorithm technique. It is a static React site with no backend or accounts, and it builds from this folder alone.

[Live site](https://city.linearbits.com/) · [Repository overview](../README.md) · [Architecture](../docs/ARCHITECTURE.md#the-city-build-and-pin) · [Third-party notices](https://linearbits.github.io/linear-memory-language/THIRD-PARTY-NOTICES.md) · [3D utilities license](https://linearbits.github.io/linear-memory-language/rooms-3d-LICENSE.txt)

## Pages

| Page | Address | What it shows |
| --- | --- | --- |
| Overview | `/` | How a room encodes a rule, with one worked example |
| Grammar | `?page=grammar` | All 40 grammar sections: 16 from v3.1 and 24 from v2.19, with search |
| Alphabet | `?page=alphabet` | The 36 pegs for `0–9` and `A–Z`, with copyable prompts |
| Cast | `?page=cast` | The 14 recurring characters: four owners, nine free cast and Destiny, who marks a trap |
| Cues | `?page=cues` | 26 inference cues as self-test cards |
| City 3D | `?page=city` | 16 districts you can orbit and open |
| Library | `?view=gallery` | 380 room specifications and 476 master paintings, with search, filters and arrow-key navigation |
| Extend | `?page=extend` | Sketches for other subjects, a room template and the license map |

A link can also open one item: `?problem=<id>` for a room, `?chamber=<id>` for a district and `?page=grammar&section=<id>` for a grammar section.

The template on the Extend page is an illustration. To write a room for this repository, follow the [authoring guide](../docs/AUTHORING.md).

## Run it

You need Node.js 24.19 or newer. From this folder:

```sh
npm ci
npm run dev
```

Open the address Vite prints, normally `http://localhost:5173`. By default, Vite, TypeScript and `check:content` all use the pinned [MIT source package for the 3D districts](https://github.com/LinearBits/linear-memory-language/releases/download/release%2F2026-12-15-oss/linearbits-rooms-3d.tgz) so local builds match CI. Set `LINEARBITS_USE_SIBLING_ROOMS_3D=1` to have Vite and `check:content` read `../linear-bits/packages/rooms-3d/src` instead (`tsc` still checks the pinned package types first via `tsconfig.json`).

The library loads optimized images from `https://linearbits.com/catalog/`, so you do not need Git LFS to run or build the site.

## Scripts

| Command | Result | Needs |
| --- | --- | --- |
| `npm run dev` | Starts the development server | `npm ci` |
| `npm test` | Tests the gallery, the manifest refresh and the export check | Node only |
| `npm run build` | Rewrites the discovery files, checks types and builds `dist/` | `npm ci` |
| `npm run build:seo` | Rewrites `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt` in `public/` | Node only |
| `npm run preview` | Serves the built `dist/` | A build |
| `npm run refresh:manifest` | Updates the public gallery, web copies and hashes. Add `-- --dry-run` to list the count without writing | Git LFS files |
| `npm run check:content` | Checks licenses, rights, links between rooms and pictures, and every file hash | `npm ci` and the Git LFS files |

`npm run check:content -- --release` also checks that the owner approved this exact set of artwork. The `deploy:*` scripts publish the site and need a maintainer's Cloudflare access.

To download the artwork the two manifest commands read:

```sh
git lfs install
git lfs pull --include="city/**"
```

This is about 1.2 GB.

## Settings

All three variables are optional and take effect at build time.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_CATALOG_ORIGIN` | `https://linearbits.com` | Where the library loads optimized images |
| `BIG_O_CITY_PUBLIC_URL` | `https://city.linearbits.com` | The address written to the sitemap and discovery files |
| `LINEAR_APP_ORIGIN` | `https://linearbits.com` | The LinearBits address used in the discovery files |

## Change the content

| To change | Edit | Then run |
| --- | --- | --- |
| A published room | `content/rooms/<id>.json` and `content/rooms/<id>.md` together | `npm run refresh:manifest` and `npm run check:content` |
| The v2.19 grammar | `content/memory-language/grammar.md` and the matching file in `content/memory-language/sections/` | The [grammar update steps](../docs/ARCHITECTURE.md#the-grammar-and-its-copies) |
| The alphabet | `../catalog/designed/memory-alphabet/` | `node scripts/compile-language-data.mjs` |
| The cast or cues | `content/memory-language/characters/` or `content/memory-language/inference-cues/` | `npm run refresh:manifest`, then `node scripts/compile-language-data.mjs` |
| Pages and styles | `src/` | `npm run build` |

`scripts/compile-language-data.mjs` writes `src/data/`. Those files are committed, so commit them with the source you changed. Do not edit `public/content/` or `public/data/` by hand; `refresh:manifest` writes them.

New artwork needs a rights review before it can be published. The [contribution guide](CONTRIBUTING.md) lists the evidence and the approval step.

## Embed the city or reuse its data

**Room data.** Pin a Git commit, read `content/manifest.json`, and join its room IDs to your own catalog. Each picture has an `assetKey`; its optimized copy is at `https://linearbits.com/catalog/<assetKey>`.

**3D view.** Learn shows the city in a frame:

```text
https://city.linearbits.com/?embed=1&palace=big-o-city&chamber=city-kids-pd
```

The framed page accepts `linearbits:city:select-room` and sends `linearbits:city:ready` and `linearbits:city:chamber`. It exchanges messages only with LinearBits Learn, or with `localhost` on ports 5173 and 3000 during development. The rules are in [`src/pages/CityPage.tsx`](src/pages/CityPage.tsx).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Hash mismatch` for many PNG files in `check:content` | The artwork is still Git LFS pointers. Pull it with the command above |
| `Unapproved root entry: ...` | The export check allows only known files in this folder. Put new documents in `../docs/` |
| `Missing license text for ...` during a build | A dependency ships without a license file. Add its text in `scripts/licenses/` and update `scripts/site-notices.mjs` |
| Library pictures do not load | The site cannot reach `VITE_CATALOG_ORIGIN` |
| A grammar edit does not appear | Run `node scripts/compile-language-data.mjs` and reload |

## Licenses

- **Software & UI:** [AGPL-3.0-or-later](LICENSE) with attribution terms in [NOTICE](NOTICE)
- **Grammar, specs & prompts:** [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- **Master artwork:** [CC BY-NC-ND 4.0](LICENSE-CONTENT.md)
- Commercial reuse: [earlier grants](LICENSE-MAP.md) · [commercial licensing](https://github.com/LinearBits/linear-memory-language/blob/main/COMMERCIAL-LICENSE.md)
