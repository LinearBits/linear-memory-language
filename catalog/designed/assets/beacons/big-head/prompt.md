# DP direction proportions — `big-head`
> Family: beacons · Grammar v2.2 · Legacy asset id retained for room compatibility · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A two-state body-proportion beacon for dynamic programming. Choose exactly one silhouette from the implementation direction: an enormous mind/head over a 50%-reduced thin body for top-down memoization, or a 50%-reduced face/chest over an enormously dominant waist-down lower body for bottom-up construction.

## What it means in a room
- **Stable meaning:** enlarged mind/head = top-down memo lookup; enlarged lower body = bottom-up construction from base cases, whether the answers live in a retained table or rolled state.
- **What the student infers:** top-down checks `memo[state]` before recursing; bottom-up initializes the base state and builds a retained table or rolled `prev`/`curr` state from already completed lower or earlier answers.
- **Reads at thumbnail by:** one exact 3:1 silhouette, never both. Top-down: head to full chin-to-sole body = 3:1 over a body reduced about 50%. Bottom-up: face/head and chest are about 50% canonical scale while waist-to-sole lower body to waist-to-crown upper part = 3:1. The enlarged part occupies about 75% of the figure and must remain obvious at 200 px, in grayscale and in profile.

## Canonical look — choose exactly one state
- Any cast human may perform the beacon. Costume, hair, skin, colours, hands and feet stay canon; only the selected body proportion changes.
- **Top-down memoization:** only the mind/head is enlarged. The head is exactly three times the full chin-to-sole body height (**head : body = 3 : 1**), occupies about 75% of total figure height, and is at least three times the torso width. The body below is reduced to about 50% of canonical height and thickness, pencil-thin; shoulders are at most one-third head width; hands and feet remain canon-sized. One finger already rests on a cached answer; the other hand is free to continue the recursive work.
- **Bottom-up construction:** face/head and chest/upper torso are reduced to about 50% of canonical scale while preserving exact identity. The full waist-to-sole lower body is exactly three times the waist-to-crown upper part (**lower : upper = 3 : 1**), occupies about 75% of total figure height, and is lengthened/enlarged so the bottom is unmistakably dominant. Hands and feet remain canon-sized. One foot is planted at the base case or earliest state; one hand indicates a completed lower or earlier answer while the other places the next answer above or ahead.
- **Table as DATA:** a retained row, array or grid of earlier solutions within reach. Top-down may use pinned answers, jars or memo entries keyed by the recursive state. Bottom-up must visibly begin at the floor/base row and show a completed-to-unfilled frontier rising upward or advancing from the base.
- **Top-down face:** calm “already know it” — brows level, lids half-lowered, small closed smile, head tilted toward the cached answer.
- **Bottom-up face:** calm upward build — brows level, mouth closed, gaze on the next unfilled slot, weight grounded through the foot at the base.
- **Reference-sheet performer:** canonical Dex — exact wild purple hair, huge round glasses, rune-covered purple coat, black shirt with cyan emblem, black trousers, belt, purple sneakers, face and palette from his supplied character sheet. Room specs may recast to another canonical human for variety; anonymous stand-ins are forbidden.

## States & variants
- `top-down-memo` — exact head:body 3:1, finger on a full memo entry; a nested untouched gear train is permitted through `memo-jars-on-the-works`.
- `bottom-up-1d` — face/head and chest 50% scale, exact lower:upper 3:1, foot at the base slot of a retained solution run, hands building the next slot.
- `bottom-up-2d` — face/head and chest 50% scale, exact lower:upper 3:1, foot at the lowest/base row of a retained solution grid, hands building the next cell or row.
- `rolled-sheet` — the same bottom-heavy bottom-up body, with a clipboard and discarded pages instead of a retained table.

## Never
- Never combine the oversized head and elongated lower body on one performer.
- Never use normal proportions, a 1:1 ratio or a 2:1 ratio. The selected 3:1 ratio is exact and mandatory.
- Never enlarge the head or chest for bottom-up construction; both stay recognizable at about 50% canonical scale.
- Never elongate the lower body for top-down memoization; only the head is distinct.
- Never use the bottom-up state for generic nested loops, an in-place matrix walk or state that is not a DP recurrence; those use their own beacon.
- Never use the top-down state without a cached answer checked before recursive work.
- Never a uniformly half-height copy (`minions`), a second copy of the performer, a basket (`minion-basket`) or long arms (`long-arms`) on the same body.
- Never give another figure the changed proportion; every non-performer stays canonical chibi.
- Never glow, beams, labels or readable writing as the meaning.

## Where it lives
- Top-down: `gear-machine` nested as recursion furniture with `memo-jars-on-the-works`, or any recursive structure room with a visible memo table.
- Bottom-up: `pantry-run` for a retained 1-D solution array, `tiled-floor` for a retained 2-D solution table, or `compositor-bench` for string tabulation.
- Rides as the paradigm anchor or as support when a retained DP table assists another anchor.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Character reference sheet on a plain neutral studio ground showing canonical
Dex, exact to his supplied character sheet, in two separated state groups. First group,
top-down memoization:
only the head is enlarged, exactly three times the full chin-to-sole body height, occupying
75% of the figure; body reduced about 50% and pencil-thin; one finger on a full memo jar.
Second group, bottom-up construction: recognizable face/head and chest at about 50% canonical
scale; waist-to-sole lower body exactly three times the waist-to-crown upper part, occupying
75% of the figure and visibly dominant; one foot at the base row
of a small solution grid and one hand placing the next cell. For each state show front,
three-quarter and profile views plus a 200-px silhouette. The two states never share one body.
[DETAIL] Dex's wild purple hair, huge round glasses, rune-covered purple coat, black shirt
with cyan emblem, black trousers, belt, purple sneakers, face and palette stay identical in
every panel; canon hands and feet. Top-down face calm and looking at the cached jar. Bottom-up face calm,
looking from the completed base row to the next unfilled cell. Ratios exact, not approximate.
[NEGATIVE] No words or labels beyond canonical costume details, no generic person,
anonymous avatar or grey mannequin, no room, no second character, no
normal proportions, no 1:1 or 2:1 proportions, no figure with both distortions, no broad
or heavy lower body, no long arms, no clipboard, no basket, no glow or beams.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm tiled-floor room with a retained solution grid beginning at the floor-side
base row; the lowest rows are complete and the next row contains one open cell.
[BEACON:big-head — bottom-up construction] Canonical Dex alone at the frontier, exact wild
purple hair, huge round glasses, rune-covered purple coat, black shirt with cyan emblem,
black trousers, belt, purple sneakers, face and palette from his supplied character sheet:
face/head and chest/upper torso reduced to about 50% canonical scale; waist-to-sole lower
body exactly three times the waist-to-crown upper part (lower:upper = 3:1), occupying about
75% of total height; lengthened/enlarged and visibly dominant; canon
hands and feet. One foot is planted at the completed base row, one hand indicates a solved
lower cell, and the other places the next answer into the open cell above it. Face: brows
level, mouth closed, gaze on the next unfilled cell. Only this figure has the elongated
waist-down proportion; no oversized head appears.
[TONE] Steady craft, warm neutral key light from the doorway; room otherwise empty and
quiet; at most seven salient elements. No other character, generic person, anonymous
avatar or grey mannequin; no text beyond canonical costume details, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:big-head performed by <HUMAN> — top-down memo]` or `[BEACON:big-head performed by <HUMAN> — bottom-up 1-D|2-D|rolled construction]`; state the direction explicitly.
- Top-down paste block: `head exactly three times chin-to-sole body height; body about 50% canonical scale and pencil-thin; canon hands and feet; one finger on a cached answer`.
- Bottom-up paste block: `face/head and chest about 50% canonical scale; waist-to-sole lower body exactly three times waist-to-crown upper part; bottom visibly dominant; canon hands and feet; one foot at the base or earlier state`.
- Contrast line, top-down: `Only <performer> has the oversized head; every other figure keeps canonical chibi proportions.`
- Contrast line, bottom-up: `Only <performer> has the waist-down 3:1 lower body; every other figure keeps canonical chibi proportions.`
- A retained table or genuine rolled-state DP recurrence is required for the bottom-up state. Add `memo-jars-on-the-works` only to the top-down gear form.
