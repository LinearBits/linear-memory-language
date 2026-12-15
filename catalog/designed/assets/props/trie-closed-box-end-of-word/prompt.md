# Trie closed box (end of word) — `trie-closed-box-end-of-word`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A tiny plain closed wooden box sitting on the floor of an open drawer, next to the smaller drawers inside it — it says "a whole word ends here".

## What it means in a room
- **Stable meaning:** end-of-word flag — inside an open drawer, beside its smaller inner drawers, one small plain closed box sits on the drawer floor; a drawer may hold the box AND inner drawers (a word that is a prefix of another); a drawer with inner drawers and no box is a prefix only; a drawer opening onto bare wood with no smaller drawers is the branch's end (emptiness law); no markings on the box, never a basket, no ribbons.
- **What the student infers:** `node.is_end = True` on insert; `search` returns `node.is_end`, `startsWith` ignores it.
- **Reads at thumbnail by:** one small closed cube sitting in the front corner of a pulled-out drawer, distinct from the row of little drawer fronts behind it — a box among drawers.

## Canonical look — the spec every render must match
- A closed lidded box: 4 cm wide × 4 cm deep × 3 cm tall, square plan, flat lid; the lid's seam is a fine straight line 1 cm below the top edge all the way round; no hinge, no latch, no handle, no knob.
- Material: plain unfinished pale maple, visibly paler than the drawer wall's maple (#E3C89A fronts, #D4B27E carcass): **#F1E4C4**, matte, fine straight grain; edges softened to 1 mm.
- Colour is uniform and visibly paler than every drawer surface around it, so the box reads as an object set in, not a part carved from the drawer; the fine seam line and its free-standing position in the front corner carry the read even in grayscale.
- Sits: flat on the open drawer's floor, in the FRONT corner nearest the room, beside (never in front of, never on top of) the inner drawer fronts; one box per drawer, never two.
- The drawer (the `nesting-drawers` setting): a small wooden drawer pulled fully open, its inner smaller drawer fronts standing in a row against its back wall, each with a tiny round wooden knob; the drawer floor is bare wood.
- Proportion: the box is no taller than the inner drawer fronts and about one inner drawer wide.
- Deliberately absent: no markings, no letters, no numerals, no ribbon, no coin, no latch, no lid lifted, no contents visible, no tile inside it, no second box.

## States & variants
- **Box + inner drawers:** a word that is also a prefix of a longer word (e.g. "car" inside "cart").
- **Box alone on bare wood, no inner drawers:** a word ending at a leaf.
- **Inner drawers, no box:** a prefix only — the box is simply absent; nothing replaces it.
- **Bare wood, no box, no inner drawers:** the branch's end — `cross-empty-slot`; plainly lit, same wood, nothing added.
- The box itself has one state only: closed.

## Never
- Never open, never with a lid lifted or ajar; never a coin, latch, tied ribbon or flag on a knob (all rejected on review); never a basket (`minion-basket` — a basket is only ever a returned value); never a jar (memo jars, `memo-jars-on-the-works`).
- Never marked, numbered, lettered or coloured; never a letter tile (Buffer's tiles may lie in drawers but the box is never a tile).
- Never on the drawer's knob, the drawer front or the floor of the room; never stacked; never more than one per drawer.
- Never a drawer darkened, shut or boarded to mean end — emptiness is bare wood (`cross-empty-slot`), done is an open drawer front (`lidded-run-ahead`, `skipped-lid`).
- Never confuse with the slot-count box of the design machine (`bench-slot-lever-lip`) or the plate-and-lid pair (`plate-and-lid`).

## Where it lives
- Setting: `nesting-drawers` (trie) only; also where the drawer wall is nested on a side wall of a `partition-maze` (`drawer-depth-matches-trench`).
- Rides under: the depth-scale human at the drawer wall (any adult-frame human), Badger when the trie rides along a DFS, Buffer when words are the data; read by `magnifying-glass` in a structure-star room.
- Attached props: `cross-empty-slot`, `lidded-run-ahead`, `skipped-lid`, `drawer-depth-matches-trench`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: one small plain closed wooden box, square, flat lid with a fine seam line, no hardware. Views: three-quarter hero, straight-on front, side profile, a 200-px thumbnail crop, and a four-frame state strip showing one small open wooden drawer each time: (a) the box in the front corner beside a row of tiny inner drawer fronts, (b) the box alone on bare drawer floor with no inner drawers, (c) inner drawers and no box, (d) bare wood floor, no box, no inner drawers.
[DETAIL] Box 4 cm × 4 cm × 3 cm, unfinished pale maple #F1E4C4, matte, straight grain, 1 mm softened edges, seam 1 cm below the top; the drawer wall's maple #E3C89A fronts on a #D4B27E carcass, so the box reads visibly paler; inner drawer fronts with tiny round wooden knobs; box no taller than the fronts.
[NEGATIVE] No text, no letters, no numerals, no characters, no room, no ribbon, no coin, no latch, no open lid, no basket, no jar, no tiles, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty trie room, no characters: a wall of tiny nesting drawers rising floor to ceiling in pale maple #E3C89A with small round brass knobs, plain plaster walls either side. Floor plain oak plank, one small framed picture on a side wall, a small rug with one full stripe edge clear.
[SUBJECT] One drawer at chest height stands pulled fully open; inside it a row of smaller drawer fronts against its back wall and, in its front corner, one small plain closed box in visibly paler maple on the bare drawer floor. A neighbouring open drawer shows inner drawers and no box; another opens onto bare wood.
[DETAIL] Box 4 × 4 × 3 cm #F1E4C4; drawer fronts #E3C89A, carcass #D4B27E, knobs brass #B08D3C.
[NEGATIVE] No characters or hands, no text or letters, no ribbon, coin or latch, no open lid, no basket or jar, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (it sits inside the drawer the setting already opens).
- Reference as `props: [trie-closed-box-end-of-word]` in a `setting: nesting-drawers` spec; in `[MODIFIERS]` write "end of word: one small plain closed pale box on the open drawer's floor beside its inner drawers; a drawer with inner drawers and no box is a prefix only; a drawer opening onto bare wood is the branch's end". No paste block exists (not a beacon).
