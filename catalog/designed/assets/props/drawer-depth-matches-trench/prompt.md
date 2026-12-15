# Drawer depth matches trench — `drawer-depth-matches-trench`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A wall of tiny drawers-inside-drawers beside a maze: the badger has dug a trench three tiles long, so three drawers are pulled open one inside the other, and the smallest open drawer holds the letter tile that matches the next floor tile he will dig.

## What it means in a room
- **Stable meaning:** "A stack of nested drawers pulled open to exactly the depth of Badger's trench — one open drawer per trenched tile, the innermost open drawer holding the tile that matches his next cell; a corridor whose matching drawer opens onto a bare bottom with no smaller drawers ends at his chalk X (the empty drawer is `cross-empty-slot`, never a barrier)."
- **What the student infers:** "`dfs(r, c, node): nxt = node.children.get(board[r][c]); if not nxt: return; …`."
- **Reads at thumbnail by:** a wall grid of tiny square drawer fronts with one telescoping stack of open drawers jutting out — big, smaller inside it, smaller again — beside a maze floor with a trench of the same number of tiles; the count of open drawers equals the count of trenched tiles.

## Canonical look — the spec every render must match
- **The wall:** the `nesting-drawers` canon, nested on a side wall of the maze room: identical 12 × 12 cm maple fronts **#E3C89A** in a tight grid, brass knobs **#B08D3C**, rising at least one body-height above a raised hand; carcass and tray floors **#D4B27E**.
- **The open stack:** ONE outer drawer pulled out 30 cm; inside it one inner drawer (5 × 5 cm front) pulled out 14 cm; inside that one innermost drawer (2.5 cm) pulled out — the number of open drawers equals the number of trenched tiles (3 on the reference sheet, canon choice; 1–3 in rooms, three being the readable maximum); every other drawer on the wall is shut.
- **Tiles in the drawers:** Buffer's single-letter tiles — 2 cm square, off-white **#F2EDE3**, one black letter each — lying flat on the drawer floors; the innermost open drawer holds the one tile whose letter matches the next floor cell ahead of Badger's pickaxe; the outer open drawers hold the tiles of the cells already trenched, in order.
- **The floor beneath:** the `partition-maze` over the `tiled-floor` — 40 cm tiles, charcoal **#3A3A3A** / bone **#EDE6D6**, waist-high cream panels **#E6DFCF** with pine cap rails **#C9A66B**; the board's letters lie on the floor cells as larger letter tiles, 12 cm square (canon choice), the same off-white with one black letter each; Badger's hand-deep trench runs along the walked tiles — its length in tiles equals the open drawers.
- **The prune:** at a dead end, the matching drawer is pulled open onto a bare maple floor with no smaller drawers and no box inside — bare wood, lit like its neighbours (`cross-empty-slot`); the trench below it stops at a white chalk X on the panel.
- **The end-of-word box:** when a word completes, a 4 cm plain closed maple cube sits on the open drawer floor beside its inner drawers (`trie-closed-box-end-of-word`).
- **Scale:** the outer drawer at chest height of an adult-frame chibi; Badger's trench a hand deep (10 cm); the stack within one step of the trench's end.
- **Deliberately absent:** no labels on fronts, no ribbons or coins on knobs, no second open stack, no ladder, no barrier stripe, no bricked or boarded drawer, no string.

## States & variants
- `depth-3` (default) — three nested drawers open, three trenched tiles, the innermost tile matching the next cell.
- `depth-1` / `depth-2` — the stack and trench shorter by the same count.
- `pruned` — the deepest open drawer bare (no inner drawers, no box), the trench ending at a chalk X.
- `word-found` — the deepest open drawer holding the closed box beside its inner drawers.

## Never
- Never a drawer count that differs from the trench's tile count — the match IS the prop.
- Never a bare drawer treated as a barrier — no striped bar, no rope, no boards; the empty drawer is `cross-empty-slot`, and `barrier` is a different beacon.
- Never chalk on a drawer or tile as a visited mark — chalk is Badger's dead-end X only, on the panel.
- Never a second open stack on the wall; never labels, tabs or letter cards on the fronts (`nesting-drawers`).
- Never letter tiles read as the idea — shared prefixes are shared outer drawers; swap the letters for symbols and the picture must still work.
- Never the drawer wall as the room's setting here — the maze is the setting, the wall is nested furniture (+1); never `next-cells-plate-tower` in the same room (one nested structure per room).

## Where it lives
Setting `partition-maze` over the `tiled-floor` with the `nesting-drawers` wall nested on a side wall; Badger anchors (DFS with backtracking), Buffer's tiles are the data. Attached props: `cross-empty-slot` (the bare drawer), `trie-closed-box-end-of-word` (the found word), `skirting-bounds`. Density +1 (nested structure furniture).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a telescoping open drawer stack on a plain neutral studio ground: (1) three-quarter hero — a section of wall faced with identical small square maple drawer fronts with brass knobs, one outer drawer pulled fully out, inside it a smaller drawer pulled out, inside that a smaller one again — three open, all others shut; a single off-white letter tile lies flat on each open drawer's floor, one per level; on the ground below, a strip of three charcoal-and-bone floor tiles with a hand-deep trench cut along them, one trenched tile per open drawer; (2) straight-on front view; (3) profile view showing the three depths stepping out; (4) a 200-px thumbnail crop; (5) a strip of states — depth one, depth two, pruned (the deepest drawer open onto bare wood), word found (a small closed cube beside the inner drawers).
[DETAIL] Fronts #E3C89A 12 cm, inner 5 cm, innermost 2.5 cm; knobs #B08D3C; floors #D4B27E; tiles 2 cm #F2EDE3 with one black letter; floor tiles 40 cm #3A3A3A / #EDE6D6; trench 10 cm deep.
[NEGATIVE] No words (single letters only), no characters, no room, no second open stack, no labels on fronts, no ribbons, no striped bar, no chalk, no boards, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The partition maze, no characters, key light raking from beside and above the doorway. Waist-high cream panels with pine rails stand on a charcoal-and-bone checkerboard, single letter tiles lying on the cells; a hand-deep trench runs three tiles in from the entrance and stops; the right side wall is faced floor to ceiling with tiny maple drawer fronts, and at chest height one stack of three nested drawers stands pulled open, one letter tile on each open floor, the innermost tile matching the cell ahead of the trench's end. Cream plaster walls, a plain rug at the near edge; nothing else salient.
[DETAIL] Panels #E6DFCF / #C9A66B; tiles #3A3A3A / #EDE6D6 40 cm; drawer fronts #E3C89A, knobs #B08D3C; letter tiles #F2EDE3.
[NEGATIVE] No characters, no words, no second open stack, no chalk unless pruned, no striped bar, no second light source.
```

## For the room author
- Spec: `setting: partition-maze`, `cast: Badger`, `props: [drawer-depth-matches-trench: nesting-drawers wall on the <side> wall, <n> drawers open = <n> trenched tiles, innermost tile = next cell; <pruned: deepest drawer bare, chalk X>; trie-closed-box-end-of-word when a word completes]`.
- Prompt `[MODIFIERS]` line: "drawer-depth-matches-trench: a stack of nested maple drawers pulled open to exactly the depth of Badger's trench, one open drawer per trenched tile, the innermost holding the tile that matches his next cell; a drawer opening onto bare wood ends the corridor at his chalk X — never a barrier".
- No beacon paste block; Badger renders as `[OWNER:BADGER]` with the §3.6(a) block verbatim. Density +1.
