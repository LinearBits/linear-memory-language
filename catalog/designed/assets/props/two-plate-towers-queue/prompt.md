# Two plate towers (queue) — `two-plate-towers-queue`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two small piles of dotted plates side by side: new plates land on the first pile, and when the second pile is empty the first pile is tipped over onto it plate by plate, so the oldest plate ends up on top and is served first.

## What it means in a room
- **Stable meaning:** "Two plain plate towers side by side inside the open panel, plates rimmed with 1–4 countable dots; the in-tower receives on top; one plate mid-air moving from the in-tower's top to the out-tower's top so the out-tower's dot order reads reversed; the out-tower's base bare except the landing plate (it refills only when empty) and its top plate the one being served; no size order, no lift."
- **What the student infers:** "`push: inn.append(x)`; `pop: if not out: while inn: out.append(inn.pop()); return out.pop()`."
- **Reads at thumbnail by:** two short columns of equal discs side by side — one taller, one a single disc — with one disc in the air between their tops; the dots on the rims read as counts; no hover gap at either tower's top, no size ramp, no bin.

## Canonical look — the spec every render must match
- **The plates:** the `plate-tower` canon scaled to the machine's 1:6 miniature — plain round stoneware plates, 4.5 cm diameter (26 cm at full size), cream **#EFE8DA**, matte, all the same size; each rim carries 1–4 small round charcoal **#2B2B2B** dots, evenly spaced around the rim — the plate's countable value (arrival order 1, 2, 3, 4).
- **Two towers, side by side:** two cork trivets (5 cm miniature / 30 cm full, **#B8946A**) 3 cm apart on the machine floor (18 cm at full size); the **in-tower** on the feed-slot side receives new plates on top; the **out-tower** on the lever side is served from its top.
- **The pour instant (canon state):** in-tower holds plates 1 and 2 (1 at the bottom, 2 on top); the out-tower holds only the landing plate, 4; plate 3 is mid-air between the two towers' tops, level, a finger's width above the out-tower — moving from in-top to out-top; the out-tower's dots will read 4, 3, 2, 1 bottom to top: reversed.
- **Served plate:** the out-tower's top plate is the one being served; when the out-tower is empty only its bare trivet shows (it refills only then).
- **Seated tops:** both towers' top plates sit directly on the plate beneath — no hover gap (the lift belongs to the stack room); the one moving plate is the only plate off a pile.
- **Home (default):** inside the `workshop-bench` machine's open panel (cream enamel cabinet **#E8DCC3**, opening 40 × 45 cm), the towers standing on the machine floor beside the feed slot's inner chute and the lever's linkage; internals otherwise pewter **#8E8F93** and pale wood **#D8C39A**.
- **Full-size variant:** the same two towers at 26 cm on a plain pine table (60 × 60 cm, top 75 cm) in the plain stack room — the same dots, same pour.
- **Deliberately absent:** no size order, no lifted-by-nothing plate, no lids, no bin, no output row, no numerals (dots only), no hand on a plate, no third tower.

## States & variants
- `pour` (default) — in-tower 1–2, out-tower 4, plate 3 mid-air.
- `serving` — pour finished: out-tower 4, 3, 2, 1 bottom to top, in-tower's bare trivet; the top plate (1 dot) the one being served.
- `receiving` — out-tower holds 4, 3, 2; in-tower holds one new plate with 1 dot just landed; nothing mid-air.
- Scale variants: `miniature` (inside the machine, default) / `full-size` (stack room table).

## Never
- Never a hover gap under a top plate (`plate-tower` setting's lift); never a hand lifting a plate (`shelf-rank`).
- Never a size ramp across either tower (`trophy-shelf`), never a bin below (the heap's), never an output row beside (`output-bench`).
- Never numerals on the plates — dots only, ≤4 per rim; never dots on the `next-cells-plate-tower` (that tower carries checker chips, not dots).
- Never lids (`plate-and-lid`); never a third tower; never gears anywhere in the machine (`gear-nest`); never a rope-line standing in for the queue here (`ticket-hallway`, `queue-two-counters-deque`).
- Never a single tower — one tower with dots is not this prop.

## Where it lives
Setting `workshop-bench` (Implement Queue using Stacks) — miniature inside the machine under `open-machine`, served by `bench-slot-lever-lip` (feed slot = push, lever = pop, delivery lip = the served plate); or the plain `plate-tower` room at full size beside the setting's tower. Attached props: `bench-slot-lever-lip`, `cross-empty-slot` (a bare trivet). Density free inside the machine; +1 staged beside the stack room's tower.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of two small plate towers on a plain neutral studio ground: (1) three-quarter hero — two round cork trivets a hand apart; on the left trivet two identical cream stoneware plates, the lower rimmed with one charcoal dot, the upper with two; on the right trivet one plate rimmed with four dots; a plate rimmed with three dots hangs level in mid-air between the two tops, a finger's width above the right tower; every seated plate rests flat on the one below; (2) straight-on front view; (3) profile view showing both towers and the moving plate; (4) a 200-px thumbnail crop; (5) a strip of states — pour, serving (right tower 4-3-2-1 dots bottom to top, left trivet bare), receiving (one new plate on the left).
[DETAIL] Plates identical 26 cm cream #EFE8DA matte, dots #2B2B2B evenly round the rim, 1–4 per plate; trivets cork #B8946A 30 cm; no size order, no hover gap at any tower top; miniature renders scale everything to 1:6.
[NEGATIVE] No words or numerals, no characters, no room, no hand, no lids, no bin, no output row, no third tower, no gears, no size ramp, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The workshop bench, no characters, key light raking from beside and above the doorway. A heavy beech joiner's bench carries a boxy cream-enamel machine with its side panel lying flat beside it; the front shows one feed slot, one black ball-ended lever and a shallow brass delivery lip. Through the open side, at miniature scale, two tiny cork trivets stand side by side on the machine floor: the left holding two dotted cream plates, the right one four-dot plate, a three-dot plate mid-air between them; no gears anywhere. A plain rug under the bench's near end, cream plaster walls; nothing else salient.
[DETAIL] Bench beech #D2AE7A; cabinet #E8DCC3; brass #B08D3C; internals pewter #8E8F93; plates 4.5 cm cream #EFE8DA with charcoal dots; trivets #B8946A.
[NEGATIVE] No characters, no words, no gears, no hover gap, no hand, no bin, no second light source.
```

## For the room author
- Spec: `setting: workshop-bench`, `props: [bench-slot-lever-lip, two-plate-towers-queue: in-tower <dots bottom→top>, out-tower <dots>, plate <d> mid-air in → out]`; or `setting: plate-tower` with the full-size variant and `notes:` "+1 nested furniture".
- Prompt `[MODIFIERS]` line: "two-plate-towers-queue: two plain dotted plate towers side by side inside the open panel, one plate mid-air from the in-tower's top to the out-tower's top, the out-tower's dot order reversed, its trivet bare but for the landing plate — no size order, no lift".
- No beacon paste block; the `open-machine` paste block rides in `[BEACON]` when it anchors.
