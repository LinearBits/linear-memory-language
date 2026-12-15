# File-level license map

Big O City follows the [repository license map](../LICENSE-MAP.md). For this folder:

| Files | License |
| --- | --- |
| The `@linearbits/rooms-3d` dependency and its bundled code | MIT, with attribution in the package’s `LICENSE` and the built site’s `rooms-3d-LICENSE.txt` |
| `src/**`, `scripts/**`, `index.html`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `wrangler.toml`, `.gitattributes`, `.gitignore`, `public/_headers`, `public/_redirects` | `AGPL-3.0-or-later`, with the attribution terms in [`../NOTICE`](../NOTICE) |
| `content/**`, `public/data/**`, `public/content/**`, `README.md`, `CONTRIBUTING.md`, `LICENSE-MAP.md`, `LICENSE-CONTENT.md` | `CC-BY-NC-SA-4.0` |
| `art/**`, `public/assets/**`, and every image file | `CC-BY-NC-ND-4.0` |
| `LICENSE` | GNU AGPL 3.0 license text |

Generated copies under `public/` carry the same license as their source. Dependencies keep their own upstream licenses; they are not relicensed here. Runtime optimized images are served from LinearBits' CDN and correspond to the source files recorded in `content/manifest.json`.

Copies of Big O City published before 14 December 2026 were released under `AGPL-3.0-only` and `CC-BY-SA-4.0`; those copies keep those terms.
