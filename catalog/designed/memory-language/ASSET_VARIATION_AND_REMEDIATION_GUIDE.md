# Memory Language Asset Remediation & Variation Prompt Guide (v2.19 + v3.1 Unified)

This guide accompanies [`asset-remediation-manifest.json`](./asset-remediation-manifest.json) and provides paste-ready `[STYLE] + [REFERENCE] + [SUBJECT] + [GUARD] + [NEGATIVE]` generation prompts, target paths, dimensions, and post-generation build commands for every Memory Language asset that requires replacement or a new variation.

---

## Post-Generation Commands

After generating and placing any PNG asset below into its `targetSource` path:

```bash
# 1. Rebuild and verify the 156 Cipher cards & thumbnails
npm --prefix web run build-memory-language-cipher-art
npm --prefix web run check-memory-language-cipher-art

# 2. Verify all 26 Inference Cue bundles and source sheets
npm --prefix web run check-memory-language-inference-assets

# 3. Sync and verify the private review docs & galleries
node scripts/sync-memory-language-review-2026-10-24.mjs --check
```

---

## Core Design Law: Embed the Three Code Pillars via Everyday Scene Inference (Never the Original Problem Cover Story)

Every Memory Room and cipher/beacon plate must follow the **Three Code Pillars Embedding Law** (`v3.1 §1.4`):

- **Never stage the original problem description's cover story** (e.g., stock market ticker screens, abstract histogram bars, course catalog tables, or raw array equations) and **never paste code text on a wall**.
- Instead, replace the problem's surface wrapper with a **warm, everyday physical inference** that embeds the **Three Main Pillars of the Code** directly into the room's furniture and props across `foreground → midground → background`:

```mermaid
flowchart LR
  P["Original Problem Statement\n(Abstract Cover Story — Forbidden)"] -. "Discard surface wrapper;\nextract implementation pillars" .-> S["Everyday Physical Scene Inference\n(Tactile 1:12 Diorama)"]
  S --> P1["Pillar 1 · Foreground Container\nMajor Data Structure\n(e.g. Key Cabinet = HashMap,\nRod Rack + Jaws = Two Pointers,\n3-Cubby Tray = Sliding Window)"]
  S --> P2["Pillar 2 · Midground Action\nCore Implementation Idea\n(e.g. Overlong right rod overhangs\n9-unit channel -> if sum > target: r--)"]
  S --> P3["Pillar 3 · Background Guard\nBoundary & Return Harvest\n(e.g. 1-based brass slot plates 1 & 2\n-> return []int{l+1, r+1})"]
```

| Asset / Room Family | Forbidden Original Cover Story | Embedded Everyday Scene Inference | Pillar 1: Major Data Structure | Pillar 2: Core Implementation Idea | Pillar 3: Boundary Guard & Return |
|---|---|---|---|---|---|
| **Two Sum (`setting/key-cabinet`)** | Raw array `[2, 7, 11, 15]` and equation `nums[i]+nums[j]==9`. | Ness holds incoming token `7` outside the brass key cabinet while earlier hook `2` (pouch `1`) lifts on a tensioned cord to balance target plaque `9` before `7` is hung. | `seen := map[int]int{}` (brass key cabinet) | `if j, ok := seen[target-v]; ok { return []int{j, i} }` | `seen[v] = i` (hang current token only after lookup) |
| **Two Sum II (`beacon/long-arms` / Wooden Rods)** | 1-indexed sorted numbers described as an abstract search equation. | Ascending wooden rods (`2, 7, 11, 15`) sit between two sliding brass jaws over a `9`-unit channel; `2 + 15` overhangs, so Ness slides only the right jaw inward until `2` and `7` fit flush over slot plates `1` and `2`. | `l, r := 0, len(nums)-1` (opposing brass jaws on sorted rack) | `if sum > target { r-- } else if sum < target { l++ }` | `return []int{l + 1, r + 1}` (1-based brass slot plates) |
| **Sliding Window (`beacon/sliding-window` / `setting/compositor-bench`)** | Re-scanning every contiguous substring or length-`k` slice from scratch. | A polished brass window frame slides one slot right across movable-type blocks `c, b, a, e, b`: one outgoing block leaves the left rim as one incoming block enters the right rim. | `window` / `freq` map + `[l..r]` frame | `add(s[r]); while invalid { remove(s[l]); l++ }` | `best = max(best, r - l + 1)` |
| **Topological Sort (`setting/bike-stand` & `guide/topological-sort-v2.webp`)** | A university course catalog table or abstract DAG node diagram with `"LOCKED"` labels. | Assembling a bicycle from the ground up at a cast-iron stand: clamped frame `0` has zero remaining prerequisite wires, allowing Badger to mount fork `1` and release wheels `2` and chain `3`. | `indeg := make([]int, n)` + ready queue `q` | `indeg[nb]--; if indeg[nb] == 0 { q = append(q, nb) }` | `if len(order) != n { return nil }` (cycle guard) |
| **Bottom-Up vs. Top-Down DP (`beacon/big-head-bottom-up`, `beacon/tabulation-ledger`, `state/remembering-cache-hit`)** | Abstract recurrence equations `dp[i] = dp[i-1] + dp[i-2]` written on a chalkboard. | **Bottom-Up:** Bruno (3:1 waist-down lower body) stands on completed oak steps `0, 1, 2` to seat riser `3`. **Top-Down:** Leo (3:1 oversized head) plucks pre-stamped wax answer `3 → 5` from a wall scroll while a chain bars the dark recursion stair. | `dp := make([]int, n+1)` or `memo := map[int]int{}` | `dp[i] = dp[i-1] + dp[i-2]` or `if v, ok := memo[n]; ok { return v }` | Base steps `0, 1` locked at floor / `return dp[n]` |
| **Recursion Call Stack (`setting/gear-machine` & `beacon/gear-nest`)** | Call-stack frames drawn as boxes of text. | Concentric open-fronted brass gear housings (`10` outer, `5` middle, `1` inner) where an amber peg locks the innermost `1` base-case gear so torque unwinds outward `1 → 5 → 10`. | Call stack frames (`n = 10 → 5 → 1`) | Recursive descent to smaller gear + unwind multiplication | `if n <= 1 { return 1 }` (innermost locked `1` gear) |

---

## Category A — Immediate Priority Fixes & Missing Variations (P0, 8 Assets)

### A1. `beacon/big-head-bottom-up` — Bottom-Up Tabulation 3:1 Waist-Down Silhouette
- **Target Path:** `catalog/designed/assets/beacons/big-head/sheet-bottom-up-v2.5.png` (`1376x768` PNG)
- **Why Needed:** Grammar §3 defines two distinct DP body-proportion beacons: **3:1 oversized head** for top-down memoization (`sheet-v2.5.png`) and **3:1 waist-down lower body** for bottom-up tabulation. Currently only the top-down oversized-head sheet exists.
- **References:** `catalog/designed/memory-language/characters/bruno/sheet.png`, `catalog/designed/assets/beacons/big-head/sheet-v2.5.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — Laika / Wes Anderson physical set aesthetic, tactile felted wool, stitched denim, raw timber, warm tungsten key light from beside and above the doorway raking at 45°, deep focus across the entire miniature stage, 16:9.
[REFERENCE] Bruno (stocky construction foreman, yellow tinplate hard hat, hi-vis orange safety vest, leather tool belt).
[SUBJECT] Single-scene illustration in the Staircase Workshop. Bruno stands at the base of a wooden step-frame with his waist-down lower body, legs, and heavy leather work boots scaled to 3× his torso and head height (the canonical Bottom-Up Tabulation silhouette). He plants one massive boot firmly onto completed step 2 while sliding a solid oak riser block into step 3, building upward from already-completed steps 0, 1, and 2.
[GUARD] Single cohesive room scene (no multi-panel grid, no turnaround callouts). Normal-sized head and torso; unmistakable 3:1 waist-down lower body proportion.
[NEGATIVE] No oversized head, no floating thought bubbles, no multi-panel sheet dividers, no English text captions.
```

---

### A2. `beacon/tabulation-ledger` — Full-Table Bottom-Up DP Open Grid
- **Target Path:** `catalog/designed/assets/beacons/tabulation-ledger/sheet-v2.5.png` (`1376x768` PNG)
- **Why Needed:** `beacon/rolled-sheet` depicts space-optimized $O(1)$/$O(k)$ rolling DP where old rows roll into a spring-loaded brass cylinder, leaving full-table $O(n \cdot m)$ bottom-up DP without a dedicated open-grid beacon.
- **References:** `catalog/designed/memory-language/characters/bruno/sheet.png`, `catalog/designed/assets/beacons/rolled-sheet/sheet-v2.5.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — tactile basswood, brushed brass, slate tiles, warm key light at 45°, deep focus, 16:9.
[REFERENCE] Bruno (yellow hard hat, orange safety vest, 3:1 waist-down lower body proportion).
[SUBJECT] Single-scene illustration in the Ledger Draftshop. A flat, fully unrolled wooden grid ledger lies open across the central drafting table with every prior row and column cell visibly populated by carved number tiles (1, 1, 2, 3, 5). Bruno (with 3:1 waist-down lower body) stamps tile 8 into the current cell while brass arrow-clasps point directly from the two immediately preceding cells.
[GUARD] All rows remain flat and visible on the table (not rolled into a cylinder). Single cohesive scene.
[NEGATIVE] No spring-loaded rolling cylinder hiding earlier rows, no multi-panel grid, no English text labels.
```

---

### A3. `state/remembering-cache-hit` — Dedicated Cache-Hit Scene (Decouple from `beacon/big-head`)
- **Target Path:** `catalog/designed/assets/states/remembering-cache-hit/sheet-v2.5.png` (`1376x768` PNG)
- **Cipher Crop Update (`cipherArtCrops.json`):** `"state/remembering-cache-hit": { "source": "assets/states/remembering-cache-hit/sheet-v2.5.png", "crop": [200, 0, 1024, 768] }`
- **Why Needed:** Currently shares the exact same source file and crop `[200, 0, 1024, 768]` as `beacon/big-head`, producing byte-identical WebP files.
- **References:** `catalog/designed/memory-language/characters/leo/sheet.png`, `catalog/designed/assets/props/wall-scroll/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — warm amber library light, carved oak, parchment scroll, deep focus, 16:9.
[REFERENCE] Leo (young scholar, tousled brown hair, round brass spectacles, teal cable-knit sweater, khaki trousers, 3:1 oversized head).
[SUBJECT] Single-scene close interaction: Leo (with 3:1 oversized head for top-down memoization) reaches toward a hanging parchment wall-scroll where row `3 → 5` is already stamped in bright gold wax. His eyes light up in instant recognition as he plucks a pre-stamped `5` tile directly from the scroll tray while a brass safety chain bars the dark descending recursion staircase behind him.
[GUARD] Single cohesive scene, distinct from the wide staircase composition of beacon/big-head. Focus on the joyful cache-hit moment at the wall scroll.
[NEGATIVE] No multi-panel layout, no English text labels, no duplicate composition of beacon/big-head.
```

---

### A4. `state/building-from-solved-states` — Dedicated Solved-States Scene (Decouple from `beacon/rolled-sheet`)
- **Target Path:** `catalog/designed/assets/states/building-from-solved-states/sheet-v2.5.png` (`1376x768` PNG)
- **Cipher Crop Update (`cipherArtCrops.json`):** `"state/building-from-solved-states": { "source": "assets/states/building-from-solved-states/sheet-v2.5.png", "crop": [200, 0, 1024, 768] }`
- **Why Needed:** Currently shares the exact same source file and crop `[200, 0, 1024, 768]` as `beacon/rolled-sheet`, producing byte-identical WebP files.
- **References:** `catalog/designed/memory-language/characters/tya/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — warm workshop lighting, brass calipers, interlocking wooden blocks, deep focus, 16:9.
[REFERENCE] Tya (nimble acrobat-artisan, twin braided buns, coral linen tunic, 3:1 waist-down lower body proportion).
[SUBJECT] Single-scene illustration: Tya (with 3:1 waist-down lower body for bottom-up tabulation) stands beside a stepped wooden workbench where solved blocks `1`, `2`, and `3` are locked into place with glowing brass pins. She bridges two brass calipers across solved blocks `2` and `3` to seat block `5` firmly onto the next step.
[GUARD] Single cohesive scene, distinct from Leo's rolled-sheet table.
[NEGATIVE] No multi-panel contact sheet, no English text captions, no duplicate composition of beacon/rolled-sheet.
```

---

### A5. `setting/bike-stand` — Single-Scene Bike-Build Stand Workshop
- **Target Path:** `catalog/designed/assets/settings/bike-stand/sheet-v2.5.png` (`1376x768` PNG)
- **Cipher Crop Update (`cipherArtCrops.json`):** `"setting/bike-stand": { "source": "assets/settings/bike-stand/sheet-v2.5.png", "crop": [176, 0, 1024, 768] }`
- **Why Needed:** `setting/bike-stand` is the only setting in `cipherArtCrops.json` without a crop or `sheet-v2.5.png` single-scene illustration; it currently displays a raw 4-panel orthographic blueprint turnaround sheet.
- **References:** `catalog/designed/memory-language/characters/badger/sheet.png`, `catalog/designed/assets/settings/bike-stand/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — warm cycle-workshop tungsten light at 45°, oiled timber floor, cast-iron clamp stand, pegboard wall, deep focus, 16:9.
[REFERENCE] Badger (stocky badger-eared mechanic in blue denim overalls with a clean brass front buckle and no text on bib, leather tool belt).
[SUBJECT] Single-scene eye-level view of the Bike-Build Stand workshop. At center stands a heavy cast-iron bicycle assembly clamp holding an unpainted tubular steel frame (`0`). On the pegboard wall behind it, bicycle parts hang on numbered hooks (`1` fork, `2` wheels, `3` chain+pedals) connected by taut brass prerequisite wires with arrowheads showing assembly order (`0 → 1 → 2 → 3`). Badger stands beside the clamp holding the front fork (`1`), ready to mount it now that frame `0` is locked.
[GUARD] Single cohesive 16:9 interior room scene (not a 4-panel orthographic sheet). Only numbers 0, 1, 2, 3 and arrowheads.
[NEGATIVE] No multi-panel layout, no English captions, no "DIGGER" text on Badger's overalls.
```

---

### A6. `setting/compositor-bench` — Dedicated Setting Scene (Decouple from Problem Room)
- **Target Path:** `catalog/designed/assets/settings/compositor-bench/sheet-v2.5.png` (`1376x768` PNG)
- **Cipher Crop Update (`cipherArtCrops.json`):** `"setting/compositor-bench": { "source": "assets/settings/compositor-bench/sheet-v2.5.png", "crop": [176, 0, 1024, 768] }`
- **Why Needed:** Currently crops `problems/compositor-bench/sliding-window/longest-substring/variants/room-extended.png` because `assets/settings/compositor-bench/sheet.png` is a multi-panel text-labeled turnaround sheet. Quiz questions in `memoryLanguageQuizExpansion.ts` specifically reference letter blocks `c, b, a, e, b` on the bench.
- **References:** `catalog/designed/assets/settings/compositor-bench/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — letterpress printshop interior, oiled walnut composing bench, brushed brass composing stick, warm key light at 45°, deep focus, 16:9.
[REFERENCE] Canonical Compositor's Bench setting architecture.
[SUBJECT] Single-scene eye-level view of the Compositor's Bench in a letterpress workshop. Across the long grooved wooden rail sit five carved wooden movable-type blocks stamped `c`, `b`, `a`, `e`, `b` in left-to-right order. A polished brass sliding window frame encloses the contiguous unique run `c`, `b`, `a`, `e` (length `4`), with compartmentalized type drawers beneath the bench and a small slate tally plaque showing `4`.
[GUARD] Single cohesive room scene with no characters cut off at the edges. Must clearly show movable type blocks `c`, `b`, `a`, `e`, `b` in order so quiz questions remain 100% accurate.
[NEGATIVE] No multi-panel turnaround sheet, no colour swatches, no English callout text.
```

---

### A7. `setting/gear-machine` — Dedicated Setting Scene (Decouple from Problem Room)
- **Target Path:** `catalog/designed/assets/settings/gear-machine/sheet-v2.5.png` (`1376x768` PNG)
- **Cipher Crop Update (`cipherArtCrops.json`):** `"setting/gear-machine": { "source": "assets/settings/gear-machine/sheet-v2.5.png", "crop": [176, 0, 1024, 768] }`
- **Why Needed:** Currently crops `problems/gear-machine/gear-nest/prep-recursion-factorial/variants/room-extended.png` because `assets/settings/gear-machine/sheet.png` is a multi-panel text-labeled turnaround sheet. Quiz questions in `memoryLanguageQuizExpansion.ts` specifically reference nested gear boxes `10, 5, 1`.
- **References:** `catalog/designed/assets/settings/gear-machine/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — clockwork recursion workshop, riveted brass and oak housings, warm key light at 45°, deep focus, 16:9.
[REFERENCE] Canonical Gear Machine setting architecture.
[SUBJECT] Single-scene eye-level view of the Gear Machine workshop. Three open-fronted brass-and-oak gear housings are nested concentrically from outer to inner, stamped with brass numeral plaques `10` (outer housing), `5` (middle housing), and `1` (innermost base-case housing). Inside the innermost `1` housing, a glowing amber base-case peg locks the smallest gear so torque cascades back outward through `5` to `10`.
[GUARD] Single cohesive room scene with no partial characters at the frame edges. Must clearly display nested gear housings `10`, `5`, `1` for quiz compatibility.
[NEGATIVE] No multi-panel orthographic turnaround, no colour swatches, no English callout labels.
```

---

### A8. `guide/topological-sort-v2.webp` — Bicycle Frame Assembly at `bike-stand`
- **Target Path:** `web/public/assets/memory-language/guide/topological-sort-v2.webp` (`1024x1024` WebP)
- **Why Needed:** Currently depicts a corkboard with paper sticky notes and a red `"LOCKED"` stamp, violating Grammar §5a which mandates **Bicycle Frame Assembly at `bike-stand` with Badger** for Topological Sort.
- **References:** `catalog/designed/memory-language/characters/badger/sheet.png`, `catalog/designed/assets/settings/bike-stand/sheet.png`

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — warm cycle-workshop lighting, cast-iron clamp, timber pegboard, deep focus, 1:1 square.
[REFERENCE] Badger (stocky badger-eared mechanic in clean blue denim overalls without bib text, work gloves, tool belt).
[SUBJECT] Badger in the Bike-Build Stand workshop assembling a bicycle in strict dependency order: the steel frame (`0`) is clamped in the stand with its in-degree peg at `0`; Badger attaches the front wheel (`1`) while a taut brass prerequisite wire releases the chain (`2`) and pedals (`3`) on the pegboard rack.
[GUARD] Must use the canonical Bike-Build Stand bicycle assembly analogy per Grammar §5a.
[NEGATIVE] No corkboard, no paper sticky notes, no English "LOCKED" stamps, no "DIGGER" text on Badger's overalls.
```

---

## Category B — Character Cast Fixes & 15 Tactile 1:12 Stop-Motion Turnarounds

### B0. Fix `characters/badger/portrait.png` (Remove Legacy `"DIGGER"` Bib Patch)
- **Target Path:** `catalog/designed/memory-language/characters/badger/portrait.png` (`1024x1024` PNG)
- **Derived Outputs:** `web/public/assets/city-cast/badger-512.webp`, `badger-128.webp`, `web/public/assets/memory-language/cipher/owner/badger.webp`, `badger@2x.webp`
- **Why Needed:** Visual inspection found that `badger/portrait.png` still has his retired v1.2 name `"DIGGER"` stitched across his denim overall bib patch, conflicting with his canonical name **Badger** (`BADGER` in 3D gold letters at top).

```text
[STYLE] Handcrafted 1:12 miniature stop-motion character portrait — tactile felted badger fur, stitched indigo denim overalls, brushed brass buckle, warm studio rim light, 1:1 square.
[REFERENCE] catalog/designed/memory-language/characters/badger/sheet.png
[SUBJECT] Bust portrait of Badger, the sturdy graph-and-heap mechanic of Big O City, wearing his blue denim overalls with a clean brass buckle and plain stitched pocket on the chest bib (no text on bib), plaid flannel shirt sleeves rolled up, friendly determined expression.
[GUARD] Chest bib must have NO text ("DIGGER" removed). Match canonical Badger facial features and proportions.
[NEGATIVE] No "DIGGER" text on bib, no floating 3D title letters, no watermark.
```

### B1–B15. The 15 Canonical Cast Tactile 1:12 Stop-Motion Turnaround Sheets (v3.1)

Use the shared `[STYLE]` and `[GUARD]` below for all 15 sheets, substituting each character's `[REFERENCE]` and `[SUBJECT]` from the table:

```text
[STYLE] Handcrafted 1:12 miniature stop-motion character turnaround sheet — Laika / Aardman / Wes Anderson physical puppet fabrication, neutral warm grey linen backdrop, practical studio key + rim lighting, sharp macro focus showing fabric weave, wood grain, and brushed metal joints, 16:9.
[GUARD] Show 3 views (front, three-quarter action pose, side profile) of the exact same physical stop-motion puppet. Preserve canonical silhouette and color palette from the existing reference sheet.
[NEGATIVE] No glossy studio CGI plastic skin, no English text labels, no callout lines, no dimension arrows.
```

| # | Cast ID | Target Path | Tactile `[SUBJECT]` Fabrication Spec |
|---|---|---|---|
| B1 | `prof-quest` | `catalog/designed/memory-language/characters/prof-quest/sheet-v3.1-tactile.png` | **Prof. Quest** (Hashing & Key Cabinet Owner): Boiled-wool herringbone tweed coat, real brass magnifying loupe with glass lens, stitched saddle-leather satchel, carved boxwood head with soldered wire-rim spectacles and felt explorer hat. |
| B2 | `dex` | `catalog/designed/memory-language/characters/dex/sheet-v3.1-tactile.png` | **Dex** (Bitboard Switchyard Owner): Compact copper-and-steel electrical automaton fabricated from coiled heavy-gauge copper wire, brushed steel toggle-switch chest plate (`0`/`1`), vulcanized black rubber insulator boots, and warm amber glass indicator eyes. |
| B3 | `ness` | `catalog/designed/memory-language/characters/ness/sheet-v3.1-tactile.png` | **Ness** (Stack, Queue & Sliding Window Owner): Articulated beechwood puppet wearing a glazed cream porcelain apron, woven rattan tray-carrier, indigo cotton baker's tunic, and brass-clipped linen cap. |
| B4 | `leo` | `catalog/designed/memory-language/characters/leo/sheet-v3.1-tactile.png` | **Leo** (Recursion & DP Owner): Young scholar puppet with hand-tufted brown wool hair, soldered round brass spectacles, teal merino cable-knit sweater, khaki twill trousers, and a brass-capped parchment scroll tube. |
| B5 | `tya` | `catalog/designed/memory-language/characters/tya/sheet-v3.1-tactile.png` | **Tya** (Two Pointers & Pair Coordination Owner): Nimble acrobat-artisan puppet with twin braided silk hair buns pinned with brass needles, hand-dyed coral linen tunic, split-sole suede boots, and twin brass caliper ribbons. |
| B6 | `badger` | `catalog/designed/memory-language/characters/badger/sheet-v3.1-tactile.png` | **Badger** (Heaps, Graphs & Union-Find Owner): Stocky mechanic puppet with flocked charcoal-and-cream badger fur, raw selvedge indigo denim overalls (clean chest bib with brass buckles, no text), plaid flannel shirt, oiled leather tool belt, and miniature cast-iron wrench. |
| B7 | `gigabyte` | `catalog/designed/memory-language/characters/gigabyte/sheet-v3.1-tactile.png` | **Gigabyte** (Greedy Choice Owner): Clockwork automaton fabricated from anodized emerald-green aluminum chassis plates, articulated brass claw-grasper hands, faceted amber glass visor, and a visible mainspring gear backpack. |
| B8 | `buffer` | `catalog/designed/memory-language/characters/buffer/sheet-v3.1-tactile.png` | **Buffer** (Prefix / Running Accumulator Owner): Steady archivist puppet in a quilted ochre canvas coat, wearing a recessed brass abacus chest-frame with sliding bone tally beads, leather ledger belt, and wool felt beret. |
| B9 | `destiny` | `catalog/designed/memory-language/characters/destiny/sheet-v3.1-tactile.png` | **Destiny** (Binary Search & Boundary Oracle Owner): Poised oracle puppet in a midnight-blue velvet cloak embroidered with gold-thread constellations, carrying a balanced brass astrolabe staff that projects a sharp light/shadow boundary line. |
| B10 | `bruno` | `catalog/designed/memory-language/characters/bruno/sheet-v3.1-tactile.png` | **Bruno** (Free Human — Heavy Array & DP Builder): Stocky foreman puppet wearing a stamped yellow tinplate hard hat, hi-vis orange woven vest over chambray work shirt, distressed nubuck leather boots, and carrying a solid oak mallet. |
| B11 | `null` | `catalog/designed/memory-language/characters/null/sheet-v3.1-tactile.png` | **Mr. Null** (Free Cast — Absent Target / Null Sentinel): Translucent frosted smoked-acrylic and wire-frame phantom silhouette wearing a hollow blackened-brass bowler hat, with an empty circular brass zero-ring aperture through his chest. |
| B12 | `lumen` | `catalog/designed/memory-language/characters/lumen/sheet-v3.1-tactile.png` | **Lumen** (Free Human — Tree Depth & Ray Tracer): Surveyor puppet with a hand-blown warm tungsten filament lantern headpiece, waxed olive canvas coat, and a weighted brass plumb-bob line for measuring tree depth. |
| B13 | `ben` | `catalog/designed/memory-language/characters/ben/sheet-v3.1-tactile.png` | **Ben** (Free Human — Interval & Reach Runner): Sprinter puppet in a striped vintage cotton athletic jersey, brass stopwatch lanyard, articulated spring-steel running spikes, and a numbered cedar relay baton. |
| B14 | `link` | `catalog/designed/memory-language/characters/link/sheet-v3.1-tactile.png` | **Link** (Free Human — Pointer & Node Coupler): Coupler-smith puppet in a riveted cowhide leather apron, heavy canvas gauntlets, carrying forged iron carabiner hooks, braided hemp rope coils, and brass coupling tongs. |
| B15 | `h` | `catalog/designed/memory-language/characters/h/sheet-v3.1-tactile.png` | **H** (Free Human — Heuristic & Hash Probe Scout): Scout puppet in a tartan wool cape, stamped leather index-tab bandolier, brass magnifying monocle, and twin L-shaped brass divining rods for probing next open slots. |

---

## Category C — 22 Legacy Multi-Panel / Mannequin Beacons (`beacon/*` → `sheet-v2.5.png`)

All 22 beacons below currently crop a legacy multi-panel turnaround sheet (several containing non-canonical wooden mannequins or English labels). Generate each at `1376x768` PNG using the shared `[STYLE]` and `[NEGATIVE]` blocks below:

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — Laika / Wes Anderson physical set aesthetic, tactile natural materials, warm key light from beside and above the doorway at 45°, deep focus across the entire miniature stage, 16:9.
[GUARD] Single cohesive room scene (no multi-panel dividers, no inset boxes). Use only the named canonical character and physical mechanism.
[NEGATIVE] No wooden artist mannequins, no multi-panel contact sheets, no English text labels or callouts.
```

| # | Beacon ID | Target Path | Canonical Performer & Setting | Single-Scene `[SUBJECT]` Prompt |
|---|---|---|---|---|
| C1 | `beacon/gear-nest` | `catalog/designed/assets/beacons/gear-nest/sheet-v2.5.png` | **Leo** in `gear-machine` | Leo stands beside three concentric open-fronted brass-and-oak gearboxes (`3` outer, `2` middle, `1` inner). He locks a glowing amber peg into the innermost `1` gear, causing the nested gear teeth to engage outward in cascade. |
| C2 | `beacon/minions` | `catalog/designed/assets/beacons/minions/sheet-v2.5.png` | **Leo** in `pantry-run` | Leo stands at a split oak sorting bench while two half-scale wind-up clockwork apprentice figures independently sort left tray `[2, 5]` and right tray `[1, 4]` before sliding them into the central merge chute. |
| C3 | `beacon/greedy-grab` | `catalog/designed/assets/beacons/greedy-grab/sheet-v2.5.png` | **Gigabyte** in `pantry-run` | Gigabyte extends his articulated brass claw to seize the largest gold-stamped weight (`9`) from the front of a sorted wooden rack, locking it immediately into his collection tray without looking back at smaller weights (`4`, `2`). |
| C4 | `beacon/sad-return` | `catalog/designed/assets/beacons/sad-return/sheet-v2.5.png` | **Leo** in `branching-hallway` | Leo steps backward out of a dead-end stone alcove blocked by a heavy iron grate, unspooling his red breadcrumb yarn back to the previous hallway fork and lifting his last wooden choice token (`7`) off the floor slot. |
| C5 | `beacon/too-hot-too-cold` | `catalog/designed/assets/beacons/too-hot-too-cold/sheet-v2.5.png` | **Destiny** in `pantry-run` | Destiny plants her brass astrolabe staff at the middle jar (`5`) of a sorted shelf (`1, 3, 5, 7, 9`); a cool blue shadow falls across the rejected left half (`1, 3`) while warm amber light illuminates the surviving right half (`7, 9`). |
| C6 | `beacon/split-staircase` | `catalog/designed/assets/beacons/split-staircase/sheet-v2.5.png` | **Destiny** in `staircase-workshop` | Destiny stands at the landing of a stepped wooden staircase where lower steps (`1, 2, 3`) are unpainted raw pine and upper steps (`4, 5, 6`) are lacquered gold; her brass boundary rod rests squarely in the seam between step `3` (last false) and step `4` (first true). |
| C7 | `beacon/two-windows` | `catalog/designed/assets/beacons/two-windows/sheet-v2.5.png` | **Ness** in `pantry-run` | Ness operates two parallel sliding brass window frames mounted on upper and lower wooden rails (`[1, 3, 5]` and `[2, 3, 6]`), locking a vertical brass alignment pin where both windows frame matching tile `3`. |
| C8 | `beacon/sliding-window` | `catalog/designed/assets/beacons/sliding-window/sheet-v2.5.png` | **Ness** in `compositor-bench` | Ness slides an adjustable brushed-brass window frame rightward along a grooved walnut rail of numbered tiles (`2, 1, 5, 1, 3`), admitting tile `3` on the right while ejecting tile `2` on the left. |
| C9 | `beacon/two-walkers` | `catalog/designed/assets/beacons/two-walkers/sheet-v2.5.png` | **Tya** in `chain-workshop` | Tya guides two mechanical walker figures along a linked track of brass floor medallions: a tortoise-geared slow walker stepping 1 link at a time and a hare-sprung fast walker bounding 2 links ahead. |
| C10 | `beacon/looping-footprints` | `catalog/designed/assets/beacons/looping-footprints/sheet-v2.5.png` | **Tya** in `garden-maze` | Tya kneels at the stone junction where a loop of glowing chalk footprints closes back onto node `3`, locking a brass caliper across the exact entry stone where the slow and fast footprint trails converge. |
| C11 | `beacon/taller-arrival` | `catalog/designed/assets/beacons/taller-arrival/sheet-v2.5.png` | **Ness** in `pantry-run` | Ness slides a tall ceramic pillar (`7`) onto a brass monotonic rack; its spring-loaded caliper arm automatically sweeps shorter waiting pillars (`3`, `5`) off the rail into a padded catch basket while pillar `8` remains standing to the left. |
| C12 | `beacon/lamp-carrier` | `catalog/designed/assets/beacons/lamp-carrier/sheet-v2.5.png` | **Badger** in `garden-maze` | Badger advances down a single deep stone corridor carrying a warm brass oil lantern, unspooling a taut red wool thread behind him and hanging numbered brass visit-tags (`1`, `2`, `3`) on each archway before any side branch is explored. |
| C13 | `beacon/shortest-rope` | `catalog/designed/assets/beacons/shortest-rope/sheet-v2.5.png` | **Badger** in `rope-bridge-canyon` | Badger stands at canyon pillar `A` comparing two rope bridges to pillar `C`: a slack, looping direct rope marked `7` and a taut, straight two-span rope through pillar `B` marked `2 + 3 = 5`, clamping the brass turnbuckle onto the taut `5` route. |
| C14 | `beacon/long-arms` | `catalog/designed/assets/beacons/long-arms/sheet-v2.5.png` | **Tya** in `pantry-run` | Tya stands behind a long 6-slot oak counter with telescoping articulated brass-and-wood reach arms spanning to the far-left slot (`1`) and far-right slot (`8`), sliding both pointers inward simultaneously toward the center. |
| C15 | `beacon/shuffled-deck` | `catalog/designed/assets/beacons/shuffled-deck/sheet-v2.5.png` | **Leo** in `branching-hallway` | Leo stands before a three-lane wooden permutation chute where carved tiles `1`, `2`, `3` swap positions across branching brass switch-tracks to populate six distinct ordered output trays below. |
| C16 | `beacon/null-doorway` | `catalog/designed/assets/beacons/null-doorway/sheet-v2.5.png` | **Mr. Null** in `tree-courtyard` | At the bottom leaf node (`4`) of a timber-and-glass courtyard tree, two small open archways lead left and right; translucent frosted-acrylic **Mr. Null** stands framed inside the empty doorways holding a brass `0` base-case ring. |
| C17 | `beacon/booking-board` | `catalog/designed/assets/beacons/booking-board/sheet-v2.5.png` | **Ben** in `hotel-booking-board` | Ben slides horizontal cedar interval bars (`[1, 4]`, `[2, 6]`, `[8, 10]`) along a brass timeline pegboard, snapping overlapping bars `[1, 4]` and `[2, 6]` together with a brass coupler into a single `[1, 6]` span. |
| C18 | `beacon/tile-march` | `catalog/designed/assets/beacons/tile-march/sheet-v2.5.png` | **Bruno** in `tiled-mosaic-floor` | Bruno (with 3:1 waist-down lower body) steps onto mosaic floor tile `(2, 2)`, where two inlaid brass channels feed directly from the top neighbor `(1, 2)` stamped `3` and left neighbor `(2, 1)` stamped `3` to lock tile `6` into place. |
| C19 | `beacon/barrier` | `catalog/designed/assets/beacons/barrier/sheet-v2.5.png` | **Bruno** in `tiled-mosaic-floor` | On the mosaic grid floor, a heavy cast-iron bollard and crossed timber barrier seal off blocked cell `(1, 1)` with a brass `0` plaque, forcing the glowing amber path channels to route cleanly around its top and left edges. |
| C20 | `beacon/family-table` | `catalog/designed/assets/beacons/family-table/sheet-v2.5.png` | **Badger** in `banquet-hall` | Badger pulls a heavy brass cable to slide two round oak banquet tables (`{1, 2}` and `{3, 4}`) together until their magnetic rim-collars snap shut under a single shared overhead chandelier banner (`1`). |
| C21 | `beacon/re-link` | `catalog/designed/assets/beacons/re-link/sheet-v2.5.png` | **Link** in `chain-workshop` | Link uses insulated brass coupling tongs to unhook the iron chain arrow between nodes `2 → 3` and snap it onto a waiting overhead suspension hook before re-fastening it backward to node `1` (`2 → 1`), keeping node `3` tethered so the chain never drops. |
| C22 | `beacon/open-machine` | `catalog/designed/assets/beacons/open-machine/sheet-v2.5.png` | **Prof. Quest** in `blueprint-draftshop` | Prof. Quest stands beside a cutaway glass-and-brass data appliance that combines a keyed hash index cabinet on the left with a doubly-linked brass conveyor rail on the right, showing the internal coupling between key lookup and $O(1)$ recency reorder. |

---

## Category D — 10 Palace Wings & 12 Weird Data Structure Appliances (v3.1)

All Category D assets use the canonical **v3.1 Handcrafted 1:12 Miniature Diorama** `[STYLE]` block at `1376x768` PNG:

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama photograph — Laika / Wes Anderson / Aardman physical set aesthetic, tactile natural materials (kiln-fired brick, raw basswood, brushed brass, felted wool, hand-blown glass, matte ceramic, stitched linen), practical miniature tungsten and daylight lighting from the doorway at 45°, deep focus across the entire miniature stage, 16:9.
[NEGATIVE] No generic glossy CGI plastic, no floating HUDs, no English text captions except physical engraved numerals, single letter tiles, and arithmetic symbols.
```

### D1–D10. The 10 Palace Wings (`catalog/designed/assets/wings/<id>/sheet-v3.1.png`)

1. **`wing-01-linear-pantry` (The Linear Pantry & Apothecary):** Whitewashed lime-plaster larder with numbered oak apothecary cubbies (`0`–`7`), recessed brass floor rails for two-pointer calipers, and a counter-mounted sliding brass window frame.
2. **`wing-02-key-hall` (The Timber Key Hall & Registry):** High-ceilinged Georgian timber hall lined with numbered brass key-hooks, pneumatic complement lookup tubes, and a central leather-bound registry desk under a magnifying glass crane.
3. **`wing-03-chain-foundry` (The Chain Foundry & Coupling Yard):** Brick-and-iron workshop with suspended overhead safety hooks, numbered brass floor medallions linked by detachable iron arrow-chains, and a two-speed tortoise/hare test track.
4. **`wing-04-spring-well` (The Spring-Well & Monotonic Silo):** Vertical timber-and-brass tower room housing a calibrated coil-spring LIFO plate well, a transparent one-way FIFO acrylic chute, and a guillotine caliper monotonic rack.
5. **`wing-05-arboretum-atrium` (The Glass Arboretum & Canopy Atrium):** Victorian wrought-iron and leaded-glass conservatory where numbered timber platforms branch downward from a root gallery to leaf balconies with `Mr. Null` base-case archways.
6. **`wing-06-canyon-cartography` (The Suspension Canyon & Signal Works):** Sandstone miniature canyon spanned by weighted rope bridges with turnbuckle tensioners, brass in-degree lockboxes, and magnetic union-find chandeliers.
7. **`wing-07-clockwork-conservatory` (The Clockwork Conservatory & Stair Hall):** Split-level workshop combining concentric brass recursion gearboxes on the upper gallery with a solid oak bottom-up tabulation staircase and parchment memoization wall-scrolls below.
8. **`wing-08-astrolabe-observatory` (The Astrolabe Observatory & Split Vault):** Domed stone-and-brass observatory where a central astrolabe casts a razor-sharp light/shadow boundary across a stepped sorted gallery.
9. **`wing-09-copper-switchyard` (The High-Voltage Copper Switchyard):** Industrial slate-and-copper control room with 8-bit knife-switch banks (`0`/`1`), sliding bit-shift rails, XOR comparatorbridges, and mechanical mutex turnstiles.
10. **`wing-10-amber-scriptorium` (The Amber Scriptorium & Bell-Jar Lab):** Quiet monastic laboratory where immutable data structures are cast in clear golden Baltic amber blocks, pure functions operate via external pantograph arms through sealed glass bell jars, and lazy streams cross counterweight drawbridges.

### D11–D22. The 12 Weird Data Structure Appliances (`catalog/designed/assets/appliances/<id>/sheet-v3.1.png`)

1. **`appliance-01-spring-loaded-plate-well` (LIFO Stack):** Vertical brass cylinder with a calibrated coil spring that sinks under each added ceramic plate so only the top plate sits flush with the rim grab-ring.
2. **`appliance-02-one-way-glass-chute` (FIFO Queue):** Inclined transparent acrylic tube with an entry funnel at the rear and a ratcheted escapement gate at the front so elements exit strictly in arrival order.
3. **`appliance-03-guillotine-caliper-rack` (Monotonic Stack):** Horizontal brass rail where each incoming block slides under a height-sensing caliper bar that automatically trips trapdoors beneath any shorter blocks ahead of it.
4. **`appliance-04-buoyancy-cascade-tank` (Binary Heap):** Branched glass water-column tree where hollow brass spheres of different densities physically float or sink across parent-child valves until the lightest (min-heap) sphere crowns the apex dome.
5. **`appliance-05-pneumatic-signpost-tree` (Prefix Trie):** Multi-way brass tube manifold where dropping lettered wooden balls (`C`, `A`, `T`) flips sequential directional vanes down shared prefix conduits and raises a brass star flag at terminal word sockets.
6. **`appliance-06-whippletree-balance-beam` (Segment Tree):** Hierarchical tiered oak balance-beam rig where pairs of leaf pans hang from mid-level beams (`[0..1]`, `[2..3]`) that in turn hang from a master root scale (`[0..3]`), updating ancestor sum gauges instantaneously.
7. **`appliance-07-power-of-two-cascade-troughs` (Fenwick / Binary Indexed Tree):** Stepped wooden water-trough array where odd indices hold single-cell cups (`1`) and power-of-two indices hold wide spanning reservoirs (`2`, `4`, `8`) connected by lowest-set-bit overflow spouts.
8. **`appliance-08-magnetic-collar-chandelier` (Disjoint Set / Union-Find):** Ceiling grid of suspended brass cables where merging two groups snaps their magnetic root collars directly onto the single highest boss ring (path compression).
9. **`appliance-09-spring-return-conveyor-rail` (LRU Cache):** Fixed-width 4-slot brass roller track coupled to a key cabinet; touching any slot yanks that canister to the front `MRU` stop while the oldest canister at the `LRU` tail drops off the edge when a 5th arrives.
10. **`appliance-10-multi-film-stencil-lantern` (Bloom Filter):** Brass projection lantern housing overlapping perforated celluloid bit-discs; inserting an item punches `k` holes so a clean blocked beam proves `100% ABSENT` while a passing beam signals `PROBABLY PRESENT`.
11. **`appliance-11-express-catwalk-scaffold` (Skip List):** Multi-tier timber catwalk above a ground-level linked track, with express upper bridges spanning 4-node and 2-node leaps so a runner bounds across high spans before descending to exact local steps.
12. **`appliance-12-wrap-around-carousel-drum` (Circular Ring Buffer):** Revolving 8-slot wooden drum with a green `HEAD` intake chute and red `TAIL` discharge arm chasing each other around the circumference without shifting any stored blocks.

---

## Category E — 8 Programming Paradigm Paradoxes (`catalog/designed/assets/paradigms/<id>/sheet-v3.1.png`)

1. **`paradigm-01-race-condition-split-stencil` (Concurrency — Unsynchronized Race Condition):** Two clockwork arms (`Thread A` and `Thread B`) simultaneously stamp a shared unguarded slate counter (`5`) without engaging the brass turnstile lock, slamming their ink pads together to overwrite `6` instead of `7`.
2. **`paradigm-02-promise-future-hollow-resin-mold` (Async — Promises & Futures):** Ness places a hollow transparent glass mold stamped with a brass voucher ring onto the downstream assembly conveyor so pipeline gears continue assembling around the placeholder until a pneumatic chute delivers the glowing amber value into the mold.
3. **`paradigm-03-reactive-backpressure-float-valve` (Reactive Streams — Backpressure):** A fast upper hopper pours glass marbles into a narrow lower sorting trough; as the trough fills to capacity `4`, a rising cork float-lever mechanically throttles the upper hopper's intake gate to match downstream drain speed.
4. **`paradigm-04-deadlock-crossed-socket-wrenches` (Concurrency — Circular Wait Deadlock):** Two mechanics stand frozen at a twin-bolt flange: left mechanic grips the `Hex Wrench` in his left hand while reaching his chained right cuff toward the `Square Socket`; right mechanic grips the `Square Socket` while reaching for the `Hex Wrench`. Beside them, a canonical ordering rack (`1: Hex → 2: Square`) shows the deadlock-free protocol.
5. **`paradigm-05-immutability-amber-tree-grafting` (Functional — Persistent Structural Sharing):** An existing binary tree of numbered wooden nodes is encased in solid golden Baltic amber; to update leaf `4 → 9`, Leo grafts a fresh wooden root-to-leaf spine (`root' → right' → 9`) outside the amber whose left brass struts clip directly onto the unchanged original left subtree inside the amber.
6. **`paradigm-06-pure-function-sealed-bell-jar` (Functional — Referential Transparency):** A precision brass gear-calculator sits hermetically sealed inside a thick glass bell jar with zero external wires or pipes; input tile `3` enters through a mechanical pantograph collar on the left and deterministically stamps output tile `9` on the right while a memoization rack beside the jar swaps `f(3)` directly for `9`.
7. **`paradigm-07-lazy-evaluation-counterweight-drawbridge` (Functional — Lazy Thunk Evaluation):** An infinite canyon bridge consists of folded vertical timber planks held up by wax-sealed counterweight thunks; only the plank directly beneath Tya's boot swings flat and computes its number tile (`1, 1, 2, 3, 5`), while all downstream planks remain uncomputed in the mist.
8. **`paradigm-08-monadic-bind-railway-shunt-tube` (Type Systems — Monadic Bind / Result Railway):** Two parallel pneumatic brass tubes (`Ok` upper polished brass track with processing stations; `Err` lower red-enamel bypass track) run across the wall; when station `2` encounters a `÷ 0` block, an automatic gravity flap shunts the capsule cleanly into the lower `Err` tube, bypassing stations `3` and `4` untouched.

---

## Category F — 40 Legacy Multi-Panel Props (`prop/*`) & 10 Remaining Multi-Panel States (`state/*`)

When upgrading the remaining 40 `prop/*` sheets (`catalog/designed/assets/props/<id>/sheet.png` → `sheet-v2.5.png`) and 10 `state/*` sheets (`catalog/designed/assets/states/<id>/sheet.png` → `sheet-v2.5.png`), apply the following template at `1376x768` PNG:

```text
[STYLE] Handcrafted 1:12 miniature stop-motion diorama close-up — Laika / Wes Anderson physical prop photography, tactile natural materials (oiled hardwood, brushed brass, hand-blown glass, stitched leather, woven wool), warm directional key light at 45°, deep focus across the entire miniature stage, 16:9.
[REFERENCE] Canonical prop/state specification from web/docs/memory-room-grammar.md (§2–§8) and catalog/designed/assets/asset-index.json.
[SUBJECT] Single cohesive in-room close-up showing the physical prop or state in active mechanical operation within its canonical setting, with only numerical/single-letter data tokens visible.
[GUARD] Single unified scene (no 4-panel or 6-panel orthographic turnaround grid, no inset callout boxes, no wooden artist mannequins).
[NEGATIVE] No multi-panel dividers, no colour swatches, no English text labels or dimension arrows.
```

