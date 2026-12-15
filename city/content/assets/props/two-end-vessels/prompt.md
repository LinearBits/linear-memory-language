# Two end vessels — `two-end-vessels`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The same see-through measuring jug twice: one already full and standing at the far end of the row of bins, one being filled in a person's hand at this end, so the row is being added up from both ends.

## What it means in a room
- **Stable meaning:** "The running-total vessel appears twice: one identical graduated vessel standing full at the far end of the run (the finished pass) and one in the performer's free hand filling from this end (the current pass), their fills mirrored; rides with the accumulation modifier, never a basket, never a second DATA group." The vessel family: "Measuring cup, graduated tank, or receipt — a transparent or tallying vessel whose fill level is visible — containing everything gathered earlier … one identical vessel at each END of the run with mirrored fills = two passes from opposite ends."
- **What the student infers:** "`prefix[i]` built left → right and `suffix[i]` right → left, combined per index (product-except-self)."
- **Reads at thumbnail by:** two identical jug silhouettes at the two ends of one straight run — one standing tall and dark with fill at the far end, one held low at the near end with a short fill — the same outline twice, mirrored along the run.

## Canonical look — the spec every render must match
- **The vessel (the running-total family's one canon form — canon choice):** a straight-sided clear glass measuring jug, 18 cm tall × 10 cm wide, a small pour spout, one D-shaped glass loop handle; four moulded horizontal rings at equal spacing up the side (no numerals, no printed scale); Clear Glass with a faint cool edge **#DDE7EA**; the fill is translucent Honey Amber **#D9A441**, its level flat and readable against the rings.
- **Two of it, identical:** same size, same glass, same handle side; nothing distinguishes them but where they stand and how full they are.
- **The far vessel (finished pass):** standing upright on the run's top surface directly above the last bin at the light end, filled to the top ring (full); no hand near it, no lid.
- **The near vessel (current pass):** in the performer's free hand at this end of the run, tilted a few degrees as if just receiving, filled to the first ring (one item in) — the two fills mirror: full at the far end, just begun at this end, so the run is visibly being summed from both directions.
- **The run:** the `pantry-run` — identical honey pine bins **#C9A66B**, 30 cm cubes, bin floors at 90 cm, receding from the door toward the light; the run's bins hold the data (pale-maple blocks **#E3CFA6** or numeral tiles); the vessel pair stands at the run's two ends, never mid-run.
- **Scale:** a jug is one-hand; at the performer's hip when held; the far jug at shoulder height of a chibi on the run's top.
- **Deliberately absent:** no basket, no bowl, no bucket, no jar with a lid, no numerals on the glass, no steam, no frost, no third vessel, no second row of data.

## States & variants
- `mirrored` (default) — far vessel full to the top ring, near vessel at the first ring.
- `meeting` — both vessels at the second ring, the performer mid-run, the far vessel still standing at the far end (used when the two passes are shown half done).
- Static otherwise — always exactly two vessels, always identical.

## Never
- Never a basket (`minion-basket` — a basket is always a returned value); never a bowl or bucket.
- Never a third vessel or a row of vessels on a shelf — that is `prefix-vessel-row`; never one vessel alone in hand (the plain running total, the accumulation modifier with no prop id).
- Never frost or steam on the glass (`too-hot-too-cold`'s jars show temperature, not fill).
- Never a vessel within a DP-direction performer's reach in a room with a table of answers (`memo-jars-on-the-works`).
- Never two vessels of different shape, size or colour; never numerals printed on the glass.
- Never placed mid-run or on the floor; the far vessel stands at the far END, the near one is in a HAND.

## Where it lives
Setting `pantry-run` only (the array run). Rides with the accumulation modifier under whatever anchor performs the pass — typically a free-repertory human (never a `big-head` state — jars within the DP-direction performer's reach are a memo or tabulation table); pairs naturally with `open-lids-behind` (the processed prefix). Attached props: none beyond the run; `output-bench` may stand at the light end when the per-index products are collected.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of two identical glass measuring jugs on a plain neutral studio ground: (1) three-quarter hero — the two jugs side by side, straight-sided clear glass with a small spout, a D-loop handle and four moulded rings, the left one filled with translucent honey-amber liquid to the top ring, the right one filled only to the first ring; (2) straight-on front view of one jug; (3) profile view showing spout and handle; (4) a 200-px thumbnail crop of the pair; (5) a strip of the two states — mirrored (full / first ring) and meeting (both at the second ring), and one small plan view of a short row of identical pine bins with one jug standing at the far end and one jug floating at the near end.
[DETAIL] Glass #DDE7EA, 18 cm tall × 10 cm wide, four rings at equal spacing, no numerals; fill Honey Amber #D9A441, level flat; the two jugs identical in every respect; bins honey pine #C9A66B.
[NEGATIVE] No words, no characters, no room, no basket or bowl, no lids, no steam or frost, no third jug, no printed scale, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The pantry run, no characters, key light raking from beside and above the doorway. One long row of identical honey-pine bins built into the left wall recedes toward the light, each bin holding one pale-maple block; on the run's flat top above the last bin at the far end stands a clear glass measuring jug full to its top ring with honey-amber liquid; on the run's top above the first bin at the near end stands its identical twin filled only to the first ring. Cream plaster walls, warm-oak floorboards, a plain rug under the run's near end; nothing else salient.
[DETAIL] Bins #C9A66B, 30 cm cubes, floors at 90 cm; blocks #E3CFA6; jugs glass #DDE7EA, 18 cm, four rings, fill #D9A441.
[NEGATIVE] No characters, no words, no basket, no shelf of jars, no third vessel, no steam or frost, no second light source.
```

## For the room author
- Spec: `props: [two-end-vessels: far jug full on the run's top above the last bin; near jug at the first ring in <performer>'s free hand]`; the modifier line names accumulation.
- Prompt `[MODIFIERS]` line: "two-end-vessels: the graduated running-total jug twice — one identical jug standing full at the run's far end, one in the performer's free hand filling from this end, fills mirrored; never a basket".
- No beacon paste block; density free — the accumulation modifier's own prop.
