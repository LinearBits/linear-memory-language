# Wrist-cord snap-hook — `carabiner-saved-next`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A small metal clip on a cord around the worker's wrist, clipped to the chain link just past the one being worked on, so the rest of the chain doesn't fall when that link is undone.

## What it means in a room
- **Stable meaning:** save `next` before rewiring. A plain snap-hook on a short wrist cord clipped to the link just AHEAD of the live link, so the rest of the chain hangs from the performer's wrist when the live link is unclipped; the wrist cord is the tell — dull metal, no colour call-out, one clip; never in a doubly-clipped chain room, never on a board, never across a branch mouth.
- **What the student infers:** `nxt = curr.next; curr.next = prev` — hold `next` in a temporary or lose the rest of the list
- **Reads at thumbnail by:** a short cord running from a wrist to the chain, one link beyond the hands, with a small clip at its end; the chain below that link hanging from the cord, not from the link above it.

## Canonical look — the spec every render must match
- The snap-hook: the same plain 6 cm dull-iron spring-gate snap-clip (#5A5A5A) that joins every link in the setting — no locking sleeve, no stamping, no colour. **The wrist cord is the whole tell**: this clip is identical to the link clips and is told apart only by the cord running from it to a wrist.
- The cord: a natural cord (#C9B48A), 6 mm thick, 25 cm — one end round the performer's wrist, the other tied through the clip's eye with a plain knot.
- Where it clips: onto the link immediately AHEAD of the live link — the next link DOWN the chain from the one the hands hold. When the live link's own down-clip is opened, the tail below hangs from this clip (and so from the wrist cord), never from the link above.
- The chain: ordinary `chain-workshop` links — dull iron (#5A5A5A) ovals 8 × 5 cm, 1 cm wire, singly clipped, each joined to its next by one 6 cm dull-iron snap-clip.
- Exactly one snap-hook, one cord, one wrist; the other hand is on the live link.
- Deliberately absent: no second clip, no board, no bright colour, no tag on the clip, no chain across a branch or doorway.

## States & variants
- `clipped-ahead` — clip on the link ahead, the live link still clipped (the instant before the unclip).
- `holding-the-tail` — the live link unclipped, the rest of the chain hanging from the wrist cord (the freeze that proves the save).
- Sheet state: the snap-hook and cord alone, gate closed, and gate open.

## Never
- Never in a doubly-clipped chain room (two clips per link = `node.prev` exists; the save is unnecessary and the prop is cut).
- Never clipped to the link above the live link, never to the live link itself, never to a ring.
- Never the `dummy-ring` (large, round, at the head, on the ceiling hook, no cord) — this is small, on a cord, at the wrist, one link ahead of the hands.
- Never a tuple lashing (`lashed-pair` = two unlike objects on a slack cord off a hook) — this cord runs wrist-to-clip and lashes nothing.
- Never a brass hook or key (`booking-board`), never a coloured carabiner, never on a pegboard (`key-cabinet`).
- Never on a board, never across a branch mouth (`barrier`), never outside `chain-workshop`.
- Density: free (one of the chain's own clips, plus a cord).

## Where it lives
- Setting: `chain-workshop` only.
- Rides under `re-link` (reversal) — in the performer's hand; it is the performer's free wrist that carries the cord.
- Attaches with: `dummy-ring` (may share a chain), `list-link-size-sorted` (the links it holds may be size-graded).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a plain snap-hook on a short wrist cord, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, a 200-px thumbnail crop, and a state strip — (a) the clip with its gate closed on the cord loop; (b) gate open; (c) the clip fastened to one dull-iron oval link of a short hanging chain, the cord hanging slack to one side, the link ABOVE it having its own down-clip open so the tail hangs from the cord.
[DETAIL] Snap-clip 6 cm, dull iron #5A5A5A, spring gate, no markings — identical to the clips joining the links. Cord natural #C9B48A, 6 mm, 25 cm, knotted through the clip's eye. Links dull iron #5A5A5A, 8 × 5 cm ovals, 1 cm wire, each joined to its next by one 6 cm snap-clip.
[NEGATIVE] No text, no characters, no hand or wrist (cord loop shown empty), no room, no colour on the clip, no second clip, no board, no glow, no extra props.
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
[SUBJECT] On the chain nearest the door-side key light, one link at chest height has its down-clip hanging open — unclipped from the link below it — and the tail below hangs instead from a snap-hook fastened to that next link, its natural wrist-cord loop hanging slack toward the camera, as if a wrist had just left it. The other chains hang whole.
[DETAIL] Clip 6 cm dull iron #5A5A5A, identical to the link clips; cord #C9B48A 25 cm; links #5A5A5A 8 × 5 cm; hooks #5A5A5A on iron drop rods. Calm: chains, the open clip, cord, floor, walls — at most seven salient elements.
[NEGATIVE] No people, no colour on the clip, no second clip, no chain across an opening, no glow, no numerals.
```

## For the room author
- Reference: `props: [carabiner-saved-next: the wrist-cord snap-hook on the link ahead of the live link]`. In `[MODIFIERS]`: "a dull snap-hook on a short cord from the performer's wrist clipped to the link just ahead of the live link; the chain's tail hangs from the wrist". Only in singly-clipped chain rooms.
- No §3.6 paste block (props carry none); the beacon it rides under is: `[BEACON:re-link performed by <HUMAN>] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them`.
