# Big O City and Memory Language

An open, explorable 3D city with 16 algorithm districts, a searchable library of 380 Memory Language rooms, and the complete Memory Language grammar. The room library includes 476 reviewed master paintings. The gallery loads optimized copies from LinearBits. The [source repository](https://github.com/LinearBits/linear-memory-language-oss/tree/main/city) stores original PNGs with Git LFS.

[Live city](https://linearbits.github.io/linear-memory-language-oss/) · [Third-party notices](https://linearbits.github.io/linear-memory-language-oss/THIRD-PARTY-NOTICES.md) · [3D utilities license](https://linearbits.github.io/linear-memory-language-oss/rooms-3d-LICENSE.txt)

## Run locally

Use Node.js 24.19 or newer. The lockfile pins the [MIT source package for the 3D districts](https://github.com/LinearBits/linear-memory-language-oss/releases/download/release%2F2026-12-15-oss/linearbits-rooms-3d.tgz). A sibling `../linear-bits-oss` checkout takes precedence for local development. Start in the parent directory of this repository.

```sh
cd linear-memory-language-oss/city
npm ci
npm run dev
```

`npm run build` checks the TypeScript app and creates a static Cloudflare Pages upload in `dist/`. Open `?view=gallery` to filter rooms by course and keyword. The room links preserve both filters. Use the arrows in a room to move through the filtered list, and Escape to return to its card. The gallery reads `public/data/rooms.json`; each room spec lives at `content/rooms/<id>.json`, with an authored render prompt alongside it. `content/manifest.json` records hashes and CDN keys.

The app can build without downloading the master paintings. To check or refresh the inventory, install Git LFS and run `git lfs pull --include="city/**"` from the Memory Language repository root. Return to `city/` before running the npm commands. LinearBits Learn imports the grammar and manifest and joins room IDs to its learner catalog. After editing public content, run `npm run refresh:manifest`, `npm run check:content`, and `npm run build`. Add any new or changed artwork to the rights ledger before release.

Run `npm run refresh:manifest -- --dry-run` to validate the inputs and count pending changes
without writing files. A refresh checks all room and artwork references before the first write.
It leaves artwork approvals unchanged. Run `npm run check:content -- --release` after a refresh.

## Use the library in another app

Pin a Git commit, read `content/manifest.json`, and join its room IDs to your own catalog. Treat IDs as stable. Load optimized images from the manifest’s `assetKey` at `https://linearbits.com/catalog/<assetKey>` or mirror them with attribution and the content license. For a mirror, set `VITE_CATALOG_ORIGIN` before building and allow that origin in the `img-src` directive of [the Pages headers](public/_headers). The public catalog contains no learner accounts, progress, or private reference solutions.

For a 3D embed, frame `https://city.linearbits.com/?embed=1&palace=big-o-city&chamber=city-kids-pd` from an allowed Learn origin. The child accepts `linearbits:city:select-room` messages only from the allowlisted parent origin and sends `linearbits:city:ready` and `linearbits:city:chamber` events back to it.

## Licenses

The app and tooling use [AGPL-3.0-or-later](LICENSE) with the attribution terms in [NOTICE](NOTICE). Commercial hosting is allowed under those terms. A modified version that supports remote interaction must prominently offer its corresponding source to those users at no charge.

Original grammar and prompts use [CC BY-NC-SA 4.0](LICENSE-CONTENT.md) and artwork uses [CC BY-NC-ND 4.0](LICENSE-CONTENT.md). For commercial reuse, check [earlier grants](LICENSE-MAP.md) or request [separate permission](https://github.com/LinearBits/linear-memory-language-oss/blob/main/COMMERCIAL-LICENSE.md). See the [contributor requirements](CONTRIBUTING.md).

Two indexed beacons, `shorter-arrival` and `prefix-suffix-pass`, have canonical text but no approved master sheet in the source catalog yet. Their candidate variants are excluded.
