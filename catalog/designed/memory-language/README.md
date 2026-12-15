# The Memory Language — v2.19

The canonical source is `web/content/big-o-city-release/grammar.md`. This directory is its generated asset-workstation mirror; amend the canonical file, then run `npm --prefix web run build-memory-language-inference-assets` from the linear-pad checkout with `MEMORY_ROOM_WORKSTATION` set to this `Designed-Asset` directory.

- [Full grammar](memory-room-grammar.md) — the exact canonical document.
- [Machine grammar](grammar.json) and [showcase](showcase.json) — parsed forms used by asset tools.
- [Character references](characters/README.md) — the canonical cast and supplied artwork.
- [Inference cues](inference-cues/README.md) — isolated complete rule bundles and their source artwork.

## Grammar sections

- [00-intro](sections/00-intro.md)
- [01-1-prime-rules](sections/01-1-prime-rules.md)
- [02-2-the-room-sentence](sections/02-2-the-room-sentence.md)
- [03-3-owners-beacons-the-free-cast](sections/03-3-owners-beacons-the-free-cast.md)
- [04-3a-the-gear-law](sections/04-3a-the-gear-law.md)
- [05-3b-the-light-law](sections/05-3b-the-light-law.md)
- [06-4-choosing-the-anchor](sections/06-4-choosing-the-anchor.md)
- [07-5-settings-lexicon](sections/07-5-settings-lexicon.md)
- [08-5a-mandated-analogies](sections/08-5a-mandated-analogies.md)
- [09-5b-the-house-the-route](sections/09-5b-the-house-the-route.md)
- [10-6-data-staging](sections/10-6-data-staging.md)
- [11-7-difficulty-tint](sections/11-7-difficulty-tint.md)
- [12-7a-complexity](sections/12-7a-complexity.md)
- [13-8-the-oddity](sections/13-8-the-oddity.md)
- [14-8a-the-emotional-score](sections/14-8a-the-emotional-score.md)
- [15-8b-the-trap-door](sections/15-8b-the-trap-door.md)
- [16-9-composition-readability](sections/16-9-composition-readability.md)
- [17-10-the-encoder](sections/17-10-the-encoder.md)
- [18-11-worked-examples](sections/18-11-worked-examples.md)
- [19-12-prompt-assembly](sections/19-12-prompt-assembly.md)
- [20-13-qa-checklist](sections/20-13-qa-checklist.md)
- [21-14-roster-notes-open-slots-owner-decisions](sections/21-14-roster-notes-open-slots-owner-decisions.md)
- [22-15-the-retrieval-loop](sections/22-15-the-retrieval-loop.md)
- [23-log-amendment-log](sections/23-log-amendment-log.md)

The export preserves existing section filenames and never deletes artwork. Run `npm --prefix web run check-memory-language-inference-assets` with the same workstation setting to verify the mirror, all inference bundles, and their source PNGs.
