# The trap door — the boarded wrong turn — `trap-door`
> Family: channels · Grammar v2.9 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A second door beside the entry: its boarded, cobwebbed leaf opens just enough to reveal a dim side recess. Tiny Destiny waits behind it and peeks around the leaf. A small physical clue in that recess reveals the tempting wrong action.

## What it means in a room
- **Stable meaning:** the tempting wrong approach is the door the learner does not take. The spec's `trap:` field names that approach for the probe; the recess shows a small physical action or consequence from which it can be inferred.
- **What the student infers:** the boarded route offers a tempting method, but its visible work is the wrong turn.
- **Reads at thumbnail by:** a dark, boarded door near the plate's edge, one small russet horned face behind the leaf, and a dim task vignette receding beyond it.

## Canonical look — the spec every render must match
- **Opening:** a plain doorway the same size as the room's entry — **90 cm wide × 210 cm tall** — with square head and plain dark-oak jambs and lintel. A heavy boarded door leaf on visible hinges opens from a hand's width to at most one-third of the doorway when the trap clue needs to be seen; its near edge overlaps Destiny.
- **Boards:** **five rough-sawn planks nailed horizontally to the door leaf**, each about **15 cm wide × 3 cm thick**, at uneven heights with gaps of 15–25 cm, plus **one plank on the diagonal** across the middle three; dull iron nail heads, two per plank end; dry, unpainted, dark warm-brown wood **#6A4730** with dusty edges.
- **Behind the leaf:** matte near-black **#2A2622** with believable recess depth. Destiny is physically behind the leaf, visible only through its side opening: face, one shoulder, one small hand. The leaf occludes the rest of him. The recess contains one grouped, problem-specific physical clue; a repeated task may recede in perspective but remains dim and peripheral.
- **Destiny:** match [`memory-language/characters/destiny/sheet.png`](../../../memory-language/characters/destiny/sheet.png) exactly: russet skin, messy auburn hair, short charcoal horns, pointed ears, amber eyes, one tiny fang, ragged charcoal vest and trousers. He owns no technique, never demonstrates the wrong approach, and stays peripheral.
- **Dust and web:** a pale cobweb **#E9E4D8** in each upper corner of the opening spanning jamb to lintel and draped over the top plank, one strand to the diagonal plank; a thin film of dust on the plank tops and a faint dust drift on the floor at the sill. Still air: the leaf and Destiny are frozen in place.
- **Position:** set in the **flanking wall immediately beside the entry** — its nearest jamb **≤30 cm** from the entry's jamb (canon choice) — so the doorway camera catches it near the plate's edge, at the viewer's shoulder, on the left or right flank (mirror-safe, either side). A modestly wider view may reveal the recessed clue, which stays within about one quarter of the frame. Never in the entry wall itself (the one wall the camera never shows), never on the far wall, never in the middle of any wall.
- **Light:** the trap door sits in the **fall-off of the room's key light at the frame edge**. Faint room-side rim light reaches Destiny's face; his amber eyes reflect it naturally and do not glow. Dim practical light deeper in the recess may reveal the physical clue but cannot overpower the main room or glow through the boards.
- **Scale:** a chibi adult reaches the third plank at shoulder height; Destiny is much smaller, with only his head, shoulder and hand visible in the crack.
- **Deliberately absent:** no handle, knob, lock, keyhole, sign, chalk mark or arrow on the door; no equation, abstract diagram, barrier bar, chain, rope, or second boarded door. Example numerals may appear only on physical props in the recess.

## States & variants
- One door state: boarded, cobwebbed, slightly ajar, with Destiny waiting behind it. The recess's physical clue changes with the room's `trap:` field. It may sit on either flanking wall (left or right of the entry); a mirrored render is still correct.

## Never
- Never more than one; never present unless the trap is canonical for the problem — "never as decoration, never more than one, never invented to fill the frame." It costs one salient element of the seven.
- Never on the entry wall, the far wall, or mid-wall — only in the flanking wall immediately beside the entry, half-caught at the near edge of the plate.
- Never on the door → anchor → data → oddity path; never competing with the oddity — "boarded doors are still, dull, and dust-colored; the oddity moves." The oddity is never a blocked opening; blocked-opening textures are this door's alone (with `barrier` and `null-doorway`).
- Never Mr. Null's door (`null-doorway`): the trap door contains Destiny; Mr. Null stands in an open doorway on a row, column, or diagonal line. The two never share a wall. Never static-textured.
- Never a striped bar or sawhorse across it — that is `barrier` (pruning, floor level, at a fork inside the structure, never door-sized); this door is boards, never striped.
- Never a chain or rope across it (`chain-workshop`, `re-link`; the queue's rope-line in `ticket-hallway`, `shortest-rope`, the roped flight of `split-staircase`).
- Never used to show emptiness: an empty slot is the bare slot (`cross-empty-slot`, `bare-hook`, `rail-end-cap`) — never boarded.
- Never a label, arrow, chalk X (Badger's dead-end mark), chalk arrow (`chalk-pair`), or any glyph on the planks; never a picture or frame on it (`climb-picture` is the room's only picture).
- Never embed a character portrait, avatar badge, or name label in the room plate; the app can render character identification separately.
- Never magical glow, bright backlighting, or light through the boards; never a window (`sliding-window`, `two-windows`); never a maze panel (`partition-maze`) or a locker door (`pantry-run`). Destiny is never pasted in front of the leaf or enlarged into a second focal point.

## Where it lives
- Any setting, only when the spec carries `trap:`: `pantry-run`, `compositor-bench`, `key-cabinet`, `plate-tower`, `ticket-hallway`, `chain-workshop`, `stairwell-landing`, `detective-corkboard`, `partition-maze`, `tiled-floor`, `trophy-shelf`, `nesting-drawers`, `hotel-booking-board`, `conveyor-slot`, `gear-machine`, `lantern-corridors`, `breaker-panel`, `workshop-bench`, `bike-stand` — always in the flanking wall beside that room's entry.
- Rides under every anchor and beacon; belongs to no owner, no technique; never in a room where Mr. Null's doorway (`null-doorway`) shares its wall. Door, Destiny, and the grouped recessed clue cost one salient element together; Destiny does not take a free-cast slot.
- Implementation props: none attach. Sibling fixed channels: `difficulty-rug`, `climb-picture`.

## RENDER PROMPT — reference sheet
```
[STYLE] LinearBits handcrafted 1:12 miniature diorama and tactile stop-motion still — worn cedar, brass, felt, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a single doorway, 90 by 210 cm, with dark-oak jambs and a heavy hinged leaf held a hand's width ajar. Five rough-sawn horizontal planks and one diagonal are nailed to the leaf. Tiny Destiny peeks from darkness behind its near edge, partly occluded by the door, matching his canonical character sheet. Cobwebs sit in the upper corners. Views: three-quarter hero, straight-on front, side profile showing the opening depth, and a small thumbnail. One state only.

[DETAIL] Dark warm-brown planks #6A4730, 15 cm wide, 3 cm thick, two dull iron nail heads per end; dark oak jambs; recessed near-black #2A2622 behind the leaf; cobwebs #E9E4D8; matte, low contrast; soft room-side light reaches Destiny's face, with no internal light.

[NEGATIVE] No text, signs, chalk marks or arrows; no other characters; no room; no emitted light or glow through the gaps; no handle, knob or lock; no striped bar, chain or rope; no second door; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Two Sum key-cabinet room: Quest examines stored tag 2 as arriving tag 7 reaches it, target 9 sits high above the cabinet, and the unsorted array 11, 2, 15, 7 remains complete above zero-based positions 0, 1, 2, 3 in the foreground. The matching index pouch reads [1,3]. At the far-right flank, the boarded door opens enough to reveal a dim side passage. Destiny peeks from behind its near edge, still mostly occluded. Several two-tag testing stands recede down the passage, with tried pairs on shallow trays: the repeated physical work suggests checking one pair after another instead of using the cabinet lookup. Keep the main room bright and dominant, the passage lower contrast, and the bottom-left floor clear of avatar badges and labels.

[NEGATIVE] No equations, captions, arrows, extra characters, light through the boards, marks on the planks, second boarded door, striped bar, chain, rope, glow, or embedded UI.

## For the room author
- Reference only when the trap is canonical: spec field `trap: <one sentence naming the wrong approach, for the probe>`; the picture shows the physical clue, never that sentence. The compact `[TRAP]` block renders last: `[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (<trap>)` Supply this door sheet and Destiny's sheet as visual references. For Two Sum, use a short run of paired-tag testing stands receding behind the door; the learner should infer repeated pair trials without an equation. It is the first block dropped when a model's limit is short. Count the door, Destiny, and the grouped clue together as one of the room's seven salient elements; never pair it with `null_marker:` on the same wall. No §3.6 paste block exists for this channel.
