# Memo jars on the works — `memo-jars-on-the-works`
> Family: props · Grammar v2.1 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A row of glass jars standing on the ledge of a big open clockwork machine, one jar in front of each gear from biggest to smallest, each jar as wide as its gear — and a person with a very big head has a finger on the jar that is already full, because that answer was worked out before.

## What it means in a room
- **Stable meaning:** "The memo jars stand on the machine's housing ledge, one per gear level; the top-down performer's enlarged head and finger on the full jar mark the cached level, while the gears continue untouched. Bottom-up tabulation has no gears: identical jars fill from the base of a run or grid, and the performer uses the exact waist-down 3:1 state with a canon-sized head." Reservation: "jars within the direction-selected performer's reach are the memo or tabulation table."
- **What the student infers:** "`if n in memo: return memo[n]; memo[n] = f(n-1) + f(n-2); return memo[n]`."
- **Reads at thumbnail by:** a descending row of three jar silhouettes — wide, half as wide, half again — standing on a ledge in front of a nest of three gears of the same descending sizes, some jars solid-filled and some clear; a huge-headed small-bodied figure with one finger on one jar.

## Canonical look — the spec every render must match
- **The host:** the `gear-machine` — a floor-standing clock-tower movement, case Dark Oak **#5A3E24**, works exposed, brass wheels **#B5893A** nested 60 → 30 → 15 cm, the smallest a solid toothless disc stamped `1`; a flat oak housing ledge 12 cm deep at 110 cm along the case front, outside the works.
- **The jars:** plain clear glass cylinder jars, open-topped, no lids; diameters equal to their gears at the ledge's scale — **20 / 10 / 5 cm** — heights equal to their diameters (canon choice: 20 / 10 / 5 cm tall); Clear Glass **#DDE7EA**; one jar per gear LEVEL — three jars for a three-level nest even when the train forks into seven wheels.
- **Placement:** each jar stands on the ledge directly in front of its gear, largest jar before the largest wheel, smallest before the `1` disc, the jars ordered the way the gears descend; the jar is the thing a hand reaches before the gear behind it.
- **Full vs empty:** an answered level's jar is FULL to the brim with an opaque milk-white filling, Milk **#F1EDE4** (canon choice — opaque, so it is never the translucent amber of the running-total family); an unanswered level's jar is bare clear glass. Full-or-empty is the only state a memo jar has.
- **The hand:** the `big-head` performer's one finger resting on the rim of the jar of the level being asked — that jar already full; the other hand free or placing; the gears behind keep meshing inward (the call direction), untouched by any hand.
- **Bottom-up form (no gears):** the same jars, all one size (10 cm, canon), standing one per bin in the `pantry-run`, filling in order from the base/door end — no machine and no oversized head in the room; the performer has waist-to-sole lower body exactly three times waist-to-crown upper part.
- **Scale:** the ledge at a chibi's chest; the 20 cm jar two hands wide; the 5 cm jar a thumb's height.
- **Deliberately absent:** no lids, no numerals on jars (the `1` is on the gear), no graduated rings, no liquid levels between empty and full, no jars inside the works, no tools, no gear touched.

## States & variants
- `asked-level-full` (default) — three jars on the ledge, the large and middle jars full, the small jar empty, the finger on the middle jar.
- `all-empty` — three bare jars, nothing answered yet (the first call).
- `fork` — a seven-wheel forking nest behind, still only three jars on the ledge.
- `bottom-up` — identical 10 cm jars one per bin in the pantry run, no gears.

## Never
- Never a translucent graduated fill or partial level — that is the running-total family (`two-end-vessels`, `prefix-vessel-row`); memo jars are opaque and full or empty.
- Never without the top-down `big-head` state in frame when the gears are present — a shelf of jars with no DP-direction performer and climbing fills is `prefix-vessel-row`.
- Never a jar inside the works or touching a gear; never a hand on a gear (`gear-nest` is unmanned; the human is a watcher).
- Never one jar per wheel in a forking nest — one per level; never more than three jars before a machine.
- Never steam or frost (`too-hot-too-cold`); never a basket (`minion-basket`); never a notebook standing in for the jars in the same room (one memo table form per room).
- Never on the `workshop-bench` machine (`open-machine` has no gears).

## Where it lives
Setting `gear-machine` (recursion — the gear nest as the room, or nested as furniture inside the data structure's room) with the top-down `big-head` state. The jars are the DATA group; the gear nest costs +1 when nested. Bottom-up variant: setting `pantry-run`, jars in the bins, bottom-up `big-head` state with waist-down 3:1 proportions and canon head, no gears. Attached props: none — the jars are their own data group; an empty memo jar means "not yet answered", never `cross-empty-slot`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of three memo jars on a plain neutral studio ground: (1) three-quarter hero — a short length of dark-oak ledge carrying three clear glass cylinder jars in a descending row, 20, 10 and 5 cm wide and as tall as they are wide, the two larger jars filled to the brim with opaque milk-white, the smallest bare; behind the ledge a fragment of three meshed brass gears of matching descending sizes, the smallest a solid disc stamped 1; (2) straight-on front view; (3) profile view showing each jar standing in front of its gear; (4) a 200-px thumbnail crop; (5) a strip of states — all three jars empty, two full and one empty, and three identical 10 cm jars standing one per pine bin with no gears.
[DETAIL] Jars glass #DDE7EA, open-topped, no lids, no rings; fill opaque Milk #F1EDE4 full-or-empty only; ledge oak #5A3E24 12 cm deep; gears brass #B5893A 60/30/15 cm; bins pine #C9A66B.
[NEGATIVE] No words or numerals except the 1 on the smallest gear, no characters, no room, no partial fills, no graduated rings, no steam or frost, no basket, no hand on a gear, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The gear machine room, no characters, key light raking from beside and above the doorway. A tall dark-oak clock-tower case stands against the far wall with its front panel off, three meshed brass wheels nested by halves inside, the smallest a solid disc stamped 1, a drive weight hanging on a thin steel cable; along the case front at chest height a flat oak ledge carries three clear jars in front of their gears — 20, 10 and 5 cm wide — the two larger full to the brim with opaque milk-white, the smallest bare. Cream plaster walls, warm-oak floor, a plain rug at the near edge; nothing else salient.
[DETAIL] Case #5A3E24, wheels #B5893A, steel cable #8A8F94; jars #DDE7EA, fill #F1EDE4; ledge at 110 cm, 12 cm deep.
[NEGATIVE] No characters, no words, no partial fills, no jars inside the works, no bench, no second light source.
```

## For the room author
- Spec: `setting: gear-machine` (or the data structure's room with the gear nest nested), `anchor: big-head performed by <human> — top-down memo`, `props: [memo-jars-on-the-works: three jars on the housing ledge, level <k> full, finger on it; gears meshing inward]`; bottom-up: `setting: pantry-run`, `anchor: big-head performed by <human> — bottom-up 1-D tabulation`, `props: [memo-jars-on-the-works: bottom-up — one jar per bin, no gears]`.
- Prompt `[MODIFIERS]` line: "memo-jars-on-the-works: clear jars on the machine's housing ledge, one per gear level, each the diameter of its gear, answered levels full with opaque milk-white, the big head's finger on the full jar of the level being asked; gears untouched, meshing inward".
- `[BEACON]` paste block, top-down: `head exactly three times chin-to-sole body height; pencil-thin body; canon hands and feet; one finger on a cached answer`. Bottom-up: `waist-to-sole lower body exactly three times waist-to-crown upper part; canon-sized head; lengthened not widened; canon hands and feet; one foot at the base slot`. The prompt's contrast line names the chosen proportion; only the performer carries it.
