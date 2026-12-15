# Prefix vessel row — `prefix-vessel-row`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A shelf above the row of bins holding one clear jar over each bin, the jars filling higher and higher along the row like a staircase — each jar holds everything added up so far, and two jars held side by side show the difference between them.

## What it means in a room
- **Stable meaning:** "A shelf above the bin run carrying one transparent jar per bin, fills climbing door → light like a staircase (no steam, no frost — those are `too-hot-too-cold`'s; no hand pouring); a range query = two jars lifted side by side, their level difference the answer; no DP-direction performer in frame (a solved grid within that performer's reach is the DP table); never a basket; the third staging of the vessel family (running total)."
- **What the student infers:** "`pre[i] = pre[i-1] + a[i]`; `sum(l..r) = pre[r] - pre[l-1]`."
- **Reads at thumbnail by:** a straight shelf line above the bin row with a rank of identical jars whose dark fill levels step up monotonically from the near end to the far end — a staircase of liquid inside equal jars; with a query, two jars lifted off the shelf and held level side by side.

## Canonical look — the spec every render must match
- **The jars (the vessel family's shelf form):** plain clear glass cylinder jars, 16 cm tall × 9 cm wide, open-topped, no lids (jar lids carry no meaning), four faint moulded rings at equal spacing; Clear Glass **#DDE7EA**; the fill is translucent Honey Amber **#D9A441** — the same liquid as the running-total jug (`two-end-vessels`).
- **One jar per bin:** exactly as many jars as bins in frame, each jar centred above its bin; 8 jars on the reference sheet (canon choice).
- **The staircase of fills:** levels climb monotonically from the door end toward the light — jar 1 at a quarter ring, each next jar higher by one item's worth, the last near the brim; two neighbouring jars may share a level only when the bin between them holds nothing (a zero item); levels never fall.
- **The shelf:** one plain honey pine board **#C9A66B**, 12 cm deep × 4 cm thick, mounted on two plain pine brackets on the wall above the run, its underside 150 cm above the floor (30 cm clear above the bin tops at 120 cm); it exists only when this prop fires — the pantry has no shelf otherwise.
- **The run beneath:** the `pantry-run` — identical honey pine bins, 30 cm cubes, floors at 90 cm; the bins hold the data items (pale-maple blocks **#E3CFA6** or numeral tiles); the jars above are the second DATA group (the stored prefixes).
- **Range query state:** two jars lifted off the shelf and held level side by side at chest height in one person's two hands, two bare gaps on the shelf where they stood; the difference between their two levels is the answer — no pouring, no third jar, no vessel in a hand otherwise.
- **Scale:** jars one-hand; the shelf within an adult-frame chibi's reach at a stretch; the fill levels readable from the doorway.
- **Deliberately absent:** no lids, no steam, no frost, no numerals on the glass, no basket, no jug in hand at the run, no big head anywhere in frame, no grid of jars (one row only), no second shelf.

## States & variants
- `row` (default) — all jars on the shelf, fills climbing.
- `query` — two jars lifted side by side, two gaps on the shelf, levels compared.
- `with-zero` — two neighbouring jars at the same level over an empty bin.
- Jar count: 8 (default) / as many bins as the room shows (≥5).

## Never
- Never a `big-head` state in frame — jars within a DP-direction performer's reach are a memo or tabulation table (`memo-jars-on-the-works`); this row is a stored prefix array.
- Never steam or frost on any jar (`too-hot-too-cold`); never lids with meaning.
- Never a basket (`minion-basket`); never a jug in the performer's hand at the same time (`two-end-vessels` / the plain running total) — three stagings, one per room.
- Never a grid of jars (two rows) — one shelf, one row; never jars inside the bins (the bins hold the data).
- Never fills that go down along the run; never a sliding peg beside it (`high-water-peg`).
- Never a shelf of graded trophies (`trophy-shelf`) — jars are identical; only the liquid climbs.

## Where it lives
Setting `pantry-run` only, as a shelf above the run. Rides under the room's anchor — a free-repertory human lifting two jars for a query, or `magnifying-glass` in a structure-star room; a second DATA group (free under the values-are-the-insight clause). Attached props: `cross-empty-slot` (an empty bin under a level that does not climb), `output-bench` when answers are collected.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a shelf of prefix jars on a plain neutral studio ground with a plain backing wall: (1) three-quarter hero — a straight honey-pine shelf on two brackets carrying eight identical clear glass cylinder jars, open-topped, each filled with translucent honey-amber liquid, the levels climbing steadily from a quarter-full at one end to nearly full at the other like a staircase; beneath the shelf a row of eight identical pine bins, one under each jar, each holding a pale-maple block; (2) straight-on front view; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — the full row, two jars lifted side by side with two gaps on the shelf, and two neighbouring jars sharing a level over an empty bin.
[DETAIL] Jars 16 cm × 9 cm glass #DDE7EA, four faint rings, no lids; fill #D9A441; shelf pine #C9A66B 12 × 4 cm, underside 30 cm above the bin tops; bins #C9A66B 30 cm cubes; blocks #E3CFA6.
[NEGATIVE] No words, no characters, no room, no steam or frost, no lids, no basket, no jug in hand, no second row of jars, no numerals on glass, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry room, no characters, key light raking from beside and above the doorway. One long row of identical honey-pine bins built into the left wall recedes toward the light, each holding one pale-maple block; above the run a single pine shelf on brackets carries one clear glass jar over every bin, the honey-amber fills climbing step by step from the near end to the far end. Cream plaster walls, warm-oak floorboards, a plain rug under the run's near end; nothing else salient.
[DETAIL] Bins #C9A66B 30 cm, floors at 90 cm; shelf #C9A66B, underside at 150 cm; jars 16 × 9 cm #DDE7EA, fill #D9A441 climbing monotonically; walls #EDE3D1, floor #B07F4A.
[NEGATIVE] No characters, no words, no steam or frost, no lids, no basket, no jug in hand, no second shelf, no second light source.
```

## For the room author
- Spec: `setting: pantry-run`, `props: [prefix-vessel-row: one jar per bin on the shelf above the run, fills climbing door → light; <query: jars l−1 and r lifted side by side in <performer>'s hands>]`; `notes:` "no DP-direction performer in frame — stored prefix array, not a memo or tabulation table".
- Prompt `[MODIFIERS]` line: "prefix-vessel-row: a pine shelf above the bin run carrying one clear jar per bin, honey-amber fills climbing door → light like a staircase, no steam, no frost, no hand pouring; a range query lifts two jars side by side".
- No beacon paste block; density free — a second DATA group under the values-are-the-insight clause.
