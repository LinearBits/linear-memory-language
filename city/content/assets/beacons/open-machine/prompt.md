# Open machine — `open-machine`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A machine sitting on a workbench with its side panel taken off, tiny furniture inside instead of gears, and someone with both hands deep inside it.

## What it means in a room
- **Stable meaning:** Designing the object: its API is the room, its internals are the structures
- **What the student infers:** the class and the structures it holds (the LRU's map + list, the rate limiter's queue)
- **Reads at thumbnail by:** its setting (class D) — a bench with a boxy machine on it, a dark open panel in its side, and a figure bent over it with both arms in the opening. The box-on-bench and the arms-in silhouette survive grayscale and profile.

## Canonical look — the spec every render must match
- The bench is the `workshop-bench` setting: an oiled oak workbench (#A87444), 180 × 70 cm, top at waist height (90 cm), plain square legs; the machine sits on it within the performer's reach.
- The machine: a boxy housing 70 cm wide × 50 cm tall × 45 cm deep in **dull sage-green enamelled steel** (#6E8B78) with a brass trim strip (canon choice); rounded corners; one **side panel removed** and leaning against a bench leg on the floor, leaving a clean rectangular opening 50 × 36 cm.
- **Inside: miniature data-structure furniture, never gears** — built at about one-sixth scale in pale pine and brass: a row of tiny hooks with tiny tags (a map), a tiny plate tower (a stack), a tiny rope-line (a queue), tiny open bins, and for a cache's list a **miniature chain** — each hook's tag tied by a short cord to one link, the near-end link being unclipped and re-clipped at the far end, the far link hanging over a small bin. The chain exists only inside the machine, never full size, never in a hand. When the design has a capacity the hook or slot count is visibly fixed (e.g. exactly 3 hooks).
- **The front: one control per public method, at most three, each a different shape, no dials** (`bench-slot-lever-lip`): a **feed slot or hopper** (put / add), **one plain lever or crank** (get / pop), and a **delivery lip** — a small shelf where the returned piece rests (the return value). No labels, no dials, no screen.
- The performer: **both wrists deep in the opening**, weight on the elbows on the bench edge, lids lowered, mouth slightly open, head tilted as if listening to the mechanism. Two-handed — never Ben.
- On the reference sheet and default in-situ plate, canonical Link performs — brown hair,
goggles on his head, green mechanic jacket, dark trousers, heavy boots, chains clipped at
his belt, exact face and palette — carrying the beacon's full working face. Room renders
may recast to another eligible canonical human; the retired house stand-in is forbidden.
- Deliberately absent: no gears, cogs or belts; no dials, screens, lamps or numerals; no full-size chain; no second machine.

## States & variants
- Internals — hook row + miniature chain (LRU, sheet default); two tiny plate towers side by side with one plate mid-air between them (`two-plate-towers-queue`); a tiny rope-line (rate limiter / queue); tiny bins; fixed hook count for a capacity.
- Controls — 1, 2, or 3 on the front (sheet: slot + lever + lip).
- Delivery lip — empty, or holding one returned piece.
- Panel — off (always, in frame); the removed panel leans on a bench leg.

## Never
- Never a gear, cog, or wheel inside — gears are `gear-nest` / the `gear-machine` setting, which is never on a bench, never touched, and hosts no furniture inside.
- Never a full-size chain or a chain in a hand — full-size chains hang only in the `chain-workshop` under `re-link`.
- Never the machine off the bench, on the floor, or in a wall; never hands outside the opening.
- Never dials, screens, indicator lamps, numerals or a fourth control; never two controls of the same shape.
- Never a basket on the delivery lip — a single piece on the lip is a returned value; a basket is the `minion-basket`.

## Where it lives
- Setting: `workshop-bench` only (reserved for design-course problems).
- Rides under: any human performer (two-handed; Prof. Quest the personality default); fired owners or beacons appear as support around it.
- Implementation props: `bench-slot-lever-lip`, `two-plate-towers-queue`; the miniature chain inside the machine is a setting detail, not a listed prop.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the open machine on a plain neutral studio ground: an oiled
oak workbench with a boxy sage-green enamelled machine, one side panel off and leaning
against a bench leg; miniature hooks, tags, chain, plate towers and rope-line internals;
feed slot, lever and delivery lip. Canonical Link leans on the bench with both wrists deep
in the opening. Panels show three-quarter hero, front, profile, thumbnail, machine alone
and internal variants.
[DETAIL] Bench 180 × 70 cm, top 90 cm, oak (#A87444); housing 70 × 50 × 45 cm, sage
enamel (#6E8B78), brass trim; opening 50 × 36 cm; internals pale pine and brass at one-sixth
scale; Link's brown hair, goggles, green jacket, dark trousers, boots, belt chains, face
and palette stay canonical; face tell — lids lowered, mouth slightly open, head tilted as
if listening to the mechanism, weight on the elbows.
[NEGATIVE] No gears, cogs or belts, no dials, screens or lamps, no text or numerals, no
generic people, anonymous children or adults, grey mannequins, room, full-size chain,
basket, glow, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The workshop bench room with canonical Link: a warm-neutral plaster workshop,
plank floor, one long oiled oak bench mid-depth, key light raking at 45°, deep focus. On
the bench a boxy sage-green machine, side panel off, miniature hook row, tags, chain and
tiny bin inside; feed slot, lever and delivery lip in front. Link, exact brown hair,
goggles, green jacket, dark trousers, boots, belt chains, face and palette, leans on the
bench with both wrists deep in the opening, head tilted, lids lowered, mouth slightly open.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No generic or anonymous person, no gears, no text, numerals, dials or screens,
no full-size chain, no second light, no glow, no extra props.
```

## For the room author
- Reference: `setting: workshop-bench` · `[BEACON:open-machine performed by <HUMAN>]` · `props: [bench-slot-lever-lip]` (+ `two-plate-towers-queue` for a queue from two stacks); name the internals in the spec.
- Paste block (verbatim, begins the `[BEACON]` block): `a workshop bench with a machine on it, panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside; both wrists deep in the opening; no gears`
- Then one mid-action clause (which internal is being worked, what rests on the delivery lip) and the face tell: lids lowered, mouth slightly open, head tilted as if listening, weight on the elbows.
