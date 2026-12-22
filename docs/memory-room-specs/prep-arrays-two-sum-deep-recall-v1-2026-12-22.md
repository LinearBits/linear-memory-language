# Memory Room — Two Sum (`prep-arrays-two-sum`) — Deep Recall v1

> **Wing:** The Sunlit Linear Pantry & Workshop Runways · **Setting:** `key-cabinet` · **Kit:** `magnifying-glass`  
> **Problem:** Two Sum · Easy · Hash Map (One-Pass Complement Lookup) · Time: $O(n)$ expected · Space: $O(n)$  
> **Status:** `test` (Pilot for user review — non-destructive candidate; does not replace existing published specs)  
> **Reference Rooms Used:**
> - Old v2 room & plate: [`catalog/designed/problems/key-cabinet/magnifying-glass/prep-arrays-two-sum/prompt.md`](../../catalog/designed/problems/key-cabinet/magnifying-glass/prep-arrays-two-sum/prompt.md) & `two-sum-shared-cabinet-refined-v1.webp` (`variants/room-audit-scene-texture-v3.png`)
> - Published v3.1 depth room: [`arrays-two-sum-depth-v4-2026-10-28.md`](arrays-two-sum-depth-v4-2026-10-28.md)
> - Companion brute-force room: [`two-sum-brute-force-second-solution-v1-2026-11-08.md`](two-sum-brute-force-second-solution-v1-2026-11-08.md)
> - Superseded Dec 22 draft (fixed cast drift + empty plate): [`two-sum-v2.md`](two-sum-v2.md) & `two-sum-v2-diorama-v1.png`
> - Canonical cast sheets: [`prof-quest.md`](../../catalog/designed/memory-language/characters/prof-quest/prof-quest.md), [`destiny.md`](../../catalog/designed/memory-language/characters/destiny/destiny.md)

---

## What Changed vs. Old Rooms (Why This Room Retrieves More Code)

1. **Key-vs-value direction made physically unmistakable (`seen[v] = i`, never `seen[i] = v`):** Each brass hook shaft carries the large wooden **value** tag (`11`, `2`, `15`) as its grabbing handle; the **zero-based index** (`0`, `1`, `2`) hangs *tucked inside* the smaller dangling grey pouch stamped with its numeral. You grab by value to read the hidden index.
2. **Exact subtraction order (`target - v`, never `v - target`):** Instead of only showing `2+7=9` on the lens, a plumb cord from target medallion `9` connects directly to the magnifying rim showing `9-7=2` — visually triggering the exact lookup expression `seen[target - v]`.
3. **Check-BEFORE-insert invariant (#1 Two Sum bug — self-pairing when `target = 2 * v`):** An empty open brass hook for arriving `7` waits on the far right edge of the cabinet **behind a closed brass flip-latch**, proving `7` cannot hang before the complement lookup finishes.
4. **Return order & index-vs-value proof (`[j, i]`, never `[i, j]` or `[2, 7]`):** The lifted `2`-hook's pouch `1` threads the **left** ring of the twin twine clasp, and arriving `7`'s small index plate `3` threads the **right** ring, locking the brass result tag `[1,3]` (small index numerals, never the big wooden values `2` and `7`).
5. **Miss path + `nil` fallback:** Quiet earlier misses `11` (pouch `0`) and `15` (pouch `2`) visibly sit racked on their hooks with warm patina (proving past `seen[v] = i` inserts), while the sunlit archway exit shelf holds an empty velvet tray with a hollow `Ø` cap for the `return nil` / `None` fallback.
6. **Space complexity friction (`O(n)` vs Two Sum II's `O(1)`):** The freestanding lattice cabinet grows one hook-and-pouch slot per past element across the input aisle — visibly contrasting with Two Sum II's sorted pantry (zero cabinet).
7. **Canonical cast restored:** Fixes `two-sum-v2.md` / `two-sum-v2-diorama-v1.png` — restores **Prof. Quest** (white hair, forehead goggles, khaki expedition jacket, giant backpack) and **Destiny** (tiny russet chibi devil, auburn hair, short charcoal horns, amber eyes, one small fang, ragged charcoal vest/trousers, arrow-tipped tail).

---

## Room Specification (YAML)

```yaml
room:
  problem: prep-arrays-two-sum
  id: prep-arrays-two-sum-deep-recall-v1-2026-12-22
  source_room_id: prep-arrays-two-sum
  grammar: v3.1
  asset_version: v1
  # planned plate (blocked on image-generator 503 capacity): /assets/memory-scene-previews/prep-arrays-two-sum-deep-recall-v1-2026-12-22.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: >
      One continuous green-moss walkway of n arrivals paired with a wall-mounted
      key cabinet that adds up to n brass hooks and index pouches; each lookup
      reaches one hook directly in O(1) expected time with zero re-scanning.

  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: key-cabinet
  setting_line: >
    Timber-panelled sunlit entry workshop hall with a wide low freestanding
    open-lattice pine key cabinet (brass hooks labeled by value with dangling
    zero-based index pouches), a compact four-slot unsorted floor tray, a
    closed umbrella stand, a neutral one-stripe jute rug, a continuous green
    moss aisle leading to a bright indoor garden archway, and an ajar boarded
    trap door on the near right wall.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug sits a shallow carved walnut input
      tray reading exactly [11, 2, 15, 7] left to right (visibly unsorted), with
      four smaller aligned brass index plates [0, 1, 2, 3] tucked beneath each
      slot. Slot 3 is bright and empty because value 7 has just been lifted up
      into Quest's hand; a tiny brass plate 3 stays seated at slot 3 and a twin
      tag 3 accompanies arriving 7. Beside the cabinet stands the dark umbrella
      stand; across the right floor a splintered board frames the ajar trap door.
    midground: >
      Overhead, one heavy antique-brass medallion stamped 9 hangs directly above
      the freestanding open-lattice key cabinet. On the cabinet's hooks hang the
      three already-scanned values: hook 11 (quiet, grey pouch stamped 0),
      hook 2 (ACTIVE — lifting upward off its pin on a taut vibrating twine
      cord, grey pouch stamped 1 dangling underneath), and hook 15 (quiet, grey
      pouch stamped 2). On the right upright sits one EMPTY hook shielded by a
      closed brass flip-latch, keeping arriving wooden tag 7 (index stamp 3)
      physically barred from hanging before the check completes. Prof. Quest
      leans over the cabinet in a flustered recoil, peering through a
      dinner-plate magnifying glass rimmed with an etched 9-7=2 brass sighting
      notch; stored 2 and arriving 7 have knotted together against the glass,
      clicking a brass clasp stamped [1,3] (pouch 1 on the left ring, plate 3
      on the right ring).
    background: >
      A continuous broad ribbon of green moss and low clover runs straight down
      the vaulted timber hallway (O(n) single pass) toward a bright sunlit
      garden archway. Inside the sunlit arch rests a small walnut exit shelf
      bearing a velvet-lined tray beside a hollow brass cap stamped Ø (the
      return nil / None fallback if no complement ever answers).

  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        label: Initialize cabinet & scan unsorted array
        height_ratio: 0.44
        width_ratio: 0.44
        code_mapping: "seen := map[int]int{}; for i, v := range nums {"
        visible_proof: >
          The unsorted tray [11,2,15,7] sits above plates [0,1,2,3]; earlier
          misses 11->0, 2->1, and 15->2 already rest quietly on lattice hooks
          as value handles carrying tucked index pouches.
        handoff: >
          Before step i=3 arrives, seen holds exactly the prior indices
          {11:0, 2:1, 15:2} — never the current element 7.
      - zone: midground
        label: Lookup complement before insert
        height_ratio: 0.72
        width_ratio: 0.72
        code_mapping: "if j, ok := seen[target-v]; ok { return []int{j, i} }"
        visible_proof: >
          Target weight 9 feeds the lens notch 9-7=2. Only hook 2 lifts off its
          pin to meet arriving 7 while the empty hook on the right stays sealed
          behind a brass flip-latch. Pouch 1 joins the left ring and index plate
          3 joins the right ring to clasp [1,3].
        handoff: >
          On a hit, return the stored earlier index j before current index i,
          guaranteeing j < i and never returning the raw values [2,7].
      - zone: background
        label: Store miss after check; nil if exhausted
        height_ratio: 1
        width_ratio: 1
        code_mapping: "seen[v] = i; } return nil"
        visible_proof: >
          If no hook had answered, Quest would flip open the right brass latch
          and hang (v -> i) on the cabinet; past the last slot, the sunlit exit
          shelf waits with its hollow Ø cap.
        handoff: >
          Every missed element expands the cabinet by one slot (O(n) space) as
          the single moss walkway reaches the archway (O(n) time).

  worked_trace:
    input: "nums = [11, 2, 15, 7], target = 9"
    three_stages:
      - "i=0 (v=11, need -2): -2 not in {} -> latch opens, hang 11 with pouch 0; seen={11:0}. i=1 (v=2, need 7): 7 not in {11:0} -> hang 2 with pouch 1; seen={11:0, 2:1}."
      - "i=2 (v=15, need -6): -6 not in {11:0, 2:1} -> hang 15 with pouch 2; seen={11:0, 2:1, 15:2}."
      - "i=3 (v=7, need 9-7=2): 2 FOUND in seen at pouch j=1 while right hook stays latched -> clasp [1, 3] and return immediately."

  causal_inference:
    visual_paradox: >
      Stored wooden tag 2 leaps straight up off its lattice hook on a taut twine
      cord and slams against arriving tag 7 behind Prof. Quest's magnifying
      glass, while hooks 11 and 15 hang stone-still and arriving 7's own empty
      hook stays snapped shut behind a brass flip-latch.
    constraint_question: >
      Why does ONLY hook 2 answer arriving 7, why is the index tucked inside the
      pouch under each value tag, and why is 7 physically locked out of its own
      empty hook until after Quest looks through the lens?
    invariant_rule: >
      At iteration i, the cabinet `seen` maps ONLY previously visited values to
      their zero-based indices (value -> index). Each arrival v requests one
      unique complement (target - v) in O(1) expected time BEFORE inserting
      itself, preventing self-pairing (j != i) and guaranteeing return order
      [j, i] as indices rather than values.
    code_mapping: >
      seen := map[int]int{}
      for i, v := range nums {
          if j, ok := seen[target-v]; ok {
              return []int{j, i}
          }
          seen[v] = i
      }
      return nil
    counterfactual:
      scenario: >
        What if Quest flipped open the brass latch and hung arriving tag v on
        its hook BEFORE checking target - v (e.g., nums = [3, 2, 4], target = 6,
        or nums = [7, ...], target = 14)?
      consequence: >
        The arriving tag would answer itself immediately on its brand-new hook
        (6 - 3 = 3), snapping its own pouch to itself and wrongly returning
        [0, 0] — violating the distinct-elements rule.

  extra_inferences:
    - id: key-vs-value-direction
      question: "Do I write `seen[v] = i` or `seen[i] = v`?"
      visual_cue: "Value tags (11, 2, 15) sit on the outer hook shaft; index plates (0, 1, 2) hang hidden inside the grey pouch beneath."
      rule: "Key by what you search for (complement value `target - v`); store what you must return (zero-based index `i`)."
      bug_prevented: "Inverting map key and value (`seen[i] = v`), which breaks complement lookup."
    - id: subtraction-order
      question: "Which way do I subtract inside `seen[...]`?"
      visual_cue: "Overhead brass weight 9 drops a cord straight onto the lens rim etched `9-7=2`, tugging hook 2."
      rule: "Always compute `target - v` (never `v - target`, never `target + v`)."
      bug_prevented: "Sign errors returning negative complements on positive targets."
    - id: check-before-insert
      question: "Why check `seen[target - v]` before executing `seen[v] = i`?"
      visual_cue: "The empty right-side hook sits behind a closed brass flip-latch while Quest looks through the lens."
      rule: "Checking first guarantees distinct indices (`j < i`) AND still handles real duplicates like `[3, 3], target = 6`."
      bug_prevented: "Self-pairing bug (`[0, 0]` on `[3, 2, 4], target = 6`)."
    - id: indices-not-values-order
      question: "What goes into the returned pair, and in what order?"
      visual_cue: "Hook 2's pouch `1` threads the LEFT ring; arriving 7's index plate `3` threads the RIGHT ring -> brass clasp `[1,3]`."
      rule: "Return `[seen[target - v], i]` (earlier index `j` first, current index `i` second) — never `[2, 7]` and never `[3, 1]`."
      bug_prevented: "Returning element values instead of indices or swapping order."
    - id: unsorted-no-sort-needed
      question: "Why don't I sort the array like Two Sum II?"
      visual_cue: "The tray stays visibly jumbled `[11, 2, 15, 7]` on the rug; sorting would scramble the zero-based brass index plates `[0, 1, 2, 3]`."
      rule: "Original indices must be preserved, so hash-map lookup keeps O(n) time without sorting's O(n log n) cost or index remapping."
      bug_prevented: "Sorting in place and losing original indices, or confusing Two Sum (unsorted, O(n) space) with Two Sum II (sorted, O(1) space)."
    - id: miss-insert-and-nil-guard
      question: "What happens on a miss and when no pair exists?"
      visual_cue: "Earlier misses `11` (pouch `0`) and `15` (pouch `2`) hang quietly with patina; the far exit shelf holds a hollow `Ø` cap."
      rule: "On every miss, insert `seen[v] = i` and advance; after the loop ends with no hit, return `nil` (Go) / `None` (Python)."
      bug_prevented: "Forgetting to store missed values or failing to return an explicit empty sentinel."

  edge_case_probes:
    - case: "Duplicate valid pair: nums = [3, 3], target = 6"
      trace: "i=0 checks 3 in {} (miss) -> hangs 3:0. i=1 checks 3 in {3:0} (HIT!) -> returns [0, 1] before overwriting key 3."
      lesson: "Check-before-insert also saves you from overwriting the earlier duplicate index!"
    - case: "Half-target trap: nums = [3, 2, 4], target = 6"
      trace: "i=0 checks 3 in {} (miss) -> hangs 3:0. i=1 hangs 2:1. i=2 checks 2 in {3:0,2:1} (HIT!) -> returns [1, 2]."
      lesson: "Closed flip-latch stops index 0 (`3`) from matching itself."
    - case: "Negatives & zero: nums = [-3, 4, 3, 90], target = 0"
      trace: "i=0 hangs -3:0. i=2 checks 0 - 3 = -3 (HIT!) -> returns [0, 2]."
      lesson: "Hooks work for negative and zero numbers identically; never filter `v > target` (that fails with negatives!)."
    - case: "No matching pair: nums = [1, 2, 5], target = 10"
      trace: "All three hang on the cabinet; loop exits to the sunlit shelf's hollow `Ø` cap -> returns nil / None."
      lesson: "Always specify the post-loop fallback return."
    - case: "One-pass vs brute-force trade-off"
      trace: "Hash map: O(n) time, O(n) space (this hall + cabinet). Nested loop: O(n²) time, O(1) space (Destiny's trap door / brute-force companion room)."
      lesson: "Know both approaches and articulate the time-space trade-off in interviews."

  anchor:
    technique: one-pass-hash-map-complement-lookup
    performer: prof-quest
    action: >
      Prof. Quest leans forward with knees bent, bracing the dinner-plate
      magnifying glass with his left hand while holding arriving wooden tag 7
      (with dangling brass index plate 3) in his right hand — his wooden brush
      frozen low beneath the latched empty hook — as stored tag 2 leaps up and
      knocks flush against 7 behind the 9-7=2 lens rim.
    apparatus: >
      open-lattice pine key cabinet with value hooks, dangling zero-based index
      pouches, a closed brass flip-latch shielding the empty arrival hook,
      target medallion 9 suspended overhead, and a dinner-plate magnifying glass
      etched 9-7=2
    expression: >
      flustered scholarly shock: eyebrows raised below brass forehead goggles,
      mouth open in surprised recognition, knees bent in quick recoil, eyes
      locked onto the snapping [1,3] clasp

  witness: null

  data:
    representation: >
      compact unsorted walnut tray of four carved wooden value tiles with
      separate brass zero-based index plates beneath; matching value tags hang
      on lattice hooks with grey index pouches hanging beneath each hook
    input_sample: "nums = [11, 2, 15, 7], target = 9"
    solution_target: "zero-based indices [1, 3] (nums[1]=2 + nums[3]=7 = 9)"

  visible_motion: >
    Only stored wooden tag 2 (with its dangling index pouch 1) swings upward
    off its lattice hook on a taut twine cord to strike arriving tag 7 behind
    the magnifying glass; every other hook, the latched empty slot, and the
    tray remain completely still.
  sensory_tells:
    - The taut twine cord linking hook 2 to the brass lens rim visibly vibrates with crisp stop-motion blur lines as the tags click together.
    - Fine pale sawdust puffs off the splintered lattice rail directly underneath hook 2 as the wooden tag lifts free.
    - The brass flip-latch guarding the empty arrival hook catches a sharp glint of amber lamplight, emphasizing it is firmly bolted shut.
  event_effects:
    - event: "i=0 (v=11, need -2) misses the empty cabinet."
      evidence: "No hook labeled -2 exists; value tag 11 now rests quietly on a hook with pouch 0."
      effect: "seen becomes {11: 0}."
    - event: "i=1 (v=2, need 7) misses {11: 0}."
      evidence: "Hook 11 stays inert; value tag 2 now rests on a hook with pouch 1."
      effect: "seen becomes {11: 0, 2: 1}."
    - event: "i=2 (v=15, need -6) misses {11: 0, 2: 1}."
      evidence: "Hooks 11 and 2 stay quiet; value tag 15 now rests on a hook with pouch 2."
      effect: "seen becomes {11: 0, 2: 1, 15: 2}."
    - event: "i=3 (v=7, need 9-7=2) hits stored key 2 while the arrival hook remains latched shut."
      evidence: "Hook 2 lifts off its pin; pouch 1 threads the left ring and index plate 3 threads the right ring behind the 9-7=2 lens."
      effect: "Return [1, 3] immediately in O(1) lookup time without inserting 7 or self-pairing."

  trap:
    wrong_approach: quadratic-every-pair-scan
    manifestation: >
      Through an ajar cobwebbed boarded wooden door on the near right flank,
      tiny russet chibi devil Destiny (tousled auburn hair, short rough
      charcoal horns, bright amber eyes, one small fang, ragged charcoal vest
      and trousers, arrow-tipped tail) peeks slyly around the door edge; behind
      him in the dim recess, pairs of short stands endlessly compare every
      two-tag combination in slow nested O(n²) loops. Keep Destiny small, dim,
      and peripheral.

  recall_probe:
    - q: "Which room, and what grows with input size n?"
      a: "The timber key-cabinet hall: the continuous green moss corridor is O(n) time, and the wall cabinet gaining one hook-and-pouch per miss is O(n) space."
    - q: "What hangs on the hook shaft vs. inside the dangling grey pouch?"
      a: "The wooden VALUE tag (`11, 2, 15`) hangs on the hook shaft (key); the small ZERO-BASED INDEX (`0, 1, 2`) sits inside the pouch (value) -> `seen[v] = i`."
    - q: "What exact lookup expression is etched on Quest's lens rim?"
      a: "`9-7=2`, reminding you to check `seen[target - v]` (never `v - target`)."
    - q: "Why is the empty hook for arriving 7 locked behind a brass flip-latch?"
      a: "You MUST check `target - v` BEFORE executing `seen[v] = i`, preventing self-pairing (e.g. `[3,2,4], target=6` returning `[0,0]`) and preserving duplicate lookup (`[3,3], target=6` -> `[0,1]`)."
    - q: "Which index sits on the left vs. right ring of the clasp?"
      a: "Earlier stored pouch `1` on the left, current index plate `3` on the right -> return `[j, i]` (`[1, 3]`), never values `[2, 7]` and never reversed `[3, 1]`."
    - q: "What sits inside the sunlit far archway, and what is behind Destiny's ajar door?"
      a: "Archway: velvet tray + hollow `Ø` cap (`return nil` / `None` if no pair matches). Trap door: O(n²) nested all-pairs brute force (companion room `two-sum-brute-force-second-solution-v1-2026-11-08`)."
```

---

## Annotated Whiteboard Code Trigger (Exact Physical Recall)

```go
func twoSum(nums []int, target int) []int {
	seen := map[int]int{}                  // Open-lattice cabinet: value hook -> grey index pouch
	for i, v := range nums {               // Walk down the O(n) green moss tray [11,2,15,7]
		if j, ok := seen[target-v]; ok {   // Lens etched 9-7=2: hook 2 leaps off! (flip-latch blocks 7!)
			return []int{j, i}             // Left ring pouch 1, right ring plate 3 -> clasp [1,3]
		}
		seen[v] = i                        // Miss: flip latch open, hang value tag v with index pouch i
	}
	return nil                             // Sunlit arch velvet tray with hollow Ø cap
}
```

```python
def two_sum(nums: list[int], target: int) -> list[int] | None:
    seen = {}                              # Key = wooden value tag, Value = grey index pouch
    for i, v in enumerate(nums):           # Unsorted floor tray [11,2,15,7] over plates [0,1,2,3]
        if target - v in seen:             # Check BEFORE insert (empty hook latched shut!)
            return [seen[target - v], i]   # Earlier pouch j first, current plate i second -> [1, 3]
        seen[v] = i                        # Quiet earlier misses: 11->0, 2->1, 15->2
    return None                            # Far sunlit archway hollow Ø cap
```

---

## Render Prompt — Paste-Ready (v3.1 / Canonical Cast, Referenced to `two-sum-shared-cabinet-refined-v1.webp`)

> **Image Reference:** Match the warm architectural layout, timber paneling, lens scale, moss corridor, neutral rug, lighting temperature, and canonical character proportions of `two-sum-shared-cabinet-refined-v1.webp`, upgrading only the retrieval details listed below.

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — soft rounded tactile forms, carved basswood, sculpted polymer clay, spun wool, patinated antique brass, hand-woven jute and linen. Macro 50mm prime lens, f/4 deep focus (near rug and foreground tray crisp through to the far sunlit arch, minimal bokeh), warm miniature incandescent tungsten key pool with subtle shadow falloff, eye-level camera from the doorway, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no captions, no readable sentences, no floating UI labels or equations beyond the exact specified numerals, arithmetic symbols, and `[1,3]` / `Ø`.

[SETTING] Timber-panelled entry workshop hall with a wide low freestanding open-lattice pine key cabinet on the left, a dark closed umbrella stand at far left, a compact four-slot walnut input tray on the floor at center-foreground, a continuous green moss corridor down the center back toward a bright sunlit indoor garden archway, and an ajar weathered boarded wooden door on the near right flank.

[CAST:PROF. QUEST] Canonical Prof. Quest — older white-haired explorer with tousled spun-wool white hair, round eyes and white mustache, brass-rimmed goggles resting on his forehead, khaki linen expedition jacket with stitched pockets, giant strapped canvas-and-leather expedition backpack, sturdy brown boots; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] Quest stands right of the key cabinet with knees bent in startled flustered recoil, white hair bristling, mouth agape in surprised recognition, holding a dinner-plate-sized brass magnifying glass in his left hand an inch from stored hook 2, and holding loose wooden value tag `7` (with a small brass index plate `3` tied beneath it) in his right hand; his small wooden dusting brush hangs paused low beneath the latched empty hook. Etched cleanly into the brass rim/lens reflection across the magnifying glass: `9-7=2`.

[CABINET & MODIFIERS] Open-lattice pine key cabinet labeled with small carved brass numerals only. Three hooks on the left/center hold previously seen wooden value tags as the grabbing handle on the shaft, each carrying a SMALLER hanging grey canvas pouch with a clearly stamped white/brass zero-based index numeral beneath:
  - Hook 1 (quiet, warm patina): wooden tag `11` with smaller grey pouch reading `0`.
  - Hook 2 (ACTIVE — ONLY MOVING HOOK): wooden tag `2` lifts upward off its brass pin on a taut vibrating twine cord (visible subtle motion-blur lines and a faint puff of fine pale sawdust beneath the splintered wood rail below hook 2), carrying its dangling grey pouch reading `1`.
  - Hook 3 (quiet, warm patina): wooden tag `15` with smaller grey pouch reading `2`.
  - Hook 4 (right upright, EMPTY): one bare open brass hook shielded behind a CLOSED hinged brass flip-latch bar catching an amber glint, visibly preventing arriving tag `7` from hanging before the lens check completes.

[DATA & CLASP] Directly above the cabinet hangs one round antique-brass target medallion stamped `9`, linked by a fine vertical cord down toward the magnifying rim. At the contact point where lifted tag `2` strikes arriving tag `7`, a twin braided cord threads pouch `1` on the LEFT ring and index plate `3` on the RIGHT ring into a small hanging brass result clasp reading `[1,3]`. On the foreground floor rug sits one compact carved walnut tray remaining visibly unsorted: four wooden tiles reading `11`, `2`, `15`, `7` left to right (the `7` slot recessed slightly empty as Quest holds it up), with four smaller aligned brass index plates directly underneath reading `0`, `1`, `2`, `3`.

[ODDITY] Only the taut twine cord and stored wooden tag `2` (with pouch `1`) swing upward off the lattice hook to tap arriving tag `7` behind the `9-7=2` lens, while hooks `11` and `15` hang motionless and the empty right hook stays bolted behind its brass flip-latch.

[TONE] Quiet suspense, medium intensity: one warm amber pool of tungsten lamplight centered deep over the cabinet and Quest, surrounding timber walls falling into rich shadow, bright soft daylight glowing beyond the far archway.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact, separate from the green moss corridor.

[DANGER] O(n): a continuous broad walkable ribbon of green moss and low clover runs straight through the center-back timber hallway to the far sunlit archway, with a few drifting leaves. Inside the sunlit archway sits a tiny walnut shelf holding an empty velvet-lined tray beside a small hollow brass cap stamped `Ø` (return nil).

[TRAP] On the near right flank beside a single splintered lifted floorboard, a weathered boarded wooden door stands slightly ajar with delicate cobwebs. Peeking dimly from darkness around its near leaf (small, sly, patient, peripheral — NOT glowing) is canonical Destiny: tiny russet chibi devil, tousled auburn hair, two short rough charcoal horns, pointed ears, bright amber eyes, one small fang, ragged charcoal vest and trousers, thin arrow-tipped tail, only face, one shoulder, and one hand visible. Inside the dim corridor behind the door sit repeated short wooden stands pairing tags two-by-two (the O(n²) exhaustive scan trap).
```
