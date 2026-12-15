# Size-graded links — `list-link-size-sorted`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Chain links that come in different sizes — a bigger link means a bigger number — so a sorted chain grows from small links at the top to big links at the bottom.

## What it means in a room
- **Stable meaning:** list values; sorted lists; merge by the smaller head. Links differ in SIZE (bigger link = greater value); a sorted list is a chain graded small-to-large down its length; at the merge instant two chain heads are held side by side and the smaller is being clipped on (`re-link`'s appraisal instant).
- **What the student infers:** `if a.val < b.val: take a` — compare heads, clip the smaller, advance that pointer
- **Reads at thumbnail by:** a hanging chain whose links visibly widen step by step from top to bottom (sorted), or a chain of plainly mixed widths (unsorted); two chain ends held level side by side, one link clearly smaller (merge).

## Canonical look — the spec every render must match
- Four link sizes, graded up from the setting's 8 × 5 cm base link: S 8 × 5 cm, M 11 × 7 cm, L 14 × 9 cm, XL 17 × 11 cm, wire 1 / 1.3 / 1.6 / 1.9 cm — each step plainly bigger than the last at thumbnail.
- Material: all links dull iron (#5A5A5A), matte, lightly worn — the setting's own metal; no colour, no stamp, no numeral — size alone is the value.
- Clipping: each link joined to its next by one 6 cm dull-iron snap-clip (singly linked) — both ways only when the spec declares a doubly linked list; chains hang straight from plain 6 cm dull-iron hooks (#5A5A5A) on iron drop rods.
- Sorted chain: graded small at the hook to large at the bottom, monotone, no repeat of a smaller size below a larger one; 4–7 links (a sorted run may exceed four items because its ORDER is the point).
- Unsorted chain: sizes mixed, with at least one large link above a small one.
- Merge instant: two chain heads (the first links of two sorted chains) held side by side at the same height; the smaller head is the one being clipped onto the growing chain; the growing chain below is already graded.
- Null end: the last link's clip hanging open (emptiness law) — no cap, no stopper.

## States & variants
- `sorted` — small-to-large down the chain.
- `unsorted` — mixed sizes.
- `merge-instant` — two heads side by side, smaller being clipped on.
- `doubly` — same grading with two clips per link, only when the spec declares it.

## Never
- Never a numeral or tag on a link for the value — size IS the value; numerals are capped at four and only when values must be read, and then they ride a tag, not the link.
- Never the `dummy-ring` (round, oversized, different dull metal, at the head, no value) mistaken for an XL link — the ring is round and pewter; links are steel ovals.
- Never saucers graded inside a plate tower or a rack of size-graded objects (rejected) — size grading for a list lives on the chain alone.
- Never a height lineup of data-people for list values (`height-lineup` is arrays/comparison chains of people).
- Never outside `chain-workshop`; never full-size in `workshop-bench` (its chain is miniature, ungraded).
- Never a sentinel object at the chain's end; never a chain across a branch mouth (`barrier`).
- Density: free (the DATA group, §6).

## Where it lives
- Setting: `chain-workshop` only.
- Rides under `re-link` (merge = the appraisal instant; reversal = the clips turned the other way behind the hands).
- Attaches with: `dummy-ring` (the merged chain grows from an empty starter ring), `carabiner-saved-next` (reversal of a graded chain).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the four link sizes and a graded chain, alone on a plain warm-grey studio ground: the four sizes S, M, L, XL lying flat in a row, small to large; a short chain of six links hanging from a plain ceiling hook, graded small at the top to large at the bottom, in three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. A state strip: (a) the same chain with sizes mixed; (b) two short graded chains hanging side by side with their top links level, one clearly smaller than the other.
[DETAIL] Links dull iron #5A5A5A ovals: 8 × 5, 11 × 7, 14 × 9, 17 × 11 cm; wire 1–1.9 cm; each joined to its next by one 6 cm dull-iron snap-clip; the last clip hanging open. Hook 6 cm dull iron #5A5A5A on an iron drop rod. No markings of any kind.
[NEGATIVE] No text, no numerals, no tags, no characters, no hands, no room, no colour on links, no round ring, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A chain workshop: warm grey plaster walls, sealed concrete floor, exposed dark timber joists, full-size dull-iron chains hanging straight from plain iron hooks on drop rods; no bench; empty, no characters.
[SUBJECT] Two chains hang side by side nearest the door-side key light, each graded small at the hook to large at the floor; between them a third, shorter chain hangs from an empty hook with only its first two small links — the merged chain beginning. Every last link's clip hangs open at the bottom. The raking light runs down the widening ovals.
[DETAIL] Links #5A5A5A in four graded sizes 8 × 5 to 17 × 11 cm, joined by 6 cm dull-iron snap-clips; hooks #5A5A5A on iron drop rods. Calm: three chains, hooks, floor, walls — at most seven salient elements.
[NEGATIVE] No people, no numerals or tags on links, no round ring, no chain in a hand, no glow, no chain across an opening.
```

## For the room author
- Reference: `props: [list-link-size-sorted: two sorted chains, heads held level, the smaller being clipped on]` (or `…the working chain graded small-to-large`). In `[MODIFIERS]`/`[DATA]`: "chain links differ in size — larger = greater; the chain graded small-to-large down its length; at the merge instant two heads held side by side, the smaller being clipped on".
- No §3.6 paste block (props carry none); the beacon it rides under is: `[BEACON:re-link performed by <HUMAN>] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them`.
