# Next-cells plate tower — `next-cells-plate-tower`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A small pile of plates on the maze floor beside the digging badger, each plate holding one little checker-pattern chip that stands for a cell he still has to visit — the top chip is the cell he will dig next.

## What it means in a room
- **Stable meaning:** "A plain plate tower (≤4 plates, no size order, no bin, no hand on it) on the floor at the mouth of Badger's current tunnel; each plate carries one palm-sized checker chip (`checker-chip-state`) taken from an untouched branch mouth; the top plate's chip matches the next open cell ahead of his pickaxe and sits proud — seated, never lifted (the lift is the stack-as-setting's alone; this room already has its oddity); chips of trenched cells lie discarded beside the tower; Badger's hands stay on the pickaxe."
- **What the student infers:** "`stack = [start]; while stack: cell = stack.pop(); mark; for nb in neighbours(cell): if nb not in seen: stack.append(nb)`."
- **Reads at thumbnail by:** a short squat column of equal discs on the floor beside a trench, with a small square chip on top and two or three chips lying flat beside it — plates on the floor of a maze, no gap under the top plate.

## Canonical look — the spec every render must match
- **The plates:** the `plate-tower` canon — plain round stoneware dinner plates, 26 cm diameter, 2 cm rim, cream **#EFE8DA**, matte glaze, all identical; 2–4 plates (3 on the reference sheet, canon choice); stacked with a slight 3–5° lean; no size order.
- **Seated, not lifted:** the top plate rests directly on the one below — no hover, no gap of air. The only thing "proud" is the chip sitting on the top plate's centre.
- **The chips:** one `checker-chip-state` chip per plate — a palm-sized square chip (8–9 cm, 1 cm thick) patterned in the floor's own two checker shades (charcoal **#3A3A3A** / bone **#EDE6D6**, a 2 × 2 checker face), matte ceramic; each chip lies flat and centred on its plate; the top chip is the one matching the next open cell ahead of the pickaxe.
- **Discarded chips:** 1–3 identical chips lying flat, face up, on the tile beside the trivet (cells already trenched), never stacked, never in a bin.
- **Base:** a round cork trivet 30 cm × 2 cm, **#B8946A**, set directly on the floor tiles (canon choice — the bare trivet is the empty stack); no table.
- **Placement:** on the floor at the mouth of Badger's current tunnel, within one step of his boots, clear of the trench; the tower's top at his knee height.
- **Scale:** plates dinner-plate size; the whole tower under 12 cm tall for 3 plates; Badger's small paws stay on his pickaxe, never on a plate.
- **Deliberately absent:** no hover gap, no bin, no lids, no numerals on plates or chips, no hand, no second tower, no size order, no basket.

## States & variants
- `3-plates` (default) / `2-plates` / `4-plates` — each plate one chip; discarded chips beside.
- `empty` — the bare cork trivet on the tile with only discarded chips around it (the stack ran dry: the walk is over).

## Never
- Never the top plate lifted a hand's width (`plate-tower` as a setting keeps the lift; nested towers keep the top plate seated — one impossibility per room).
- Never a hand on a plate; Badger's hands stay on the pickaxe; no human lifts plates (a hand re-ranking is `shelf-rank`).
- Never a size order across the plates (a graded shelf is `trophy-shelf`), never a bin below (the heap's), never an output row.
- Never a chip cut out of the floor or a drained tile — the chip is patterned like the floor (`checker-chip-state`); drained tiles are Mr. Null's sightline.
- Never a second tower beside it (`two-plate-towers-queue`); never lids (`plate-and-lid`); never a basket of chips (`minion-basket`).
- Never chips in a rope-line hand here — that is Gigabyte's BFS queue, a different room.

## Where it lives
Setting `partition-maze` over the `tiled-floor` (grid or graph plan); Badger anchors the walk (DFS) and this tower makes the explicit stack visible; the open-slot rule: Badger still anchors, the tower is furniture. Attached props: `checker-chip-state` (the chips), `skirting-bounds` (the floor's margin), `cross-empty-slot` (the bare trivet when empty). Density +1 (nested structure furniture).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a small plate tower on a plain neutral studio ground: (1) three-quarter hero — three identical cream stoneware dinner plates stacked with a slight lean on a round cork trivet set flat on the ground, the top plate seated with no gap, one palm-sized square chip patterned in a charcoal-and-bone 2 × 2 checker lying centred on the top plate, two identical chips lying flat face up beside the trivet; (2) straight-on front view; (3) profile view showing the plates touching and the chip proud on top; (4) a 200-px thumbnail crop; (5) a strip of states — two plates, three plates, four plates, and the bare trivet with only loose chips beside it.
[DETAIL] Plates 26 cm, rim 2 cm, cream #EFE8DA matte, no size order; trivet cork #B8946A 30 cm; chips 9 cm square, 1 cm thick, checker #3A3A3A / #EDE6D6, matte ceramic; tower top at a chibi's knee.
[NEGATIVE] No words, no characters, no room, no hover gap under the top plate, no hand, no bin, no lids, no size order, no second tower, no basket, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The partition maze, no characters, key light raking from beside and above the doorway. Waist-high cream-painted wooden panels with pine cap rails stand on the edges of a charcoal-and-bone checkerboard floor, one entrance on the door side, two dead ends visible; a hand-deep trench runs along the walked tiles from the entrance into one corridor and stops; at the trench's end, on the floor at the corridor mouth, a cork trivet carries three seated cream plates, a checker chip centred on the top plate, two chips lying flat beside it. Cream plaster walls, a plain rug at the near edge; nothing else salient.
[DETAIL] Panels #E6DFCF with #C9A66B rail, 90 cm; tiles 40 cm #3A3A3A / #EDE6D6; plates #EFE8DA 26 cm seated; trivet #B8946A; chips 9 cm in the floor's checker.
[NEGATIVE] No characters, no words, no lifted plate, no hand, no bin, no second tower, no chalk, no second light source.
```

## For the room author
- Spec: `setting: partition-maze`, `cast: Badger`, `props: [next-cells-plate-tower: <n> plates on the floor at the tunnel mouth, one checker chip per plate, top chip = the next open cell, <m> discarded chips beside; checker-chip-state]`; `notes:` "top plate seated — the lift belongs to the stack room".
- Prompt `[MODIFIERS]` line: "next-cells-plate-tower: a seated plain plate tower on a cork trivet at Badger's tunnel mouth, one floor-checker chip per plate, the top chip matching the next cell ahead of the pickaxe, trenched cells' chips discarded beside it — no hover, no hand, no bin".
- No beacon paste block; Badger renders as `[OWNER:BADGER]` with the §3.6(a) block verbatim. Density +1.
