# Documentation Index — `linear-memory-language`

Canonical map for **The Memory Language** specification, field guide, room catalog, flagship public site (`city/`), and sibling Learn UI (`web/`).

## Core Specification & Guides

| Concern | Document |
| --- | --- |
| Repository overview & showcase | [README.md](../README.md) |
| Agent & authoring contract | [AGENTS.md](../AGENTS.md) |
| Memory Room Grammar v3.1 (Human Inference) | [memory-room-grammar-v3-human-inference.md](memory-room-grammar-v3-human-inference.md) |
| Memory Room Grammar v2.19 (base vocabulary) | [memory-room-grammar.md](memory-room-grammar.md) |
| Field Grammar reference (standalone HTML) | [memory-room-language.html](memory-room-language.html) |
| The Memory Language Book (*historical artifact*) | [memory-language-book.md](memory-language-book.md) |
| Technical Cast reference | [TECHNICAL_CAST.md](TECHNICAL_CAST.md) |
| Classic Memory Alphabet (36 pegs) | [`catalog/designed/memory-alphabet/`](../catalog/designed/memory-alphabet/README.md) |
| Room specifications catalog | [`docs/memory-room-specs/`](memory-room-specs) |
| Big O City & 8-page public site | [`city/README.md`](../city/README.md) |
| License mapping | [LICENSE-MAP.md](../LICENSE-MAP.md) |

## Verification Commands

Run `make help` from the repository root:

- `make check` — grammar checks, room specs checks, Big O City pin & content checks, and web architecture gate
- `make web-arch` — web layer order, module isolation, frozen host imports, and file-size ratchet (`scripts/check-arch.mjs`)
- `make web-test` — run Memory Language UI tests via sibling `linear-bits`
- `npm --prefix city test` — Big O City export integrity, gallery filter, and manifest tests

## Visual Assets

- `docs/showcase/` — Obsidian Museum diorama showcase plates (`hero-diorama.png`, `paradox-diorama.png`, `alphabet-diorama.png`), editorial SVG banner & workflow diagram, and live screenshots
- `docs/screenshots/` — mobile & gallery reference captures
