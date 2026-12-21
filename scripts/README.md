# Repository scripts

These scripts check `web/` and maintain the photo catalog. The generators that read this repository's sources live in `linear-bits`; [Architecture](../docs/ARCHITECTURE.md#generators) lists them. The city has its own scripts in [`city/scripts/`](../city/README.md#scripts).

| Path | Purpose |
| --- | --- |
| `check-arch.mjs` | The architecture gate for `web/`: layer order (`chrome <- reader <- rooms <- house <- similar`, `chrome <- city, palaces`), module isolation, circular imports, host imports and file size. Run it with `make web-arch` |
| `fileSizeRatchet.mjs` | The 600-line limit, and the list of larger files that may only shrink |
| `hostImportBaseline.json` | The frozen list of older `@/` imports from Learn |
| `check-memory-language-photo-catalog.py` | Compares [`photo-catalog.json`](../catalog/designed/assets/photo-catalog.json) with the maintainers' review copy and checks its counts |
| `import-memory-language-photo-catalog.py` | Rebuilds the photo catalog from a maintainer's picture audit (`--audit-root <directory>`) |

`check-arch.mjs` loads its rules from `packages/arch-tools` in a `linear-bits` checkout beside this repository. No install is needed.

- **`module-isolation` or `layer` violation:** move the shared code to a lower layer, or pass it in as a prop. The allowed imports are in `LAYER_ALLOW` in the script.
- **`frozen-import` violation:** import the host through `@/lib`, `@/platform`, `@/design` or `@/shell`. Do not add to the baseline.
- **File over 600 lines:** split it. Do not raise a number in the list.
- **You removed an old host import:** run `node scripts/check-arch.mjs --prune-frozen-imports` and commit the smaller baseline.

The two Python scripts work on review files that are not in this repository, so they do not run from a public clone.
