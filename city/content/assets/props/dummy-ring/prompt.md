# Dummy ring — `dummy-ring`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A big plain metal ring hung between the ceiling hook and the first real link of a chain, holding nothing itself.

## What it means in a room
- **Stable meaning:** a dummy head node. Ordinary chains hang straight from plain ceiling hooks; a dummy head is a blank starter ring — oversized, plain, unmarked, of a different dull metal — between the hook and the first real link, carrying nothing (never a tag, tile or value); the performer's hands stay on the live link below it; in a merge the growing chain is clipped link by link onto an empty starter ring.
- **What the student infers:** `dummy = Node(); dummy.next = head; … return dummy.next` — no special case at the front
- **Reads at thumbnail by:** one round ring, twice the width of the oval links below it, sitting at the very top of a hanging chain directly under the ceiling hook — a "bead" at the head that is not a link.

## Canonical look — the spec every render must match
- Shape: a perfect round ring (torus), 14 cm outer diameter (the `chain-workshop` sheet's figure), 2 cm stock — visibly oversized beside the 8 × 5 cm oval links and round where they are oval.
- Material: pewter grey, matte (#8C8C8C), visibly a different dull metal from the ordinary chain links, which are dull iron (#5A5A5A) ovals 8 cm long × 5 cm wide, 1 cm wire.
- Position: hangs directly on the plain hook (dull iron #5A5A5A, 6 cm, on its iron drop rod, the hook at about 185 cm), the first real link clipped into the ring's bottom by the chain's own 6 cm dull-iron snap-clip; the ring hangs plumb at the top of a full-size workshop chain.
- Blank: no stamp, no numeral, no tag, no tile, no cord, no value of any kind on or in it; one ring per chain; one chain-head per room carries it.
- Merge form: an empty starter ring on its hook with the growing chain's first links already clipped into it, the rest of the chain growing below link by link.
- Deliberately absent: no second ring, no chain around a branch, no ring in a hand, no colour.

## States & variants
- `with-chain` — ring on the hook, a full chain hanging from it (the default).
- `merge-starter` — ring on the hook with only one or two links clipped on so far, the growing merged chain.
- `bare-ring` — ring on the hook with nothing yet clipped (the instant before the first clip; room-only, rarely).

## Never
- Never carries a tag, tile, pouch, numeral or value — a ring with a value is a node, not a dummy.
- Never sized or shaded like a link (`list-link-size-sorted` — link size is the value; the ring is not a value).
- Never the wrist-cord snap-hook (`carabiner-saved-next`) — that is small, clipped to a link AHEAD of the live link, on a cord at the wrist; the dummy ring is large, at the head, on the ceiling hook, no cord.
- Never a bare hook (`bare-hook` = map miss) — the ring hangs ON the hook, the hook is never bare when the ring is present.
- Never outside `chain-workshop` full-size; never in the miniature machine chain of `workshop-bench`; never across a branch mouth (`barrier`).
- Never a glow, never a colour call-out, never two rings on one chain.
- Density: free (part of the chain the setting already hangs).

## Where it lives
- Setting: `chain-workshop` only.
- Rides under `re-link` (any human performing the welding or reversal, hands on the live link below the ring).
- Attaches with: `carabiner-saved-next` (the wrist-cord snap-hook on the same chain during reversal), `list-link-size-sorted` (the links below it graded by size in a merge).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a dummy ring at the head of a short hanging chain, alone on a plain warm-grey studio ground: three-quarter view, straight-on front view, side profile, and a 200-px thumbnail crop. A plain iron hook on its drop rod holds one oversized round ring of pewter; four ordinary dull-iron oval links hang from the ring's bottom, each joined by one small snap-clip. A state strip shows the merge form: the same ring on its hook with only two links clipped on.
[DETAIL] Ring 14 cm outer diameter, 2 cm round stock, matte pewter #8C8C8C, perfectly plain. Links 8 × 5 cm ovals, 1 cm wire, dull iron #5A5A5A, each joined to the next by one 6 cm dull-iron snap-clip. Hook 6 cm dull iron #5A5A5A on a 1.5 cm iron drop rod. The ring is round where the links are oval and visibly wider.
[NEGATIVE] No text, no numerals, no tag or tile on the ring, no characters, no hands, no room, no cord, no second ring, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A chain workshop: warm grey plaster walls, a sealed concrete floor, exposed dark timber joists, and three full-size dull-iron chains hanging straight from plain iron hooks on drop rods; no bench; empty, no characters.
[SUBJECT] One chain, nearest the door-side key light, hangs not from its hook directly but from an oversized round pewter ring seated on the hook, its first dull-iron oval link clipped into the ring's bottom; the other chains hang from their hooks straight into their first link. The light rakes the ring's paler pewter against the dull iron below.
[DETAIL] Ring #8C8C8C, 14 cm; links #5A5A5A 8 × 5 cm with 6 cm snap-clips; hooks #5A5A5A on iron drop rods. Calm: chains, ring, hooks, floor, walls — at most seven salient elements.
[NEGATIVE] No people, no tags on the ring, no chain in a hand, no chain across an opening, no glow, no numerals.
```

## For the room author
- Reference: `props: [dummy-ring: the oversized pewter ring between the ceiling hook and the first link of the working chain]`. In `[MODIFIERS]`: "the working chain hangs from an oversized blank round ring of dull dark metal under its hook, carrying nothing; the performer's hands on the live link below it".
- No §3.6 paste block (props carry none); the beacon it rides under is: `[BEACON:re-link performed by <HUMAN>] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them`.
