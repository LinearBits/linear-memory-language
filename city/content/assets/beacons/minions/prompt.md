# Minions — `minions`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
One person with up to three little half-size copies of themselves, each copy busy on its own piece of the same job while the big one waits with open hands to put the pieces together.

## What it means in a room
- **Stable meaning:** Divide and conquer: subproblems return partial results.
- **What the student infers:** split the input, recurse on the halves, combine on the way back (merge sort, quick sort, D&C maxima).
- **Reads at thumbnail by:** silhouette alone (class S) — one full-size figure, arms out palms up, with one to three half-height copies of the same silhouette on the floor around it, head-tops at its waist, none overlapping. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A performed beacon: any cast human is the **main human**; the minions are that same human **shrunk uniformly** — same costume colours, same hair, same beard or glasses, same face features at small scale.
- **Main human:** full canon size, canon chibi proportions (4 head-heights tall), **arms out at waist height, palms up, ready to combine**, weight centred, standing.
- **Minions:** **at most 3 visible**, one generation (no minions of minions); each the main human shrunk uniformly to **half height**, **the top of its head level with the main human's waist** (belt line); canon head-to-body proportion kept — never a big head, long arms or any body beacon; standing **on the floor**, each on its own ground footprint, **never overlapping the main human's silhouette** (a clear gap of at least one minion-width from the main human and from each other); each busy on its own part of the same job (hands on its own half of the data).
- **Faces:** **only one minion at a time shows its face**; every working minion is seen from behind or head down. Main human — receiving combiner: brows lifted, lips parted, chin level, palms up. Minions (working): heads down, brows level, lips pressed, eyes on their own half, hands busy — the main human's features at small scale, never the main human's expression.
- **Merge instant (variant):** the main human holds two fronts at chest height — two held items, eyes on the smaller, lips pressed, brows level, the chosen hand already lowering (the two-fronts comparison; spec notes "appraisal instant").
- **Data footprint:** the job is one continuous thing split among them — one continuous long table (canon choice: plain pale-wood table #D8C3A0, 180 × 70 cm) or one run, each minion at its own part; the combined result forms between the main human's open hands.
- **Reference-sheet cast (canon choice):** Tya in her canonical pink hoodie, white T tee, black trousers, pink sneakers, high ponytail, face, and palette; every minion is the same canonical Tya shrunk uniformly. Room renders may recast the beacon to another canonical human, but never to a house stand-in.
- **Deliberately absent:** no second cast member, no baskets unless `minion-basket` fires, no seam in the table, no readable text.

## States & variants
- **Count:** one, two or three minions (canon sheet: two — one working seen from behind, one head down in profile).
- **Main human face:** receiving combiner (canon) · the two-fronts comparison at the merge instant (items at chest height, chosen hand lowering).
- **Paired:** one minion returning as `minion-basket` (basket out in both hands, laughing) — then that is the one minion whose face shows.

## Never
- Never a minion with a big head (`big-head`) — minions keep canon proportions at half height; and never a big head on the main human while minions are in frame; beacons never mix.
- Never a minion wearing long arms (`long-arms`) or any other body beacon.
- Never a second cast member as a minion — a minion is the main human shrunk, nothing else; never a data-person in grey coveralls.
- Never more than three minions, never a second generation, never a minion overlapping the main human's silhouette, never a minion off the floor.
- Never two minions showing their faces; never the main human laughing (only the returning minion laughs; the main human's lips are parted, not laughing).
- Never two visibly different tables butted with a seam — that is `family-table`; the D&C table is one continuous table.
- Never the main human's hands on the data while palms-up (the combine is the receiving pose, the minions do the work).
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `pantry-run` (a long table at the light end of the bin run; the array split in halves), `chain-workshop` (merge-sort on lists — the `re-link` merge pairs with it only as the spec names), `detective-corkboard` (D&C over point sets), any setting whose data splits in halves.
- Rides as: anchor (paradigm rung); pairs with `minion-basket` (the call and its return).
- Props: none attach; `output-bench` may hold the combined result; `under-arm-temp` never in frame with it.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: canonical Tya in her pink
hoodie, white T tee, black trousers, pink sneakers and high ponytail — the main human
full-size, arms out at waist height palms up; exactly three uniformly shrunk Tya copies
(same costume, hair, face and palette), head-tops at the main human's waist, on the floor,
not overlapping. One copy is seen from behind and one head down in profile, each busy on its
own end of one continuous plain table. Panels: three-quarter view, front view, profile
view, a 200-px thumbnail crop, and a strip of three states (one, two, three minions).
[DETAIL] Main human canon chibi proportions, brows lifted, lips parted, chin level, weight
centred. Minions exactly half height, canon head-to-body proportion, identical colours,
heads down, brows level, lips pressed, hands busy; only one minion may show its face. Clear
floor gap between every figure.
[NEGATIVE] No text beyond Tya's canonical shirt letter, no generic people, no anonymous
children or adults, no grey mannequins, no big head or long arms on any figure, no second
generation of copies, no basket, no seam in the table, no room, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry: a long plain table at the light end of a run of identical
unnumbered bins; plain jars of graded sizes lie unsorted along the table.
[BEACON:minions performed by Tya] Canonical Tya at the table's centre, full-size, arms out
at waist height palms up; three uniformly shrunk Tya copies with the same pink hoodie,
white T tee, black trousers, pink sneakers, high ponytail, face and palette, head-tops at
the main Tya's waist, on the floor, not overlapping, each at its own part of the table,
heads down and hands on their own jars. Main Tya: brows lifted, lips parted, chin level.
Only one minion's face visible.
[TONE] Warm triumph, golden key light from the doorway; room otherwise quiet; at most
seven salient elements. No text, no basket, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:minions performed by <HUMAN>]` — then the paste block verbatim, one action clause (which halves are out, which has come back), the face tell, and in `[TONE]`: "Only the returning minion laughs; the working minion's face is hidden; the main human's lips are parted, not laughing."
- Paste block (verbatim): `the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping`
- State the minion count in the spec; add `minion-basket` as the paired return when a half has come back.
