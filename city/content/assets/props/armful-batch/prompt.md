# Armful batch — `armful-batch`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Instead of taking one parcel at a time, a person scoops up a whole armful at once, with the next armful waiting in a separate bunch behind.

## What it means in a room
- **Stable meaning:** batch / chunk processing vs one at a time — the performer lifting an ARMFUL of parcels or items off the slot or counter at once, the next armful massed behind with a visible gap between groups; one-at-a-time rooms show a single item in hand and the rest still in line; for chunked processing in stream, queue and design rooms only — a BFS level is always Gigabyte's ring, never an armful.
- **What the student infers:** `while q: for _ in range(len(q)): …` — a chunk consumed per outer iteration.
- **Reads at thumbnail by:** a figure hugging a bundle of 3–4 boxes against the chest with both arms, a second tight cluster of boxes waiting on the surface behind, a clear bare gap of surface between the two clusters.

## Canonical look — the spec every render must match
- **The armful:** 3–4 plain kraft parcels `#C59A66` — the `conveyor-slot` canon: 25 cm cubes, closed, edges softly rounded, no tape strip, no string, no labels, no stamps; hugged against the performer's chest and belly by BOTH arms, elbows out, chin over the top box, the bundle as wide as the shoulders — lifted clear of the surface by a hand's width.
- **The next batch:** 3–4 more parcels massed tightly together on the counter, belt or bench top behind the performer's hands — touching each other — with a bare gap of at least one parcel-width of surface between the lifted group and the waiting group; further parcels (if any) in the slot or line beyond, also grouped.
- **The surface:** the conveyor belt's end or counter (`conveyor-slot`), the serving counter of the `ticket-hallway` (parcels stand in for the served batch), or the `workshop-bench` top beside the machine.
- **The performer:** canon chibi proportions and costume, knees slightly bent, weight back under the load, eyes forward over the bundle; no basket, no tray, no bag — arms only.
- **Contrast state:** a one-at-a-time room shows ONE parcel in one hand and the rest still in a single continuous line with no gaps.
- **Ticket-hallway form:** data-people are never lifted — the armful is always parcels or the room's objects; the rope-line itself stays.
- **Scale:** each parcel a chibi-head size; an armful spans the performer's shoulder width.

## States & variants
- `armful-lifted` — 3–4 parcels hugged and lifted, next group massed behind a gap.
- `one-at-a-time` — one parcel in one hand, the rest in an unbroken line (the contrast).
- `conveyor` / `counter` / `bench` — the same staging on the three surfaces.

## Never
- Never in a BFS room — a level is always Gigabyte's ring, never an armful; never in a graph, maze or tree room.
- Never a basket, tray, bag or box carrying the armful (`minion-basket` is a returned value; a tray is `output-bench`); arms only.
- Never a graded row of parcels with a gap where one stood (`greedy-grab`); the gap here lies BETWEEN two massed groups, not inside a row.
- Never lifting data-people in the ticket hallway; never `long-arms` reaching across the groups.
- Never string, cord or a tape cross on the parcels (cord is the tuple's `lashed-pair`), never labels, stamps or numerals.
- Never two performers carrying, never the bundle set down on a second surface (that becomes `output-bench`).

## Where it lives
Settings `conveyor-slot`, `ticket-hallway`, `workshop-bench` (stream, queue and design rooms only); rides under the room's anchor — Gigabyte is excluded (his ring is the level), so typically an owner-free room with a human performer, `open-machine`, or `stream-k-trough`. Related props: `output-bench` (where processed parcels land), `peek-flap`, `stream-k-trough`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the armful-batch staging on a plain neutral studio ground. Canonical H, matched exactly to the supplied H character reference: (1) three-quarter hero — H at the end of a short plain counter, hugging four kraft parcels against the chest with both arms, elbows out, chin lifted clear of the bundle, brows level, lips closed, the bundle lifted a hand's width clear of the counter; behind H's hands a second tight cluster of three parcels touching each other, and between the lifted group and the waiting group a bare stretch of counter at least one parcel wide; (2) front view; (3) profile view showing the bundle's depth against the chest and the gap on the counter; (4) a 200-px thumbnail crop; (5) a strip of states — armful lifted, and the one-at-a-time contrast: one parcel in one hand, five more in an unbroken touching line.
[DETAIL] Parcels kraft #C59A66, 25 cm cubes, closed, no tape, no string; counter plain pale wood #D9C1A0 at hip height; H remains on-model.
[NEGATIVE] No text, no labels or stamps, no generic character, no mannequin, no room, no basket, tray or bag, no string on parcels, no graded row, no glow as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The conveyor room with canonical H, key light raking from beside and above the doorway. A flat belt runs from a rubber-flapped wall slot to a plain counter at its end; at the counter H, matched exactly to the supplied H character reference, hugs four kraft parcels against the chest with both arms, lifted a hand's width clear, chin above the bundle, brows level, lips closed; behind H's hands a second tight cluster of three parcels touching, a bare parcel-width of counter between the groups; two more parcels grouped on the belt beyond. A plain rug near the door; warm-neutral walls; nothing else salient (≤ 7 elements).
[DETAIL] Parcels 25 cm kraft #C59A66, no tape, no string; counter #D9C1A0; H remains on-model; the prop carries no beacon face — the room's fired beacon supplies the performer's expression.
[NEGATIVE] No generic character, no mannequin, no text, no basket or tray, no graded row, no lifted data-people, no second light.
```

## For the room author
- Spec: `props: [armful-batch: <performer> lifting <n> parcels off the <counter|belt|bench> at once, the next <n> massed behind a bare gap]`; `notes:` "chunk per outer iteration — not a BFS level".
- Prompt `[MODIFIERS]` line: "armful-batch: an armful of kraft parcels hugged against the chest with both arms, lifted clear, the next batch massed behind with a bare gap between groups, no basket".
- No beacon paste block; density free (performer + data). Never cast Gigabyte as the lifter.
