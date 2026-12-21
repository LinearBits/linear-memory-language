# Documentation

Every guide and reference for the Memory Language, grouped by what you want to do. Start with the [repository overview](../README.md) if you are new.

## Learn the language

| Document | Use it for |
| --- | --- |
| [Memory Room Grammar v3.1](memory-room-grammar-v3-human-inference.md) | The current authoring rules: causal chain, palace wings, temporal and style modes, review checklist |
| [Memory Room Grammar v2.19](memory-room-grammar.md) | The base vocabulary: settings, owners, beacons, modifiers, rugs, cast and prompt assembly |
| [Field Grammar](memory-room-language.html) | A standalone HTML reference. Open the file in a browser |
| [Technical cast](TECHNICAL_CAST.md) | Guest characters for interview and system-design rooms |
| [Memory Alphabet](../catalog/designed/memory-alphabet/README.md) | The 36 pegs for digits and letters |
| [The Memory Language book](memory-language-book.md) | A historical field guide, kept as published. The grammars above replace its rules |

When two documents disagree, section 0 of the v3.1 grammar sets the order of precedence.

## Write and review rooms

| Document | Use it for |
| --- | --- |
| [Authoring a room specification](AUTHORING.md) | Writing, linting, illustrating and handing over a v3.1 room |
| [Room specifications](memory-room-specs) | 467 finished and candidate rooms to read or copy |
| [Graph workshop family](graph-workshop-family-v3-2026-11-10.md) | A record of eight related graph rooms and their traces |
| [Asset workstation](../catalog/designed/README.md) | Settings, beacons, props, cast sheets and the catalog problem rooms |
| [Asset library](../catalog/designed/assets/README.md) | Every setting, beacon and prop, with its brief |

## Work on the code

| Document | Use it for |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Sources of truth, generators, the city release pin, web layers and gates |
| [Big O City](../city/README.md) | Running, updating, checking and embedding the public site |
| [Learn screens](../web/apps/memory-language/README.md) | The reader, rooms, house, similar, city and palaces folders |
| [Repository scripts](../scripts/README.md) | The architecture gate and the photo-catalog tools |

## Project

| Document | Use it for |
| --- | --- |
| [Contributing](../CONTRIBUTING.md) and [city contributions](../city/CONTRIBUTING.md) | Proposing a change |
| [Agent instructions](../AGENTS.md) | Rules for coding agents and cross-repository changes |
| [License map](../LICENSE-MAP.md) | Which license covers which files |
| [Support](../SUPPORT.md) and [Security](../SECURITY.md) | Getting help and reporting a vulnerability |

## Supporting files

| Path | Contents |
| --- | --- |
| `memory-language-rule-summaries.json`, `memory-language-book-examples.json` | Inputs to the book generator in `linear-bits` |
| `memory-language-book-image-prompts.json` | The prompts behind the book's illustrations |
| `showcase/` | Images used by the repository README |
| `screenshots/` | Reference captures of the public site |

Run `make help` in the repository root to list the checks. [Gates](ARCHITECTURE.md#gates) explains what each one needs.
