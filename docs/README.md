# Documentation Index — `linear-memory-language`

Canonical documentation map for the Memory Language grammar, book, room specifications, Big O City (`city/`), and sibling UI (`web/`).

## Core Guides & Specifications

| Concern | Document |
| --- | --- |
| Repository overview | [README.md](../README.md) |
| Agent & authoring contract | [AGENTS.md](../AGENTS.md) |
| Memory Room Grammar v3.1 (Human Inference) | [memory-room-grammar-v3-human-inference.md](memory-room-grammar-v3-human-inference.md) |
| Memory Room Grammar (base reference) | [memory-room-grammar.md](memory-room-grammar.md) |
| The Memory Language Book | [memory-language-book.md](memory-language-book.md) |
| Technical Cast reference | [TECHNICAL_CAST.md](TECHNICAL_CAST.md) |
| Room specifications catalog | `docs/memory-room-specs/` |
| License mapping | [LICENSE-MAP.md](../LICENSE-MAP.md) |

## Verification Commands

Run `make help` from the repository root for all targets:

- `make check` — grammar checks, room specs checks, Big O City pin & content checks, and web architecture gate
- `make web-arch` — web layer order, module isolation, frozen host imports, and file-size ratchet (`scripts/check-arch.mjs`)
- `make web-test` — run Memory Language UI tests via sibling `linear-bits`

## Visual Assets

- `docs/screenshots/` — Big O City and room library captures
- `docs/showcase/` — repository showcase illustrations
