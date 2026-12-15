# Feed slot, lever and delivery lip — `bench-slot-lever-lip`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The few simple controls on the front of the machine being built: a slot to put things in, one lever to get things out, and a little ledge where the thing comes out.

## What it means in a room
- **Stable meaning:** the public API as the machine's few controls; internals as structures — the machine's front carries one control per public method: a feed slot or hopper (put / add), one plain lever or crank (get / pop), a delivery lip where the returned piece rests (the return value) — at most three, each a different shape, no dials; the open panel beside them shows the miniature hooks / plate tower / rope-line / chain that serve them, with a visibly fixed number of hooks or slots when the design has a capacity.
- **What the student infers:** the class skeleton — `put()`, `get()`; `capacity` = the fixed hook count (`if len(d) > cap: evict`).
- **Reads at thumbnail by:** a boxy bench-top machine whose front face shows at most three unlike shapes — a dark rectangular slot, one stick lever, one shallow shelf — beside an open side panel; count the controls, count the hooks.

## Canonical look — the spec every render must match
- **The housing:** the `workshop-bench` machine itself — a boxy sheet-metal cabinet on the bench, cream enamel `#E8DCC3` with rounded corners, 60 cm wide × 40 cm deep × 50 cm tall, standing on four rubber feet; its side panel is off, leaning against the bench, the opening showing the miniature internals within the performer's wrist reach.
- **Feed slot (put / add):** one horizontal letterbox slot 12 × 2 cm in the upper part of the front face, with a small brass `#B08D3C` lip beneath it, dark interior; one piece of the machine's data kind (a parcel, a tag, a plate, a tile) may be half-in.
- **Lever (get / pop):** one plain 15 cm black ball-ended handle `#1E1E1E` on a chrome pivot at the front face's mid-height, standing upright at rest, pulled forward toward the performer when `get` is the instant. A crank (a short crank handle with the same black grip) may replace the lever when the design's read is a turn, never both.
- **Delivery lip (return value):** one shallow protruding brass `#B08D3C` tray 14 cm wide × 8 cm deep with a 1 cm raised edge at the foot of the front face; it holds EXACTLY one piece when a value has been returned and is bare otherwise.
- **Count and shape law:** at most three controls, each a different silhouette (rectangle-hole, stick, shelf); a design with only `put`/`get` shows two; no dials, no gauges, no buttons, no lights, no labels.
- **Capacity:** when the design has a capacity, the open panel shows a visibly fixed number of hooks or slots (2–4, canon choice 3) — a miniature hook row, or the posts of a miniature rope-line — and the count is the capacity; no spare hooks. Never a troughed belt (a k-window over a stream is `stream-k-trough`, not a capacity).
- **Internals (under `open-machine`):** miniature hooks with numbered tags, a miniature plate tower, a miniature rope-line with ≤4 tiny data-people, a miniature bin, a miniature chain for a cache's list — never gears; internals in pewter `#8E8F93` and pale wood `#D8C39A`, brass fittings `#B08D3C`.
- **Scale:** the bench top at the performer's hip; the machine's top at chest height; controls are finger-and-hand scale.

## States & variants
- `two-controls` — feed slot + lever only (a put/get design).
- `three-controls` — feed slot + lever + delivery lip (a design that returns a value).
- `lip-bare` vs `lip-holding` — delivery lip empty, or resting exactly one returned piece.
- `capacity-shown` — the open panel's miniature hook row with a fixed count of 3 hooks, all hung, one tag mid-move (the evict instant); `no-capacity` — a hook row with hooks to spare is never drawn, the internals simply have no fixed count.
- `crank` — the lever replaced by a short crank handle (one or the other, never both).

## Never
- Never gears inside or on the machine (`gear-nest` / `gear-machine` — the recursion room); the design machine shows miniature structure furniture only.
- Never dials, gauges, buttons, screens or blinking lights; never more than three controls; never two controls of the same shape.
- Never a basket at the lip (`minion-basket` is a returned subproblem value) and never a row of pieces on the lip — a collection assembling is `output-bench`; the lip holds one piece.
- Never a full-size chain or a chain in a hand — the miniature chain lives inside the panel only (`chain-workshop` owns full-size chains).
- Never a hook row with spare hooks when capacity is the point; never a free-standing pegboard (that is `key-cabinet`).
- Never the lever on a wall or the slot in a wall — a wall parcel slot is `conveyor-slot`; this slot is in the machine's own face.

## Where it lives
Setting `workshop-bench` (design / system) only, under the `open-machine` beacon (performer any human, Prof. Quest the default), with the performer's wrists inside the panel. Sibling props inside the same machine: `two-plate-towers-queue`, the miniature chain (`open-machine` kit), `cross-empty-slot` (a bare miniature hook). Anchors every design-course problem.
- Density: free (part of the open-machine kit).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the machine-front controls on a plain neutral studio ground: (1) three-quarter hero — a boxy cream-enamel bench-top machine, side panel off and leaning beside it, front face carrying one letterbox feed slot with a small brass lip high up, one upright black ball-ended lever at mid-height, one shallow brass delivery lip at the foot; inside the open panel a miniature hook row of exactly three hooks; (2) front view; (3) profile view; (4) a 200-px thumbnail crop; (5) a strip of states — two controls, three controls, lip bare, lip holding one small parcel, lever swapped for a crank.
[DETAIL] Cabinet 60 × 40 × 50 cm, cream enamel #E8DCC3, rounded corners, four rubber feet. Slot 12 × 2 cm with a brass #B08D3C lip, dark interior. Lever a 15 cm black #1E1E1E ball-ended handle on a chrome pivot. Delivery lip brass #B08D3C, 14 × 8 cm, 1 cm raised edge. Miniature hooks brass #B08D3C, internals pewter #8E8F93 and pale wood #D8C39A. Bench-top scale: machine top at a chibi's chest.
[NEGATIVE] No text, no dials, gauges, buttons or lights, no gears, no characters, no room, no basket, no full-size chain, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The workshop bench room, empty of characters, key light raking from beside and above the doorway. On the heavy beech workbench at hip height: the cream-enamel machine, side panel off and leaning against the bench leg, its front showing the letterbox feed slot with one small parcel half-in, the black ball-ended lever upright, the brass delivery lip holding exactly one returned parcel; through the open panel a miniature row of exactly three brass hooks hung with tiny numbered tags and a miniature chain beside them. A few hand tools lie on the far end of the bench; warm-neutral walls; nothing else salient (≤ 7 elements).
[DETAIL] Cabinet #E8DCC3, black lever #1E1E1E, brass lip and hooks #B08D3C, pewter internals #8E8F93; one piece on the lip, three hooks and no spare.
[NEGATIVE] No characters, no text, no gears, no dials, no basket, no full-size chain, no second light source.
```

## For the room author
- Spec: `setting: workshop-bench`, `anchor: open-machine` (`performer: <human>`), `props: [bench-slot-lever-lip: <which controls are drawn, which the hands are at, what rests on the lip, the fixed hook count if capacity>]`.
- `[BEACON:open-machine performed by <HUMAN>]` paste block verbatim: "a workshop bench with a machine on it, panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside; both wrists deep in the opening; no gears" — then `[MODIFIERS]`: "bench-slot-lever-lip: letterbox feed slot, one walnut-knobbed lever, a delivery lip holding one returned piece; three miniature hooks inside = capacity".
