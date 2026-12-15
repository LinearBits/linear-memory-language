# Gears inside a real functioning machine — `gear-machine`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A real working machine — a clock tower's works — with its panel off, so you can see a big cog turning a smaller cog turning a smaller one, down to a tiny solid wheel with a 1 on it.

## What it means in a room
- **Stable meaning:** Recursion / call stack — "a clock tower's works, a lift's winding drum, a press: exposed meshing cogs, each wheel driving one or two visibly smaller ones (the count is the number of recursive calls), the innermost solid and stamped `1`; never on a bench, never touched. Use as the room only when the recursion _is_ the structure (pure recursive problems, the call stack itself); otherwise it nests as gear furniture inside the data structure's room, unmanned."
- **What the student infers:** `f(n)` calls `f(n-1)` … down to the base case, then unwinds; one smaller wheel per level is linear recursion (`f(n-1)`), a wheel meshing two smaller identical wheels is tree recursion (`f(n-1) + f(n-2)`, `dfs(left); dfs(right)`); the solid wheel stamped `1` is the base case; turn direction is call (inward) or return (outward). Memo jars on the housing ledge: `if n in memo: return memo[n]`.
- **Reads at thumbnail by:** a tall clock-case silhouette with its front open, a train of meshed toothed wheels each half the size of the last, ending in one small solid disc; a weight hanging on a thin cable beside the train. Nesting-by-halves is the shape.

## Canonical look — the spec every render must match
- **Host machine (canon choice):** a floor-standing clock-tower movement in a tall case, 90 cm wide × 60 cm deep × 220 cm tall, standing against a wall; the case's front panel is removed and out of frame, so the works are fully exposed; a plain dial-less clock face is NOT shown — the works are the face of it. It is a real, purposeful object in the room: a drive weight on a rope keeps it running.
- **Gear train:** wheels of the same design — spoked brass wheels with squared teeth — nested by halves: 60 cm → 30 cm → 15 cm diameter, three levels, every wheel visibly meshed tooth-to-tooth with the one it drives. Linear nest: one smaller wheel per level (3 wheels). Forking nest: each wheel drives two visibly smaller identical wheels, ≤3 levels, ≤7 wheels, all meshed, one turn direction.
- **Base case:** the smallest wheel is a solid, toothless brass disc 15 cm across, stamped with a single raised numeral `1` — the only numeral the works may carry; it turns nothing further.
- **Materials and colour:** wheels Old Brass **#B5893A** with darker recesses **#7E5E25**; frame, arbors and case ironwork Forge Iron **#3A3A3C**; case wood Dark Oak **#5A3E24**; drive weight a plain iron cylinder 12 × 30 cm hanging on a plain twisted steel cable **#8A8F94**, 8 mm — cable only, never rope (rope carries its own three reserved meanings: the queue's rope-line, Kruskal's `shortest-rope`, the bike stand's tie-lines) and never chain.
- **Housing ledge:** a flat oak ledge 12 cm deep running along the case front at 110 cm, empty by default; memo jars stand here in `memo-jars-on-the-works` — plain clear glass jars, one per gear level, jar diameters proportional to the gear train — 20 / 10 / 5 cm — one jar per level standing in front of its gear.
- **Turn direction:** frozen on one of two — driving inward (outer wheel turning the smaller: the call) or the smallest turning its parent back out (the return). A render shows one, never both.
- **Scale:** taller than a person; the largest wheel at chest height; nothing on a bench.
- **Deliberately absent:** no hands, no tools, no dials, no pendulum visible as focal, no other furniture inside the works, no numerals except the `1`, no chain.

## States & variants
- **linear-nest (hero):** 3 wheels, one per level, call direction.
- **forking-nest:** 7 wheels, each driving two smaller identical wheels, every smallest wheel solid and stamped `1`.
- **call vs return:** same train, turn direction frozen inward (call) or outward (return) — sheet shows both as separate panels, never in one plate.
- **memo-jars (`memo-jars-on-the-works`):** jars on the housing ledge one per level, the jar of the asked level full (a big-head human's finger rests on it in the room).
- **nested-as-furniture:** the same works at half scale set into the wall of another setting (pantry, stairwell, maze), unmanned, panel off.
- **watched:** a human beside the works, hands still, leaning in — hushed wonder; the gears, not the hand, carry the meaning.

## Never
- Never on a bench, never with hands inside, never holding other furniture inside — that is `workshop-bench` / `open-machine`, whose machine shows miniature hooks, plates, rope-lines, bins or a miniature chain and never a gear.
- Never a single gear, never gears floating on a wall or a diagram — the machine must be real and the wheels meshed; a wheel touching nothing fails.
- Never more than three levels (a fourth reads as texture); never more than two smaller wheels per wheel; never two turn directions in one plate.
- Never a chain or a rope on the drive weight — chains are `chain-workshop`'s and rope is reserved elsewhere; plain steel cable only.
- Never any numeral but the `1` on the smallest wheel; never the memo jars inside the works (they stand on the ledge outside).
- Never a housed, panel-on machine; never a grandfather-clock dial as the focus.

## Where it lives
- Setting for pure recursion / call-stack rooms (`setting: gear-machine`); the `gear-nest` beacon is this furniture, unmanned by default, a human only as watcher.
- Nests as gear furniture inside `pantry-run`, `stairwell-landing`, `partition-maze`, `tiled-floor` when recursion rides on another structure.
- Implementation props that attach: `memo-jars-on-the-works` (with a `big-head` anchor). `rail-end-cap` and `minion-basket` belong to other settings.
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
[SUBJECT] Asset reference sheet of the gear machine: a floor-standing dark-oak clock-tower case 220 cm tall with its front panel removed, exposing a train of three spoked brass wheels nested by halves — 60 cm, 30 cm, 15 cm — each meshed tooth-to-tooth with the smaller wheel it drives, the smallest a solid toothless brass disc stamped with one raised numeral 1; a plain iron drive weight hanging beside the train on a thin steel cable; a flat oak ledge across the case front at waist height, empty. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view, side profile view showing wheel depth, a 200-px thumbnail crop; a state strip — forking nest of seven wheels each driving two smaller ones with every smallest wheel stamped 1; three clear glass jars on the ledge one per wheel size, the smallest full; the works at half scale set into a plaster wall.
[DETAIL] Brass #B5893A with #7E5E25 recesses, iron frame #3A3A3C, oak #5A3E24, steel cable #8A8F94 8 mm; teeth squared, wheels identical in design, one turn direction.
[NEGATIVE] No text or numerals except the single 1, no characters, no hands, no room, no bench, no chain, no dial, no fourth level, no second meaning object, no glow or beams, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty recursion room, no characters. A warm-neutral stone-walled clock-tower room; against the far wall the tall dark-oak clock case with its front panel off, three brass wheels nested by halves meshed in a train down to the small solid disc stamped 1, the iron weight hanging on its thin steel cable, the oak ledge across the front bare. Flagstone floor, a plain amber rug with two border stripes before the case, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the wheels at 45°, deep focus, the works turning by themselves, at most five salient elements.
[NEGATIVE] No people, no text, no bench, no tools, no chain, no rope, no dial, no jars, no extra furniture, no glow.

## For the room author
- Spec: `setting: gear-machine` for pure recursion; `nested: gear-machine` as furniture elsewhere; beacon line `[BEACON:gear-nest]` (unmanned; a watcher is `witness:`); `props: [memo-jars-on-the-works]` with `[BEACON:big-head performed by <human>]` for top-down memoization.
- `gear-nest` paste block (verbatim): "inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench".
- State in the `[SETTING]` line: linear or forking nest, level count, and the frozen turn direction (call or return).
