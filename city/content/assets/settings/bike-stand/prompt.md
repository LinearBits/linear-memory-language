# The bike assembly stand — `bike-stand`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A half-built bicycle held up in a repair stand, with the parts not yet fitted lying on the floor around it, each tied by a tight string to the parts it has to wait for.

## What it means in a room
- **Stable meaning:** Topological sort (mandated analogy) — "a half-built bicycle clamped in a repair stand; loose parts strung to the parts they cannot be built without." Canonical phrasing: **"Find your wheel first, take care of it, then the next level."** Whenever topological sort appears — room, notes, lesson, narration, prompt — the bicycle build comes with it.
- **What the student infers:** in-degree 0 = a part with no string still pulling on it, the only thing your hands may pick up; processing a node = finishing that part and mounting it, its strings going slack; freeing a dependent = the slack string letting the next part off the floor; Kahn's layer = one tier of parts becoming mountable at once; DFS post-order = chasing one part down to the wheel, then mounting on the way back up; cycle = parts strung in a closed loop, the bike that can never be built; the answer = the build sequence, ground up.
- **Reads at thumbnail by:** a bicycle frame held high in a stand with gaps where parts are missing, a scatter of parts on the floor beneath, thin taut lines running between the floor parts and up to the frame. Held frame + strung floor parts is the silhouette.

## Canonical look — the spec every render must match
- **Stand:** a black steel bicycle repair stand, tripod base 90 cm across, vertical column 150 cm, a clamp arm holding the frame by the seat tube at 110 cm so the bottom bracket is at 100 cm — Stand Black **#2A2A2C**, red-free; rubber feet; no tool tray (a tool tray reads as a second surface).
- **Bicycle:** an ordinary upright adult bicycle, no brand, no decals; frame Cobalt Blue **#2F5D9E** (canon choice) with chrome fittings; black tyres, silver rims and spokes; plain brown leather saddle. The bike is half-built: which parts are mounted depends on the room's step, but the **canonical order is wheel → hub and fork → frame → drivetrain → handlebars**, so the hero state shows the front wheel, fork and frame mounted, the drivetrain (cranks and pedals) and handlebars still on the floor. It stays clamped, half-built, unridden; no kickstand, no skid marks.
- **Loose parts on the floor:** laid out on the bare floor in an arc around the stand within arm's reach — a wheel, a crank-and-pedal set (two plain cranks with pedals, no chainring), a handlebar, a seat post, a saddle — each recognisable at a glance; each is a node. The drivetrain is shown as cranks and pedals only: no chain, no chainring, no derailleur, no toothed part anywhere on the floor.
- **Strings:** taut natural jute twine **#C8B48C**, 2 mm, running straight from each loose part to every part it cannot be built without (on the floor or already mounted on the bike), tied at both ends; a small white paper arrowhead **#F4F1E8** (3 cm) threaded on each string, pointing from the prerequisite toward the part that waits on it (canon choice). A part with no string still pulling on it is free to pick up. A mounted part's strings hang slack.
- **Cycle (no order):** two or more floor parts strung in a closed loop, each waiting on the next.
- **Scale:** real bicycle, real stand; a person works standing at the clamp or kneeling at the floor parts.
- **Deliberately absent:** no tool wall, no tool tray, no workbench, no corkboard or photos, no labels on parts, no second bike, no helmets or wheels on the wall.

## States & variants
- **hero (mid-build):** front wheel, fork and frame mounted; cranks, pedals, handlebar on the floor strung to what they wait for; one part with no taut string on it.
- **ground zero:** only the frame clamped, everything else on the floor, strings all taut — the wheel the sole free part.
- **Kahn's layer:** a whole tier of parts with no taut strings left on them lying ready at once (Gigabyte's ripple in a room).
- **DFS post-order:** one chain of parts traced from a far part down to the wheel, the way back up being mounted (Badger's tunnel in a room).
- **slack strings:** a just-mounted part with its strings gone slack and the next part lifting free.
- **cycle:** three floor parts strung in a closed triangle, each waiting on the next; the bike cannot be finished.
- **done:** the complete bicycle in the stand, all strings slack on the floor.

## Never
- Never a corkboard, photos or pinned string — the bike stand replaces `detective-corkboard` for these rooms; photos and pinned string become parts and cables.
- Never a different analogy (no assembly line, no recipe, no course catalog, no morning routine); the bicycle is mandated.
- Never ridden, rolled or out of the stand; never a kickstand or skid marks — the bike is furniture.
- Never arrowheads anywhere but on the strings; never ropes on the floor between tables (`shortest-rope` is Kruskal's), never a rope-line (`ticket-hallway`), never a chain anywhere — not hanging, not as a loose part — chains are `chain-workshop`'s; the drivetrain is shown as cranks and pedals.
- Never a workbench under it (`workshop-bench`), never gears exposed as a focus (`gear-machine`) — no chainring, cog or other toothed part on the floor (teeth are recursion's).
- Never labels, numerals or colour coding on parts.

## Where it lives
- Setting for every topological-sort room (`setting: bike-stand`), overriding the graph row; anchors are Gigabyte (Kahn's / BFS layers: his ripple lifting one tier of parts) or Badger (DFS post-order: tunnelling down to the wheel, mounting on the way back).
- Implementation props that attach: none from the per-setting table; `graph-clusters-components` and `edge-list-on-the-desk` belong to `detective-corkboard`; `looping-footprints` may share the room for cycle detection by visited set.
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
[SUBJECT] Asset reference sheet of the bike assembly stand: a black steel tripod repair stand clamping a half-built plain cobalt-blue bicycle by its seat tube — front wheel, fork and frame mounted, no drivetrain, no handlebars — and on the floor around it in an arc a rear wheel, two cranks, two pedals, a seat post and a handlebar, each tied by taut natural twine to the part it cannot be built without, one small white paper arrowhead threaded on every string, one floor part with no taut string on it. Plain neutral studio ground, house key light. Panels: three-quarter hero view, straight-on side view of the bicycle, end-on profile view, a 200-px thumbnail crop; a state strip — only the frame clamped and every part on the floor strung taut; a just-mounted part with its strings gone slack; three floor parts strung in a closed loop; the finished bicycle with all strings slack.
[DETAIL] Stand #2A2A2C, frame #2F5D9E, twine #C8B48C 2 mm, arrowheads #F4F1E8 3 cm, black tyres, silver rims, brown leather saddle; no decals.
[NEGATIVE] No text, labels or numerals, no characters, no hands, no room, no corkboard or photos, no tool tray or bench, no chain, no chainring or toothed part, no kickstand, no skid marks, no glow, no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```
[SETTING] Empty topological-sort room, no characters. A warm-neutral garage workshop; in the middle distance the black repair stand holding the half-built cobalt-blue bicycle — front wheel, fork and frame on, cranks, pedals and handlebars waiting on the floor — loose parts in an arc around it tied by taut twine with small paper arrowheads to what they wait for, one part already free of strings. Concrete floor, a plain amber rug with two border stripes at the near edge, one edge fully clear. One small framed picture of a hillside stair on a side wall. Key light from beside and above the doorway raking across the frame and strings at 45°, deep focus, calm, at most six salient elements.
[NEGATIVE] No people, no text, no corkboard, no tool wall, no bench, no chain, no chainring, no second bike, no ridden bike, no glow.

## For the room author
- Spec: `setting: bike-stand`; `owner: gigabyte` (Kahn's layers) or `owner: badger` (DFS post-order); name the build step in `[SETTING]` ("wheel and fork mounted, drivetrain on the floor") and say the bicycle — never "the dependency order" alone.
- Bindings to quote in spec notes: in-degree 0 = a part with no string still pulling on it; processing = mounting, strings go slack; a closed loop of strung parts = a cycle, the bike that can never be built.
- No `[BEACON]` line — the mandated analogy is the setting; the owner carries the traversal.
