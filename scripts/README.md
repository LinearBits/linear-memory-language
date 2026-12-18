# Scripts Index (`linear-memory-language/scripts/`)

| Path | Purpose |
| --- | --- |
| `check-arch.mjs` | Web layer order (`chrome <- reader <- rooms <- house <- similar`, `chrome <- city, palaces`), module isolation, frozen host imports, and file-size ratchet (`make web-arch`) |
| `fileSizeRatchet.mjs` | Shrink-only ceiling table for Memory Language web files (>600 LOC) |
| `hostImportBaseline.json` | Frozen legacy host `@/` import baseline (shrink-only via `--prune-frozen-imports`) |
| `check-memory-language-photo-catalog.py` | Validates photographic room catalog manifests and metadata |
| `import-memory-language-photo-catalog.py` | Imports reviewed photographic assets into the room catalog |
