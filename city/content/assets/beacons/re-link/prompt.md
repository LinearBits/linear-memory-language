# Re-link — `re-link`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Metal chains hang from the ceiling, every link clipped to the next one, and a person stands under them with both hands on one single link, unclipping it and clipping it somewhere else.

## What it means in a room
- **Stable meaning:** Linked-list surgery: pointer rewiring.
- **What the student infers:** `prev, curr, nxt` — re-point one link at a time; merge by taking the smaller head.
- **Reads at thumbnail by:** its setting (D-class) — the silhouette of chains hanging from a ceiling with a body under them and both hands raised to one link. Grayscale and profile: the vertical chain lines, the gap at the live link, the two raised arms.

## Canonical look — the spec every render must match
- **The chains.** Full-size workshop chains hanging straight down from plain ceiling hooks. Ceiling height 2.4 m; hooks are plain open J-hooks of the same dull iron as the chain, screwed into a beam. Each chain runs 1.4–1.8 m and ends at about the performer's knee.
- **The link.** Palm-sized: 8 cm long × 5 cm wide, oval, round section 1 cm thick. Dull iron, matte gunmetal grey **#6E6E73**, no rust, no polish, no paint. (canon choice)
- **The clip.** Every link is joined to its neighbour by one small spring-gate clip (a plain carabiner-style snap clip, 4 cm, same dull iron), **pointing one way — down the chain toward the next link**. One clip per link = singly linked. Two clips per link (one up, one down) only when the spec declares a doubly linked list.
- **The null end.** The last link's clip hangs open and empty — a bare open gate, lit like its neighbours, nothing dangling from it.
- **Link SIZE is the value.** When a spec stages values, links grow or shrink (5 cm to 12 cm long); a sorted list is a chain graded small-to-large down its length. Default sheet: links all one size.
- **The performer.** Canonical Link by default, exact goggles, green jacket, face, costume and palette from his supplied character sheet; room specs may recast to another canonical human for variety. The performer stands under the chains, **both hands on ONE live link** at chest height — one hand holding the link, the other working its clip. Face: live-link calm — brows level, lids relaxed, closed-mouth smile, steady hands, unhurried shoulders, weight even on both feet. At the merge instant two chain heads are held side by side and the smaller is being clipped on (appraisal face: eyes flicking between the two, lips pressed).
- **Count in frame.** 2 chains for a merge, 1 chain for a reversal; never more than 3.
- **Where it sits.** Chains hang from the ceiling only. Nothing on the floor under them. Bench and wall plain.
- **Deliberately absent.** No text, no tags on links, no colour on links, no rust, no hooks other than ceiling hooks, no pegboard, no chain in a hand anywhere except the live link being re-clipped under the hanging chain.

## States & variants
- **singly** — one clip per link, all clips pointing down the chain (default).
- **doubly** — two clips per link, one up and one down; only when the spec declares a doubly linked list.
- **merge instant** — two chain heads held side by side at chest height, the smaller link being clipped onto a growing chain (or onto an empty `dummy-ring` starter ring).
- **reversal instant** — one chain; clips on links already passed point the other way (back up the chain) behind the hands; the live link's clip mid-swap; a `carabiner-saved-next` wrist-cord snap-hook on the link ahead of the live link.
- **graded (sorted list)** — links graded small-to-large down the chain.

## Never
- Never chains anywhere but hanging from the chain-workshop ceiling — never across a branch mouth or doorway (that is `barrier`, a striped bar or sawhorse), never carried, never on a bench, never coiled on a floor.
- Never a full-size chain in any other room; the only chain outside the workshop is the miniature one inside the `open-machine` panel.
- Never confuse with the reversal modifier alone: the modifier is a whole row turned about; `re-link` is the hands on the live link. A reversed list shows both.
- Never a clip pointing both ways unless the spec says doubly; never a wrist-cord snap-hook (`carabiner-saved-next`) in a doubly-clipped room.
- Never a tag, tile, pouch or value hung from a link or ring (`dummy-ring` carries nothing; tags belong to `key-cabinet`).
- Never glow, sparks or welding light as the meaning; never a second performer on a second link.
- Never a pegboard behind the chains (`key-cabinet`), never a brass key (`booking-board`).

## Where it lives
- Setting: `chain-workshop` only.
- Performer: any cast human (Link is the natural fit — chains at his belt go into both hands only here); Buffer never performs it.
- Implementation props that attach: `dummy-ring` (blank oversized starter ring of a different dull metal between hook and first link), `carabiner-saved-next` (wrist-cord snap-hook on the link ahead of the live link, reversal only), `list-link-size-sorted` (link size = value; merge by the smaller head), `cross-empty-slot` (the last clip hanging open = null).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one hanging workshop chain on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of four states — singly clipped; doubly clipped (one clip up, one down per link); merge instant (two chain heads side by side, the smaller being clipped on); reversal instant (clips behind pointing back up the chain, a wrist-cord snap-hook on the link ahead). Each chain hangs straight from a plain iron J-hook on a short beam; the last clip hangs open and empty.
[DETAIL] Links oval, 8 cm by 5 cm, round section 1 cm, matte gunmetal grey #6E6E73, no rust, no paint. One small spring-gate clip per link, 4 cm, same dull iron, pointing down the chain. Chains 1.4 to 1.8 m long. Optional graded variant: links growing from 5 cm to 12 cm down the chain. In the merge and reversal panels show only two bare canon chibi hands on one live link at chest height, no body.
[NEGATIVE] No text, no tags, no characters beyond the two hands, no room, no pegboard, no brass key, no barrier, no bench, no floor clutter, no sparks, no glow, no welding light, no colour on metal, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The chain workshop: plain plaster walls, a sealed concrete floor, no bench and no second surface; two full-size iron chains hanging straight from plain hooks on iron drop rods below the ceiling joists, each link clipped to the next by one small spring-gate clip pointing down the chain, the last clip of each chain hanging open and empty. A single rug underfoot at the skirting, one full edge clear. Nothing else salient: no tags, no pegboard, no keys.
[BEACON:re-link] Canonical Link alone under the nearer chain, exact goggles, green jacket, face, costume and palette from his supplied character sheet: chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — one hand holding the live link at chest height, the other working its clip, brows level, lids relaxed, closed-mouth smile, weight even on both feet.
[TONE] Steady craft, warm neutral key light from the doorway raking across at 45°, the chains casting short readable shadows; at most seven salient elements. No generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no tags, no sparks, no welding light, no glow.
```

## For the room author
- Reference: `[BEACON:re-link performed by <Human>]` with `setting: chain-workshop`; attach `props: [dummy-ring]`, `[carabiner-saved-next]`, `[list-link-size-sorted]` as the solution needs; state `singly` or `doubly` in the spec.
- Paste block (verbatim): **chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them**
