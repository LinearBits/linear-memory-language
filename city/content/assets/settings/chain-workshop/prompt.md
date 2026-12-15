# Chain workshop — `chain-workshop`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A workshop where metal chains hang down from hooks in the ceiling, each link clipped to the one below it, so you can only get to a link by following the chain from the top.

## What it means in a room
- **Stable meaning:** "Linked list — Chain workshop: chains across the ceiling, each link clipped to the next only — both ways only when the spec declares a doubly linked list (two clips per link, one up and one down: `node.prev` exists, O(1) unlink from the middle); the `re-link` beacon (any human) welds or reverses. Link SIZE is the value; the null end is the last clip hanging open; a dummy head is a blank oversized starter ring of a different dull metal between the hook and the first real link; a snap-hook on a wrist cord clipped to the link ahead of the live link is the saved `next`."
- **What the student infers:** "`prev, curr, nxt` — re-point one link at a time; merge by taking the smaller head" (`re-link`); "`dummy = Node(); dummy.next = head; … return dummy.next`" (`dummy-ring`); "`nxt = curr.next; curr.next = prev` — hold `next` in a temporary or lose the rest of the list" (`carabiner-saved-next`); "`if a.val < b.val: take a` — compare heads, clip the smaller, advance that pointer" (`list-link-size-sorted`); the last clip hanging open = `None`.
- **Reads at thumbnail by:** several vertical chains hanging straight from a ceiling of plain hooks, each a column of oval links joined by small clips, the bottom clip of each chain hanging open — vertical dotted lines from the ceiling, nothing across the floor.

## Canonical look — the spec every render must match
- **Room:** a workshop, 4 m wide, ceiling 2.8 m, exposed dark timber joists #4A3A2C across the ceiling, warm grey plaster walls #D9D2C5, a sealed concrete floor #9A938A, the walls and floor otherwise bare; no bench (a bench is `workshop-bench` / `compositor-bench`'s silhouette and a second surface is `output-bench`'s), no tools on the walls, no forge, no sparks.
- **Ceiling hooks:** plain dull-iron hooks #5A5A5A, 6 cm, each hanging from the joists on a plain straight iron drop rod (1.5 cm, same dull iron, about 95 cm long) so the hook itself sits at about 185 cm above the floor; the rods fall in one row along the room's depth, 60 cm apart; a chain hangs straight down from a hook; hooks never carry tags.
- **Chains:** 3 chains on the reference sheet (canon), rooms use 1–3 full-size chains; links are oval rings of dull iron #5A5A5A, 8 cm long × 5 cm wide, 1 cm wire, matte, lightly worn; **each link is joined to the link below by one snap-clip** (a plain spring-gate carabiner, 6 cm, same dull iron) hung from the link above and closed on the link below — the clip is the pointer and points down only; no welded seams between links; a chain of 5 links (canon) hangs 75 cm from its hook, so its lowest link is at about 110 cm.
- **Null end:** the lowest link's clip hangs open — gate swung out, nothing in it — lit like its neighbours; never dark, never glowing.
- **Values (`list-link-size-sorted`):** when values matter, links differ in SIZE (bigger link = greater value) — the graded ladder rises from the base link: 8 × 5, 11 × 7, 14 × 9, 17 × 11 cm, wire 1–1.9 cm; a sorted list is a chain graded small-to-large down its length; otherwise every link is the base 8 × 5 cm.
- **Doubly linked (`list-double-clips`, spec-declared only):** two clips per link — one closing upward on the link above, one downward on the link below; full-size workshop chains only.
- **Dummy head (`dummy-ring`):** a blank oversized plain ring, 14 cm, of a different dull metal — pewter grey #8C8C8C — between the hook and the first real link, carrying nothing.
- **Saved next (`carabiner-saved-next`):** a plain snap-hook on a short wrist cord (25 cm, natural cord) clipped to the link just ahead of the live link — only in a performer's hand, never in a doubly-clipped room.
- **Scale:** the chains hang at working height — hook at about 185 cm on its drop rod, the lowest link at about 110 cm from the floor, chest height for an adult-frame chibi; `re-link`'s performer stands under them with both hands on one live link.
- **Deliberately absent:** no chain lying across the floor, across a doorway or a branch mouth; no chain in a hand outside this room; no tags, tiles or values hung on links; no padlocks; no bars; no gears.

## States & variants
- **Singly linked** — one downward clip per link (default reference).
- **Doubly linked** — two clips per link, up and down, spec-declared only.
- **Null end** — the last clip hanging open (`cross-empty-slot`).
- **Sorted / valued** — links graded in size down the chain (`list-link-size-sorted`); merge = two heads held side by side, the smaller being clipped on.
- **Dummy head** — the oversized pewter starter ring under the hook (`dummy-ring`).
- **Reversed** — clips behind the performer's hands point the other way (the reversal modifier with `re-link`).
- **Saved next** — the wrist-cord snap-hook on the link ahead (`carabiner-saved-next`).
- **Miniature** — a small chain inside the `workshop-bench` design machine, each hook's tag tied by a short cord to one link (the one chain outside the workshop; never full-size, never in a hand).

## Never
- Never a chain across a branch mouth — that is `barrier`'s place, and a barrier is a striped bar or sawhorse, never a chain; never boards (`trap-door`).
- Never a chain in a hand outside this room; Link's belt chains stay at his belt unless he performs `re-link` here.
- Never a wrist-cord snap-hook in a doubly-clipped room, on a board, or across a branch mouth.
- Never a tag, tile, numeral or value hung on a link — value is link SIZE; never a brass key (`booking-board`).
- Never the null end dark, roped, boarded, glowing or static — it is the open clip.
- Never chains on the `key-cabinet` hooks, never rings stacked like the counter, never a chain as Kruskal's rope (`shortest-rope`) or the queue's rope-line (`ticket-hallway`).
- Never gears in the workshop (gears are `gear-machine`); never a toothed wheel on the bench.
- Never a dummy ring that carries anything, and never a dummy ring of the same iron as the links.

## Where it lives
- Setting for every **Linked list** room (reversal, merge, cycle detection on a list, LRU lists at full size).
- Beacons that ride in it: `re-link` (the welding / reversing hands on the live link — any human), `two-walkers` and `looping-footprints` on a looping chain path, `magnifying-glass` (structure-star), `big-head` beside the chains.
- Props that attach: `dummy-ring`, `carabiner-saved-next`, `list-link-size-sorted`, `cross-empty-slot` (the open last clip), `list-double-clips` (woven amendment, never listed in `props:`).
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

[SUBJECT] Asset reference sheet, not a room: three dull-iron chains hanging straight from plain iron hooks, each hook on a straight iron drop rod from a short dark timber joist, each chain five oval links, every link joined to the one below by one small spring-gate snap-clip, the lowest clip hanging open; plain neutral studio ground. Four views: three-quarter hero, straight-on front, side profile, and a 200-px thumbnail crop. Below, a state strip of single chains: uniform links; links graded small to large down the chain; a chain with two clips per link, one up and one down; a chain with an oversized plain pewter starter ring between the hook and the first link; a snap-hook on a short wrist cord clipped to one link.

[DETAIL] Links 8 × 5 cm oval, 1 cm wire, matte iron #5A5A5A; clips 6 cm, same iron, gate visible; hooks 6 cm iron on 1.5 cm iron drop rods from the joist #4A3A2C, 60 cm apart, hook about 185 cm above the ground; dummy ring 14 cm pewter #8C8C8C; lowest link about 110 cm above the ground; house key light from high left front.

[NEGATIVE] No text or numerals; no characters or hands; no room, rug or picture; no tags, keys or tiles on links; no chain on the floor, across an opening or in a hand; no padlocks, gears or tools; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a calm chain workshop, exposed dark timber joists across the ceiling with a row of plain iron drop rods ending in plain iron hooks at about head-and-a-half height (185 cm), three dull-iron chains hanging straight down from them at working height, each link joined to the next by a single small snap-clip, the lowest clip of each chain hanging open at about chest height; warm grey plaster walls, sealed concrete floor, no bench; a soft green rug with one border stripe on the floor under the chains, its near edge running along the skirting, one full edge clear; one small plain-framed landscape of a single straight stair run on the side wall; the house key light from beside and above the doorway raking across at 45°, each chain casting one thin shadow on the wall; nothing else.

[NEGATIVE] No people, no hands on links, no tags or keys, no chain on the floor, no bench or second surface, no gears, no tools, no glow.

## For the room author
- Reference as `setting: chain-workshop`; `[SETTING]` sentence: "chain workshop: dull-iron chains hanging straight from plain ceiling hooks, each link clipped down to the next, the last clip open". Declare `doubly` in the spec when two clips per link are wanted. Attach props by id, e.g. `props: [dummy-ring, carabiner-saved-next]`, `props: [list-link-size-sorted]`. The performed beacon is `[BEACON:re-link performed by …]` with its paste block: "chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them". No §3.6 paste block exists for the setting itself.
