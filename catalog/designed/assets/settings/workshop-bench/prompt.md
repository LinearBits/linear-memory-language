# Workshop bench (design) — `workshop-bench`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A sturdy workbench with a small machine sitting on it, its side panel off so you can see the tiny shelves, hooks and plates working inside, and a few simple controls on its front.

## What it means in a room
- **Stable meaning:** Design / system — "the machine being designed sits on the bench, panel open, **a human's hands inside it** (`open-machine`, any human, Quest the default) — its internals are miniature data-structure furniture (hooks, a plate tower, a rope-line, bins — and, for a cache's list, a **miniature chain**: each hook's tag tied by a short cord to one link, the near-end link being re-clipped at the far end, the far link hanging over a small bin; the one chain outside the workshop, never full-size, never in a hand), **never gears**; the machine's front carries one control per public method — a feed slot, one lever or crank, a delivery lip — at most three of unlike shape, with a visibly fixed hook or slot count when the design has a capacity (`bench-slot-lever-lip`); a queue from two stacks = two plate towers side by side inside the panel (`two-plate-towers-queue`). It anchors every design-course problem. Reserved for design problems only."
- **What the student infers:** the class skeleton — `put()`, `get()`; `capacity` = the fixed hook count (`if len(d) > cap: evict`); the LRU's map + list (`node = d[key]; unlink(node); push_front(node)`; `evict(pop_back())`); the rate limiter's queue; a queue from two stacks (`pop: if not out: while inn: out.append(inn.pop())`).
- **Reads at thumbnail by:** a long bench with one boxy machine on it, one side open showing tiny furniture inside, a slot and a lever and a lip on its front. Bench + open box + three unlike controls is the silhouette.

## Canonical look — the spec every render must match
- **Bench:** a heavy joiner's workbench, 180 cm long × 80 cm deep, top 90 cm high, 6 cm thick beech top **#D2AE7A** on square beech legs with a lower shelf; worn but clean; no vice in use, no tools scattered (at most one plain screwdriver lying flat).
- **Machine:** a boxy sheet-metal cabinet 60 cm wide × 40 cm deep × 50 cm tall sitting centred on the bench, cream enamel **#E8DCC3** with rounded corners, on four rubber feet. Its **side panel is off** — the removed panel lies flat on the bench beside it — leaving a full-height opening 40 × 45 cm toward the camera-side end so the internals read from the doorway.
- **Front controls (`bench-slot-lever-lip`):** at most three, each a different shape — a horizontal **feed slot** 12 × 2 cm with a small brass lip (`put` / `add`); one plain **lever** (a 15 cm black ball-ended handle on a chrome pivot) or a crank (`get` / `pop`); a **delivery lip** — a 14 cm wide shallow brass tray at the front's foot where the returned piece rests (the return value). No dials, no buttons, no lights, no labels.
- **Internals (miniature structure furniture, 1:6 scale):** a row of small brass hooks with tags (the map); a miniature plate tower (a stack); a miniature rope-line with tiny posts (a queue); small bins; and for a cache's list a **miniature chain** — 1 cm links, each hook's tag tied by a short cord to one link, the near-end link unclipped and being re-clipped at the far end, the far link hanging over a small bin. A **visibly fixed hook or slot count** (render 3) when the design has a capacity. Internals painted in dull metal and pale wood, no colour coding.
- **Materials and colour:** cabinet #E8DCC3, brass fittings **#B08D3C**, black handle **#1E1E1E**, internals Pewter **#8E8F93** and pale wood **#D8C39A**.
- **Scale:** a person's two hands fit inside the opening to the wrist; the whole machine is lift-able by two people.
- **Deliberately absent:** no gears of any kind, no full-size chain, no screens, no wires, no numbers, no brand, no second machine.

## States & variants
- **closed:** machine panelled up, controls on the front, nothing on the lip.
- **open (hero):** side panel off on the bench, internals visible — hook row, small plate tower, small bin.
- **capacity-3:** exactly three hooks inside, all hung, a small bin beneath the last.
- **LRU cache (`miniature-chain-inside-the-machine`):** hooks + the miniature chain, the near link mid re-clip at the far end, the far link over the small bin.
- **queue-from-two-stacks (`two-plate-towers-queue`):** two plain miniature plate towers side by side inside, plates rimmed with 1–4 dots, one plate mid-air from the in-tower's top to the out-tower's top.
- **rate limiter:** a miniature rope-line queue inside with tiny chips on it.
- **returned piece:** a single small object resting on the delivery lip.
- **hands inside (`open-machine`):** in a room, a human's wrists deep in the opening — the furniture state is the same.

## Never
- Never gears inside or on it — gears are `gear-machine` / `gear-nest`, never on a bench, never touched; the design machine shows structure furniture and never a gear.
- Never a full-size chain, never a chain in a hand, never a chain outside the machine — full-size chains are `chain-workshop`'s.
- Never more than three front controls, never two of the same shape, never a dial, button panel or screen.
- Never a basket on the lip (a basket is `minion-basket`), never a collection on the lip — a single piece is a returned value; a collection goes on a separate `output-bench`.
- Never the compositor's tile rail (`compositor-bench`), never a pantry run of full-size bins beside it — internals are miniatures inside the panel.
- Never used outside design-course problems.

## Where it lives
- Setting for every design / system problem (`setting: workshop-bench`); anchor `[BEACON:open-machine performed by <human>]` (Prof. Quest default).
- Implementation props that attach: `bench-slot-lever-lip`, `two-plate-towers-queue`, `armful-batch`, the woven amendment `miniature-chain-inside-the-machine`; `output-bench` only when the design returns a collection (the delivery lip carries a single returned piece and nothing more). The `conveyor-slot` may nest in the wall for streaming designs.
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
[SUBJECT] Asset reference sheet of the workshop bench: a heavy beech joiner's bench 180 cm long with a cream enamel boxy machine 60 by 40 by 50 cm sitting centred on it, the machine's side panel removed and lying flat on the bench, the opening showing miniature furniture inside — a row of three small brass hooks with tags, a tiny plate tower, a small bin; the front carrying exactly three unlike controls — a narrow brass-lipped feed slot, one black ball-ended lever on a chrome pivot, a shallow brass delivery tray at the foot. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on front view of the controls, side profile view into the opening, a 200-px thumbnail crop; a state strip — machine closed; miniature chain inside with the near link re-clipping at the far end and the far link over a small bin; two miniature plate towers side by side with one plate mid-air; a single small piece resting on the delivery tray.
[DETAIL] Beech #D2AE7A, enamel #E8DCC3, brass #B08D3C, lever #1E1E1E, internals pewter #8E8F93 and pale wood #D8C39A; internals at one-sixth scale; three hooks exactly.
[NEGATIVE] No gears, no full-size chain, no text, dials, buttons or screens, no characters, no hands, no room, no tools scattered, no basket, no glow, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty design room, no characters. A warm-neutral workshop; the heavy beech bench across the middle distance with the cream enamel machine on it, side panel lying beside it, the opening showing three small hooks, a tiny plate tower and a small bin inside, the feed slot, lever and brass delivery tray on its front facing the doorway. Plank floor, a plain green rug with one border stripe before the bench, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the bench top and into the opening at 45°, deep focus, calm, at most five salient elements.
[NEGATIVE] No people, no gears, no full-size chains, no text, no tools, no second machine, no extra furniture, no glow.

## For the room author
- Spec: `setting: workshop-bench`; anchor `[BEACON:open-machine performed by <human>]`; `props: [bench-slot-lever-lip]` always; add `[two-plate-towers-queue]`, `[armful-batch]`, `[output-bench]` as the design needs; name the capacity as the hook count in `[SETTING]`.
- `open-machine` paste block (verbatim): "a workshop bench with a machine on it, panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside; both wrists deep in the opening; no gears".
- For a cache's list write "miniature chain inside the machine, near link re-clipped at the far end, far link over the small bin" in `[MODIFIERS]` — it is a woven amendment, not a `props:` id.
