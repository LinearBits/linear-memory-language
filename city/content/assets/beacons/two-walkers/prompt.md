# Two walkers — `two-walkers`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Two people walk round the same looping path; the one behind takes steps twice as long as the one in front, so he is about to land right in the front walker's footprint.

## What it means in a room
- **Stable meaning:** Cycle detection by fast and slow pointers (Floyd).
- **What the student infers:** `slow = slow.next; fast = fast.next.next; if slow is fast: cycle`.
- **Reads at thumbnail by:** silhouette (S-class) — two bodies on one loop of prints, one close behind the other; two print spacings on the same path, the rear one's twice as wide. Grayscale: the two spacings; profile: the long lunging stride behind a short stopped stride.

## Canonical look — the spec every render must match
- **The path.** One closed loop on a plain floor, 2.5 m across (canon choice), the prints of both walkers on the same line.
- **The prints.** Two sets of matte dust-grey boot prints **#8F877B** (canon choice), same size (22 cm), same sole. The front (slow) walker's prints one stride apart (45 cm); the rear (fast) walker's prints **exactly twice as far apart** (90 cm) — one of his for every two of hers/his. Both sets circle the same way.
- **The meeting.** The fast walker's leading boot is in the air, about to land **in** the slow walker's freshest print, one stride behind the slow walker's back.
- **The slow walker.** Canonical Leo by default — exact huge round glasses, olive jacket, oversized boots, face and palette from his supplied character sheet — stopped mid-stride: head down at the print about to be landed in, brows up, mouth slightly open, weight caught on the back foot.
- **The fast walker.** Canonical H by default — the tallest cast human, exact navy shirt, gold star badge on a chain, face, costume and palette from his supplied character sheet — in a long stride, eyes on Leo's back, arms pumping, mouth closed, weight on the front foot. A room spec may recast either role to a different canonical human except Buffer for variety; the spec names slow walker first.
- **Count.** Exactly two walkers, two stride lengths, one ring. Nothing inside the loop.
- **Deliberately absent.** No third set of prints, no chalk, no arrows, no stretched arms, no window frames, no chain in hand (a linked-list cycle is staged on the workshop floor under the chains, never on the chain itself).

## States & variants
- **about to meet (default)** — the fast walker's boot in the air over the slow walker's fresh print.
- **prints alone (sheet aid)** — the loop with both print spacings and no bodies.
- none further.

## Never
- Never one walker or one stride length — that is `looping-footprints`.
- Never a figure spanning a row with stretched arms — that is `long-arms`; these are walkers on a path.
- Never Buffer as either walker (he is never the slow pointer; his presence certifies strings).
- Never an out-and-back straight trail (`sad-return`); never the two walkers on different paths.
- Never a print spacing other than 2:1; never the fast walker ahead of the slow one at the meeting.
- Never prints in chalk or paint; never glow as meaning.

## Where it lives
- Setting: `chain-workshop` floor (cycle in a linked list), or any plain-floor setting the structure names (`pantry-run` for an index-array cycle).
- Performers: two cast humans, `performer:` names both, slow walker first; Buffer never.
- Implementation props: `cross-empty-slot` (a chain whose last clip hangs open = no cycle, the contrast case).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one looping path of boot prints carrying two walkers' trails on a plain neutral studio floor: three-quarter view, straight top-front view, low side profile, a 200-px thumbnail crop, and a strip of two states — the prints alone; the meeting, where one empty canon chibi boot hangs in the air over the front trail's freshest print, no body. Two sets of prints on the same loop: the front set one stride apart, the rear set exactly twice as far apart, both circling the same way.
[DETAIL] Loop 2.5 m across. Prints matte dust-grey scuffs #8F877B, one sole pattern, boot 22 cm; front spacing 45 cm, rear spacing 90 cm; one rear print for every two front prints. The rear trail's newest print is one long stride behind the front trail's newest.
[NEGATIVE] No text, no characters, no room, no third trail, no straight out-and-back trail, no chalk, no paint, no arrows, no chains, no window frames, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The chain workshop: one full-size iron chain hanging straight from a plain iron hook on a drop rod below the joists, each link clipped to the next, along the side wall; a sealed concrete floor, no bench. On the plain open floor beside it, one looping path of dust-grey boot prints 2.5 m across carrying two trails, the rear trail's prints twice as far apart as the front trail's, the rear's newest print one long stride behind the front's newest. One rug at the skirting, one full edge clear. Nothing else salient.
[BEACON:two-walkers] Exactly two canonical humans, slow walker first: Leo in his huge round glasses, olive jacket and oversized boots leads; H in his navy shirt and gold star badge follows. They share one looping path, H's prints twice as far apart as Leo's, about to land in Leo's print — Leo stopped mid-stride, head down at the print about to be landed in, brows up, mouth slightly open, weight caught on the back foot; H with his leading boot in the air over that print, eyes on Leo's back, arms pumping, mouth closed, weight on the front foot. Both match their supplied character sheets exactly.
[TONE] Steady craft, warm neutral key light from the doorway at 45°; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no third trail, no chalk, no glow.
```

## For the room author
- Reference: `[BEACON:two-walkers performed by <Slow>, <Fast>]` (slow walker first) with `setting: chain-workshop`; the spec notes name "Floyd, fast and slow".
- Paste block (verbatim): **two walkers on one looping path, the rear one's prints twice as far apart as the front one's, about to land in the front walker's print**
