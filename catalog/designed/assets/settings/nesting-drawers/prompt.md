# Wall of tiny nesting drawers — `nesting-drawers`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A whole wall of little wooden drawers, floor to ceiling, where pulling one drawer open shows even smaller drawers hiding inside it.

## What it means in a room
- **Stable meaning:** Trie — "a wall of tiny nesting drawers, floor to ceiling: opening a drawer reveals smaller drawers inside, branching; shared prefixes are shared outer drawers — the nesting, not the labels, carries the idea."
- **What the student infers:** `node.children[ch]` — each drawer is a node, its inner drawers its children; a shared outer drawer is a shared prefix. `node.is_end = True` is the small closed box on an open drawer's floor; `search` returns `node.is_end`, `startsWith` ignores it. A drawer opening onto bare wood is `children` empty (the branch's end).
- **Reads at thumbnail by:** a flat wall densely gridded with identical small square drawer fronts rising past the top of frame, one drawer pulled out showing a smaller grid of drawer fronts inside it. Grid-within-grid is the silhouette.

## Canonical look — the spec every render must match
- **Overall shape:** one flat wall faced entirely with identical small square drawer fronts in a tight grid, running from the skirting to a ceiling at least 3.6 m high; it rises at least one body-height above a raised hand — the grid visibly continues past the top of the plate.
- **Outer drawers:** fronts 12 × 12 cm, 2 cm gap between fronts, arranged in straight rows and columns (fronts 12 cm, 2 cm gap — 14 cm on centre); each front carries one small round brass knob, 1.5 cm, centred. No labels, no letter cards, no numbers, no colour coding.
- **Depth and nesting:** an outer drawer pulls out 30 cm on smooth runners. Its tray is 11 cm wide; the rear half of the tray is a bank of 2–4 smaller drawer fronts (5 × 5 cm, same knob scaled) facing the opener; the front half of the tray floor is bare pale wood. An inner drawer pulls out 14 cm and holds in turn 2–4 drawers of 2.5 × 2.5 cm. Three nesting levels is the readable maximum on one plate.
- **End-of-word box:** one small plain closed box, a 4 cm cube, same wood, lid shut, no markings, sitting on the bare front half of an open drawer's floor beside its inner drawers (`trie-closed-box-end-of-word`). A drawer may hold the box AND inner drawers (a word that prefixes another).
- **Branch end:** a drawer that pulls out to a bare wooden floor with no inner drawers and no box.
- **Material and colour:** pale maple, satin — fronts Maple **#E3C89A**, carcass and tray floors a shade warmer **#D4B27E**, knobs Brass **#B08D3C**. Runners hidden. No glass, no paint, no metal frames.
- **Data inside:** when words are the data, Buffer's single-letter tiles (2 cm square, off-white, one black letter each) lie flat on inner drawer floors — the only glyphs the wall may carry.
- **How it sits:** a built-in wall, the room's side or far wall; a person stands at it, one hand on a drawer. Floor in front clear.
- **Deliberately absent:** no labels, tabs, letter cards or index strips on the fronts; no ladder; no ribbons, coins, latches or ties on any knob; no lighting inside drawers.

## States & variants
- **all-shut:** the bare grid, nothing pulled.
- **prefix-open:** one drawer pulled out showing inner drawers and no box.
- **end-of-word (`trie-closed-box-end-of-word`):** one drawer open, the small closed box on its floor beside its inner drawers; variant with the box and no inner drawers (a leaf word).
- **branch-end:** one drawer open onto bare wood, no inner drawers, no box.
- **nested-to-depth (`drawer-depth-matches-trench`):** a stack of drawers pulled open to exactly the depth walked — outer, inner, innermost — the innermost holding a letter tile.
- **visited drawers (`lidded-run-ahead`, `skipped-lid`):** a run of drawers open behind a walker's position and shut ahead; exactly one shut drawer between opened ones = `continue`. The open-behind / shut-ahead run is the visited modifier staged on drawers; `open-lids-behind` itself is the pantry's lidded-bin prop and never rides the drawer wall.
- **tiles-inside:** letter tiles on inner drawer floors when words are the data.

## Never
- Never labels, letters or index tabs on the drawer fronts — the nesting, not labels, carries the idea; a wall that needs labels is cut.
- Never a coin, latch, ribbon or tied knob for end-of-word; only the small plain closed box (`trie-closed-box-end-of-word`). Never a basket (that is `minion-basket`).
- Never a pegboard of hooks (`key-cabinet`), never a run of identical bins with lids (`pantry-run`) — the pantry is one long run of same-size bins; the drawer wall is a grid of fronts that open onto smaller fronts.
- Never a filing cabinet, card index, apothecary labels, or a wall that stops at head height — it must rise at least one body-height above a raised hand.
- Never static-textured, dark, roped or glowing drawers for emptiness — an empty branch is a drawer opening onto bare wood.
- Never the `plate-tower`, `breaker-panel` or any other nested structure drawn on the same wall.

## Where it lives
- Setting for trie rooms (`setting: nesting-drawers`); the depth-scale human from the tree row stands at it, one hand on a drawer. Structure-star trie rooms anchor on `magnifying-glass` at one open drawer.
- Nests on a side wall of `partition-maze` for DFS-with-trie rooms (Badger anchors) via `drawer-depth-matches-trench`.
- Implementation props that attach: `trie-closed-box-end-of-word`, `drawer-depth-matches-trench`, `lidded-run-ahead`, `skipped-lid`, `cross-empty-slot` (the empty innermost drawer at a chalk X).
- Channels in every room: `difficulty-rug`, `climb-picture`, `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SUBJECT] Asset reference sheet of the wall of tiny nesting drawers: a section of flat wall faced edge to edge with identical 12-cm square pale maple drawer fronts, each with one small brass knob, in a tight grid rising out of the top of frame; one drawer pulled out 30 cm, its tray showing a bank of three smaller drawer fronts at the back and a bare wooden floor at the front. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view, side profile view showing the pulled-out tray depth, a 200-px thumbnail crop; a state strip — all shut; open with inner drawers only; open with inner drawers plus one small plain closed box on the floor; open onto bare wood; three drawers nested open to depth with a single letter tile in the innermost.
[DETAIL] Maple #E3C89A fronts, carcass #D4B27E, brass #B08D3C knobs 1.5 cm; fronts 12 cm, gap 2 cm; inner fronts 5 cm, innermost 2.5 cm; box a 4-cm cube, unmarked.
[NEGATIVE] No labels, letters or numbers on fronts, no ribbons, coins or latches, no characters, no hands, no room, no ladder, no glow, no second structure, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty trie room, no characters. A tall warm-neutral room whose entire far wall is the grid of tiny pale maple drawers running from skirting to a ceiling well above the frame; at chest height one drawer stands pulled out showing three smaller drawers inside and one small plain closed box on its bare floor; every other drawer shut. Bare wooden floor, a plain green rug with one border stripe near the wall, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the drawer fronts at 45°, deep focus, calm, at most five salient elements.
[NEGATIVE] No people, no text or labels, no ladder, no hooks, no bins, no glowing drawers, no extra furniture.

## For the room author
- Spec: `setting: nesting-drawers`; `props: [trie-closed-box-end-of-word]` for `is_end`; `props: [drawer-depth-matches-trench]` when nested in `partition-maze`; `props: [skipped-lid]` / `[lidded-run-ahead]` for loop guards on the drawer run.
- In the `[SETTING]` line state which drawer is open and what it opens onto (inner drawers / box / bare wood); state that the wall rises a body-height above the raised hand.
