# Review log — the 54-finding audit applied to the asset prompts

Scope: all 95 `prompt.md` files under `settings/`, `beacons/`, `props/`, `channels/`.
Source of truth: `web/docs/memory-room-grammar.md` (split under `memory-language/sections/`).

## Counts

| Severity | In audit | Applied | Applied as the finding's alternative branch | Declined |
|---|---|---|---|---|
| blocker | 2 | 2 | 0 | 0 |
| major | 24 | 24 | 3 | 0 |
| minor | 28 | 28 | 2 | 0 |
| **total** | **54** | **54** | **5** | **0** |

Three optional sub-items offered inside findings were not taken — listed at the bottom.

Verified after the pass, all 95 files: template headings complete and in order; the `[STYLE]`
block byte-identical to `STYLE.md` twice per file; exactly four code fences (each render prompt
one paste-ready block); no `§` reference inside any fence; no request for readable text, labels
or signage anywhere (only the glyphs `[STYLE]` permits).

## Applied

### Blockers

| # | Files | Change |
|---|---|---|
| B1 | `props/` open-lids-behind, adjacent-hands, lidded-run-ahead, skipped-lid, high-water-peg, cross-empty-slot, output-bench, under-arm-temp | Pantry canon unified on the settings sheet (§5 silhouette owner): honey pine **#C9A66B**, 30 cm cubes, floors at 90 cm, 1.5 cm pine lids hinged at the **top** edge with one round knob, no metal fittings. Birch-plywood / 40×40×35 / 45 cm plinth / back-hinged butt-hinge wording removed from Canonical look, `[DETAIL]` and in-situ throughout; the open-lid geometry (flat against the wall above its bin) kept. |
| B2 | `props/map-bare-tag-vs-keyed-tag`, `bare-hook`, `cross-empty-slot` | Cabinet tag rewritten to the `key-cabinet` sheet: 6 × 9 cm pale-cream card **#EFE6CF**, 4 cm charcoal **#2B2B2B** numeral, 5 cm twine loop, dull-brass **#A8894F** hooks on the 18 × 26 cm lattice, grey cloth pouch **#8E8A80**. cross-empty-slot form (b) brass **#B08D57 → #A8894F**. `lashed-pair` was already on canon and is untouched. |

### Majors

| # | Files | Change |
|---|---|---|
| 1 | `settings/bike-stand` | Chain removed from every parts list (Canonical look, States, `[SUBJECT]`, in-situ); drivetrain is cranks and pedals; Never carries "never a chain as a loose part — chains are `chain-workshop`'s", plus the no-toothed-part guard. |
| 2 | `settings/chain-workshop` | Geometry resolved: hooks hang on 95 cm iron drop rods so the hook sits at ~185 cm and a 5-link chain's lowest link at ~110 cm. Stated in Canonical look, Scale, `[DETAIL]` and the in-situ `[SETTING]`. |
| 3 | `settings/tiled-floor`, `settings/partition-maze` | A plain oak door-side **apron** (~1.4 m, before the first tile row) defined in both; the `difficulty-rug` lives there, clear of the grid and of every panel foot, one full edge clear. "On the oak margin" and "partly under the outer panel" removed. |
| 4 | `settings/plate-tower`, `workshop-bench`, `trophy-shelf`, `conveyor-slot`, `hotel-booking-board` | Climb picture is on **a side wall** in every in-situ plate; "far side wall" reworded to "side wall". tiled-floor's far-wall clause already correct. |
| 5 | `beacons/sliding-window` | In-situ plate rebuilt in the big-head shape: `[SETTING]` + `[BEACON:sliding-window]` with the paste block verbatim, a hand on each upright, leading-edge face, + `[TONE]`. |
| 6 | `beacons/looping-footprints` | Stand-in walker stopped on the overlapping print added; the ring-alone staging stays on the reference sheet only; `[TONE]` added. |
| 7 | `beacons/lamp-carrier` | Lamp off the floor: raised to shoulder height against the longest corridor's mouth; `[TONE]` names the one door-side key light and the corridor lamps as fixtures. |
| 8 | `beacons/too-hot-too-cold` | Hand on the steaming midpoint jar, other hand pushing the hot-side partition; jars stated lids-off and **empty** so they cannot read as the running-total vessel; `[TONE]` added. |
| 9 | `beacons/re-link` | Both hands on one live link; the stray bench removed; `[TONE]` added. |
| 10 | `beacons/tile-march` | Marcher added mid-stride, trailing heel on the boundary. Boundary geometry settled on **one straight line the full width** (the row-major parenthetical dropped) in the Flipped-region bullet, sheet and plate; `[TONE]` added. |
| 11 | `beacons/two-walkers` | Two stand-ins added, slow walker first, 2:1 stride, both recipes readable; bench removed; `[TONE]` added. |
| 12 | `beacons/booking-board` | **This pass.** The beacon is performed (its own Performer line requires a human) but its plate was "empty of people": plate now carries `[BEACON:booking-board]` with the paste block verbatim, the house stand-in and the **merge instant** (both thumbs pressing the two overlapping slats into one, rod at the merged slat's start, counting face). Merge rather than sweep so every key stays hung and the paste block holds verbatim. A stand-in bullet was added to Canonical look. |
| 13 | `beacons/split-staircase`, `taller-arrival`, `shelf-rank`, `shuffled-deck`, `chalk-pair`, `byte-switches`, `magnifying-glass`, `open-machine`, `null-doorway`, `long-arms` | The faceless mannequin (and long-arms' "tan shirt") replaced by the one house stand-in — generic chibi human, cream tee **#F2EFE6**, blue trousers **#3B5A8A**, brown hair **#5A3A22**, skin **#D9A27E**, full expressive face. Each sheet's `[DETAIL]` now carries that beacon's binding face tell; "no faces" negatives reworded to "no named cast member". Mr. Null's own cut-out is unchanged. |
| 14 | 20 beacon files | Closing fence moved to after `[NEGATIVE]` (sheet) / after `[TONE]` (plate) so each prompt is one paste-ready block; every in-situ plate now carries a `[TONE]` line (register + key-light temperature + salient-element cap). |
| 15 | 26 prop files | A `Density:` statement added where missing, quoting the §5 table (e.g. bare-hook "free", checker-chip-state "free (part of the DATA group)", bench-slot-lever-lip "free (part of the open-machine kit)", high-water-peg "free … the stool +1 only if it must sit apart"). The other 17 props already state their cost in prose. |
| 16 | `props/checker-chip-state`, `laid-over-tiles`, `skirting-bounds` | Aligned to `settings/tiled-floor`: chip 9 cm with bone/charcoal quadrants, tiles 40 cm, laid-over 1.2 cm proud, 10 cm oak skirting **#B07F4A** on the oak margin — Canonical look, `[DETAIL]` and in-situ. (laid-over-tiles' leftover "2 cm proud" in Canonical look corrected this pass.) |
| 17 | `props/corkboard-photo-flip`, `graph-clusters-components`, `edge-list-on-the-desk` | Photos 9 × 9 cm prints of flat-grey data-people, borders **#F4F0E6**, brass pins **#A8894F**, 2 mm **#B23A2E** string, cork **#C7A27A**, backs **#BFB8AA**, 4 cm pine frame, 150 × 70 pine desk. Flip / cluster / pair staging unchanged. |
| 18 | `props/dummy-ring`, `carabiner-saved-next`, `list-link-size-sorted` (+ `settings/chain-workshop`) | Links dull iron **#5A5A5A** 8 × 5 cm on 6 cm dull-iron snap-clips, hooks **#5A5A5A**, dummy ring 14 cm pewter **#8C8C8C**. carabiner-saved-next's clip is now identical to the link clips, the **wrist cord** being the whole tell. list-link-size-sorted grades up from the base link (8×5 / 11×7 / 14×9 / 17×11); the settings sheet now states that ladder. |
| 19 | `props/peek-flap`, `stream-k-trough`, `armful-batch`, `output-bench` | Conveyor canon unified on the setting: slot 50 × 40 cm, sill 80 cm, lining **#7A7F85**, flap **#262626** 8 mm, belt **#2B2B2B** 45 cm, parcels 25 cm kraft **#C59A66**, no tape; trough depressions resized to 28 cm. |
| 20 | `props/bench-slot-lever-lip` | Front rewritten to the machine it sits on: cream enamel **#E8DCC3** 60 × 40 × 50 cm, brass **#B08D3C** lip and hooks, black **#1E1E1E** ball-ended lever, pewter **#8E8F93** internals. Capacity is now only "a visibly fixed number of hooks or slots"; the troughed belt removed and named as `stream-k-trough`'s. |
| 21 | `props/lazy-switch` | Rewritten to the `breaker-panel` sheet (70 × 110 × 14 cm **#8C9196**, top at 210 cm, cream backplate **#E4DCCB**, bakelite 12/8/5 cm handles on chrome collars, black bus bars, up = on / down = off); "bracket line" → bus bars; the reserved stool deleted from the plate and banned in `[NEGATIVE]`. |
| 22 | `props/plate-and-lid` (+ `settings/plate-tower`, `cross-empty-slot`) | Plate-size rule decided once: the setting permits three **unordered** diameters only when `plate-and-lid` fires, and forbids mixed diameters otherwise (§5 forbids size *order*, not differing sizes). Prop uses cream **#EFE8DA** plates on the 30 cm cork trivet **#B8946A**; the loose wrong lid removed from the plate — a non-fitting lid is held back against the chest, never set down. |
| 23 | `props/queue-two-counters-deque` | Brass stanchions **#A8894F**, 3 cm hemp **#C9B48A** on **both** sides (open at the two ends only, stopping 60 cm short of each counter), two identical plain pine counters. |
| 24 | `props/board-loose-slat-tray` | Slats are the board's own: 3 × 2 cm, 12–72 cm in 12 cm steps, teal **#3E8E8A** / coral **#D9715A** / mustard **#D8A640** / plum **#8A5A8C**. |
| 25 | `props/spacer-blanks`, `string-type-case`, `output-bench` (+ `settings/compositor-bench`) | Tiles 5 × 5 × 1.2 cm bone white **#F2EBDC**; spacer 5 × 5 × 0.6 cm dove grey **#BFB8AA**; type case the setting's walnut tray; output tray walnut **#5C4033**. The setting's compartments widened 4 × 6 → 6 × 6 cm, because a 5 cm tile cannot fit a 4 cm compartment. |

### Minors

| # | Files | Change |
|---|---|---|
| 26 | `beacons/big-head` | Pebble counts 1, 1, 2, 3 with the fifth jar empty (≤ 4 countability rule); the plate's finger rests on "the lid of the jar just before the empty one". |
| 27 | `beacons/long-arms` | Height-lineup host removed from The span and Where it lives (the lineup's guard forbids a cast human inside it; only `taller-arrival` stands one at its exposed end); infers clause restored with "(selector below)". |
| 28 | `beacons/null-doorway`, `tile-march` (+ 3 props) | One tiled-floor palette everywhere — see the variant note below. |
| 29 | `beacons/magnifying-glass` | Ben clause dropped: the brush is part of the paste block and stays in hand, so the beacon is two-handed and Ben appears only as witness. |
| 30 | `beacons/sad-return` | Never and For-the-room-author now carry "never performed by Ben — his donut is canon in hand and the returner is empty-handed (§3.4)". |
| 31 | `beacons/booking-board` | Portraits bullet and the room-author list carry §3.4 rule 5 in full (at most four, silhouette-level likeness, closed-mouth calm, never this room's star or either hallway neighbour's, never in the first-read path). |
| 32 | `beacons/greedy-grab`, `two-windows`, `long-arms`, `tile-march` | Grammar strings restored verbatim, § cross-references and italics included. |
| 33 | `channels/climb-picture`, `difficulty-rug`, `trap-door` | Host pantry in all three plates rewritten to "one straight run of identical honey-pine lidded bins running from the door end toward the far wall". |
| 34 | `settings/stairwell-landing` | The doorway landing is the **entry landing** — the room's floor, uncounted, enlarged to 2.4 × 1.8 m so the rug fits with a full edge clear; counts read "three landings below the entry" through Geometry, Never, `[SUBJECT]`, `[DETAIL]`, in-situ and the channels line. |
| 35 | `settings/nesting-drawers` | `open-lids-behind` dropped from the visited state and the attaching list (the open-behind / shut-ahead drawer run is described without the id); "fronts 12 cm, 2 cm gap — 14 cm on centre"; channels line added. |
| 36 | `settings/hotel-booking-board` | Empty plate is the calm board — every key hung, none out. |
| 37 | `settings/trophy-shelf` | `[DETAIL]` heights 12 / 17 / 22 cm (the first three of the ramp); channels line added. |
| 38 | `settings/gear-machine` (+ `props/memo-jars-on-the-works`) | "jar diameters proportional to the gear train — 20 / 10 / 5 cm"; the drive weight hangs on plain steel cable **#8A8F94**, rope's three reserved meanings named. |
| 39 | `settings/breaker-panel` | "reaches the bottom tier at chest height and the top tier only on tiptoe or with a raised hand"; channels line added. |
| 40 | `settings/pantry-run` | "a bin holds at most one data item … by default; piles only under `pigeonhole-bucket-rack` or the frequency modifier". |
| 41 | `settings/ticket-hallway`, `settings/detective-corkboard` | "under the light" removed from both in-situ plates **and** (this pass) from the corkboard's Canonical look, replaced by "no second light on it — the one door-side key light rakes across it"; stanchions "five per side (10 in all)". |
| 42 | `channels/difficulty-rug` | "…never dropped; when space is short it moves up to directly after `[DATA]`." |
| 43 | `settings/chain-workshop` | The element-spending empty bench removed from Canonical look and the plate; propagated to the `re-link` and `two-walkers` plates. |
| 44 | `settings/tiled-floor` | The grey state-strip panel labelled the `null-doorway` state, "shown here without its door frame and Mr. Null for reference only". |
| 45 | `settings/workshop-bench` + 7 settings | `output-bench` qualified ("only when the design returns a collection; the lip carries one returned piece"); every settings file now carries the "Channels in every room" line including `trap-door`. |
| 46 | `props/high-water-peg`, `map-bare-tag-vs-keyed-tag`, `plate-and-lid`, `under-arm-temp`, `output-bench`, `open-lids-behind` | The full §5 Staging cell (and the infers cell where truncated) pasted verbatim into "Stable meaning", § cross-references kept; Never sections keep the expanded reading. |
| 47 | `props/carabiner-saved-next` | Plate `[SUBJECT]` corrected: the live link's **down-clip** hangs open (unclipped from the link *below*), the tail hangs from the snap-hook on that next link, wrist cord slack toward the camera. |
| 48 | `props/drawer-depth-matches-trench`, `next-cells-plate-tower` | "No beacon paste block; Badger renders as `[OWNER:BADGER]` with the §3.6(a) block verbatim. Density +1." |
| 49 | `props/checker-chip-state` | Plate restaged with no owner: one blank chip on a hook of a small nested lattice, a second standing in a jar; the borrowed plate tower, trench and chalk removed. |
| 50 | `props/adjacent-hands` | One rule stated: both bins of the pair are open and full; the boundary (first shut lid) is the bin immediately after the pair, never between them. |
| 51 | 22 prop files | Every render prompt is one code fence from `[STYLE]` to `[NEGATIVE]` / `[TONE]`; every in-situ body tagged `[SETTING]` / `[SUBJECT]` / `[DETAIL]` / `[NEGATIVE]`. |
| 52 | `props/landing-niche-value`, `rail-end-cap`, `trie-closed-box-end-of-word` | Niche 25 × 25 × 15 cm in cream plaster **#EDE3D1**, all oak **#B07F4A**; the trie box visibly paler than the drawer wall (**#F1E4C4** against **#E3C89A** fronts) with the seam and free-standing front-corner position as the fallback read. |
| 53 | `props/skirting-bounds`, `open-lids-behind`, `skipped-lid`, `high-water-peg` | The reserved side bench removed from skirting-bounds' plate (rug on the door-side oak apron); the three pantry props list `long-arms` / `adjacent-hands` instead of `sliding-window`, with the reason stated. |

### Carried through for consistency (same defect class, closed this pass)

| Files | Change |
|---|---|
| `props/adjacent-hands`, `armful-batch`, `lidded-run-ahead`, `skipped-lid`, `under-arm-temp` | The fourth stand-in — the "faceless pale-maple articulated artist's mannequin" — replaced by the same house stand-in the beacons now use, so the corpus quotes exactly one. Faces are calm working attention only (brows level, lips closed, eyes on the worked object) and each sheet states "the prop carries no beacon face — the room's fired beacon supplies the performer's expression", so a prop never borrows a beacon's binding recipe. "No cast characters or faces" negatives reworded to "no named cast member". |
| `beacons/booking-board` | Board canon aligned to `settings/hotel-booking-board` (the §5 silhouette owner, and the same board): 180 × 120 cm pale beech field **#D8B98B** / ledges **#C4A270** / 4 cm frame **#B88F5E**, bottom edge 90 cm; 6 ledges at 18 cm with 2 cm lips; 3 mm grooves every 12 cm; slats 3 × 2 cm in 12 cm steps, teal / coral / mustard / plum; rod **#B89342** full height; 8 cm keys, 3 cm tags; 4 cm portrait cards. Was 120 × 90 oak with 4 ledges, 15 cm grooves and a different palette — two boards for one room. |
| `beacons/gear-nest` | Aligned to `settings/gear-machine`: dark-oak case **#5A3E24** 220 cm, wheels **#B5893A** with recesses **#7E5E25** on forge-iron arbors **#3A3A3C**, nest 60 → 30 → 15 cm, base disc 15 cm. The drive weight hung on **rope**, which finding 38 had just banned in the setting for breaching the three-meaning rope reservation — now plain steel cable **#8A8F94**, with the ban stated in Never and "no rope" in the plate. |
| `beacons/family-table`, `beacons/shortest-rope` | Same defect as findings 5–12, missed by the audit because both files were format-conforming. Each declares itself "worked by a performer's two hands" / "worked by a kneeling performer" and each paste block ends in the performer clause ("one hand flat on each table" / "one knee down, fingers pinching two ropes"), yet both plates read "No characters" and truncated the paste block before that clause. Both plates now carry the house stand-in with the full paste block and the file's own face recipe (joining joy; one eye narrowed with the cheek pushed up). |
| `beacons/two-windows`, `height-lineup`, `barrier`, `gear-nest` | The four genuinely unperformed beacons now **say so in the plate** rather than only reading as "empty of people" / "No characters": two-windows "this beacon is furniture, nobody performs it and no hand ever touches a frame … nobody standing between them"; height-lineup "no performer — this cue is staged data, nobody performs it and no human stands in or beside the row", plus an explicit `Performer: none` line in Where it lives naming `taller-arrival` as the only beacon that puts a human at the row's end; barrier "this beacon is furniture and its performer is optional; the bar alone carries it here"; gear-nest "this beacon is furniture and the works are never touched". |

## Applied as the finding's alternative branch, or with the choice named

- **Tiled-floor palette (minor, null-doorway).** The finding suggested `tile-march`'s cream #EDE3CF / charcoal #3B3B3F / skirting #D8B98A. Adopted the **settings sheet's** palette instead — bone **#EDE6D6**, charcoal **#3A3A3A**, 4 mm grout **#8C877E**, 40 cm tiles, 10 cm oak skirting **#B07F4A** — and moved tile-march, null-doorway, checker-chip-state, laid-over-tiles and skirting-bounds onto it. Reason: two other findings in the same audit direct props to the settings sheet as the §5 silhouette owner, and that sheet already fixes tile size, grout and skirting; adopting the beacon's palette would have contradicted them. The finding's goal — exactly one tiled-floor canon — is met.
- **`output-bench` on `workshop-bench` (minor).** Qualified ("only when the design returns a collection") rather than removed — the finding offered both, and that file's own Never clause already says "a collection goes on a separate `output-bench`", which deleting the attachment would have left dangling.
- **Plate sizes (major, plate-and-lid).** Of the two options offered, took (a) — amend `settings/plate-tower` to permit unordered mixed diameters only under `plate-and-lid` — not (b) differentiating lids by rim profile. Rim profile does not survive the thumbnail / grayscale test the way diameter does, and §5 forbids size *order* across plates, not differing sizes, so (a) does not contradict the grammar.
- **Verbatim grammar strings (minor, greedy-grab).** Restored the exact strings including "from §3.3" and "(selector below)". Did **not** take the offered alternative of redefining "verbatim" in STYLE.md as "modulo §-references".
- **Booking-board performer instant (major, this pass).** The finding family asks for the performer in the plate; chose the **merge** instant over the **sweep** instant, because the sweep puts a key in the hand and so contradicts the §3.6 paste block's "one brass key … on a hook at each row's end". Merge needs no key out, so the paste block stays verbatim.

## Optional sub-items inside findings, not taken

- **`[TONE]` on the reference sheets.** The 20-file fence/tone finding calls this optional. Not added: the ten model files carry `[TONE]` on the in-situ plate only, and the sheets already say "house key light" / "plain neutral studio ground"; adding it would make the edited files diverge from the files held up as the model. Every plate has `[TONE]`, which is the required part.
- **The wider "toward the light" idiom.** The light-law finding named two phrases ("under the light" in ticket-hallway and detective-corkboard); both are gone. The "running toward the light" / "toward the far, lighter end" idiom used across a dozen settings was left: there it names a run's depth direction, not a second source, and rewriting it would rewrite the shared door → light reading rule. Worth a separate decision.
- **Grading the settings sheet's "identical links".** `list-link-size-sorted`'s graded ladder was added to `settings/chain-workshop` as the finding asks; the sheet's default remains identical links, which is what every other chain prop needs.

## Declined

None. No finding contradicted the grammar; the five cases above are alternative branches the
findings themselves offered, not refusals.
