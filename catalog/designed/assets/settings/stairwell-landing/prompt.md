# Stairwell landing (split staircase) — `stairwell-landing`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A wooden stairwell where the stairs split into two at every landing — left flight or right flight — going down and down, so every landing is a fork. You stand on the entry landing at the top; the forks are below you.

## What it means in a room
- **Stable meaning:** "Tree — Stairwell landing: a split staircase that divides in two at every landing, at most three landings below the entry visible. BST lookup is the `split-staircase` beacon (a comparison rejects one flight, continues down the other). Every tree room stages one human body as the unit of measure — standing full-height on a landing, boot on the first step of one flight, palm on that landing's rail, facing up the well; at least one full flight rises above his head and one descends below his feet — so depth reads as a count of him."
- **What the student infers:** a node is a landing, its children the two flights leaving it; "`if target < node.val: go left else go right`, one landing per level" (`split-staircase`, `landing-niche-value`); "`if not node: return 0 / False / None` — the recursion's bottom" — the handrail ending in a rounded cap on a short newel post with plain floor beyond (`rail-end-cap`); depth = how many bodies tall the well is.
- **Reads at thumbnail by:** a zigzag of stair flights forking at each landing — a Y repeated downward, rails and newels in dark wood against pale walls; a capped rail stub on a landing reads as a missing branch.

## Canonical look — the spec every render must match
- **Geometry:** the entry doorway opens onto the **entry landing** — the room's own floor, where the camera and the rug stand; it is not counted as a node. One flight descends from it to the first landing below; that landing splits into two flights (one to each side) each descending to its own landing — **at most three landings below the entry visible** in any plate (the fork landing and its two children), the lower ones receding deeper into the well toward the light. Flights are straight, 1 m wide, 9 treads each (canon); the counted landings below are square platforms 1.2 × 1.2 m; the entry landing is a larger hall landing, 2.4 × 1.8 m, so a channel rug lies on it with one full edge clear.
- **Material & colour:** treads, risers, rails, balusters, newels and landing floors all the same warm oak #B07F4A, satin; walls of the well cream plaster #EDE3D1; a flat plaster ceiling high above; no carpet runner, no metalwork.
- **Rails:** a continuous round oak handrail 90 cm above the treads on every flight, on slender square balusters 10 cm apart, a square newel post 1.1 m tall at the head and foot of each flight; rails are all the same wood and all lit the same.
- **Null child (`rail-end-cap`):** where a landing has no flight on one side, that side's handrail runs on 40 cm past the landing edge and ends in a rounded oak cap on a short newel post, plain landing floor beyond it — same wood, same light, no flight; a leaf landing is capped on both sides; never dark, roped, folded, boarded or striped.
- **Value niche (`landing-niche-value`):** each landing has one small square wall niche, 25 × 25 × 15 cm, at chest height (120 cm) for an adult-frame chibi, plain plastered, holding ≤4 pebbles or one numeral tile when values must be read; empty on the reference sheet's default panel.
- **Depth-scale body (rooms only):** one adult-frame human at full height on a landing, one boot on the first step of one flight, palm on that landing's rail, facing up the well, one flight above his head and one below his feet — the reference sheet and in-situ plate carry no body; the room always does.
- **Light:** the house key light enters from the doorway at the top landing and rakes down the well; no lamp in the well, no window.
- **Deliberately absent:** no lift, no spiral, no carpet, no pictures in the well, no numbers on treads, no doors off the landings, no ropes or boards except the `split-staircase` beacon's one discarded flight.

## States & variants
- **Bare split staircase** — all flights open, niches empty (reference state).
- **Capped rails** — one or both rails of a landing ending in a rounded cap with plain floor beyond (`rail-end-cap`), a leaf capped on both sides.
- **Niche values** — ≤4 pebbles, or one numeral tile, in a landing's chest-height niche (`landing-niche-value`).
- **Discarded flight** — with the `split-staircase` beacon only: one flight at a landing visibly discarded — dark, roped across its head, or folded flat — the other flight open with the performer's boot on it.
- **Depth-scale body in frame** — every tree room (non-BST: the body faces up the well; BST: the performer at full height on the landing facing down is the body).

## Never
- Never more than three landings below the entry visible, and never the entry landing counted as one of them; never a spiral or a single unbroken flight.
- Never a null child shown dark, roped or folded — that is the discarded flight of `split-staircase`; never boarded (`trap-door`); never striped (`barrier`) — it is the capped rail.
- Never rails, landings or an indoor stair drawn inside the `climb-picture` — in a tree room the picture hangs on the wall facing away from the stairwell and shows open landscape only.
- Never the `O(2ⁿ)` hillside mistaken for this: the climb picture's forking paths are outdoors, no rails, no landings.
- Never a value written on a tread or a rail; values live only in the niche.
- Never a chain, rope-line or hook in the well (`chain-workshop`, `ticket-hallway`, `key-cabinet`); never drawers on the landings unless the `nesting-drawers` trie wall is the setting instead.
- Never a flight leading up from the doorway — the well descends; never a human smaller than the flights (the body is the unit of measure).
- Never text, numerals on treads, or door signs.

## Where it lives
- Setting for every **Tree** room (BST lookup, traversals by owner, depth/height, subtree problems; the `breaker-panel` segment tree and `nesting-drawers` trie also stage the depth-scale body).
- Beacons that ride in it: `split-staircase` (BST lookup, performed by any adult-frame human), direction-selected `big-head` on a landing (top-down memo or bottom-up retained tree-DP table), `magnifying-glass`; owners: Badger tunnels the flights (DFS), Gigabyte's rings run down level by level (BFS / level order).
- Props that attach: `rail-end-cap`, `landing-niche-value`, `cross-empty-slot`, `checker-chip-state` (rare: a chip in a niche).
- Channels in every room: `difficulty-rug` on the wide entry landing (never on a 1.2 m landing below), `climb-picture` on the wall facing away from the well, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a cut-away model of a warm-oak split staircase on a plain neutral studio ground — a wide entry landing (uncounted), one flight descending from it to a landing that forks into two flights, each reaching its own lower landing — three landings below the entry visible, continuous round handrails on slender balusters with square newel posts. Four views: three-quarter hero looking down the well, straight-on front, side profile showing the descending zigzag, and a 200-px thumbnail crop. Below, a state strip of single landings: both flights open; one rail running on and ending in a rounded cap on a short newel with plain floor beyond; both rails capped; a chest-height plastered wall niche holding three pebbles; the same niche holding one numeral tile.

[DETAIL] All oak #B07F4A satin; flights 1 m wide, nine treads; entry landing 2.4 × 1.8 m, the three landings below 1.2 m square; rail 90 cm high, balusters 10 cm apart, newels 1.1 m; cap 40 cm past the landing edge; niche 25 cm square at 120 cm; cream plaster #EDE3D1 walls; house key light from high left front raking down.

[NEGATIVE] No text or numbers on treads; no characters; no rug or picture; no spiral, carpet, doors, lamps or windows; no roped, dark, folded or boarded flights; no chains or hooks; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: seen from the doorway on the wide entry landing, a quiet warm-oak stairwell descending — one flight down to a landing that forks into two flights, each reaching a lower landing, three landings below the entry visible; continuous oak handrails on slender balusters, square newels; on the nearest lower landing the right-hand rail runs on and ends in a rounded cap on a short newel with plain floor beyond; a small empty plastered niche at chest height on each landing wall; cream plaster walls; a soft green rug with one border stripe lying on the wide entry landing underfoot, clear of the head of the flight, one full edge clear; one small plain-framed open-landscape picture of a single straight stair run on the side wall facing away from the well; the house key light from beside and above the doorway raking down the flights at 45°; nothing else.

[NEGATIVE] No people, no pebbles or tiles, no roped or dark flight, no carpet, no lamps, no glow.

## For the room author
- Reference as `setting: stairwell-landing`; `[SETTING]` sentence: "stairwell landing: a warm-oak split staircase forking at every landing, three landings below the entry visible, descending from the doorway toward the light". Name the depth-scale body in `cast:` (H the default only where no neighbour stars him). Attach props by id, e.g. `props: [rail-end-cap, landing-niche-value]`. BST lookup is `[BEACON:split-staircase performed by …]` with its paste block: "a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it". No §3.6 paste block exists for the setting itself.
