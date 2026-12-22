# Two Sum — Canonical Deep Recall Room (v3.1)

Canonical Two Sum (`prep-arrays-two-sum`, Easy) room upgraded to Deep Recall v1 using the old v2 key-cabinet room (`catalog/designed/problems/key-cabinet/magnifying-glass/prep-arrays-two-sum/prompt.md`) and `two-sum-shared-cabinet-refined-v1.webp` as visual reference. Consolidates prior primary drafts (`two-sum-v2.md`, `two-sum-human-inference-v2-2026-10-24.md`, `two-sum-v3.md`, `two-sum.md`) while preserving the companion brute-force second-solution room (`two-sum-brute-force-second-solution-v1-2026-11-08.md`).

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`11`, `2`, `15`, `7`, `0`, `1`, `2`, `3`, `9`, `[1,3]`). No equations (`9-7=2`, `2+7=9`), no `Ø`, and no words or captions appear in the image; expressions and edge-case rules live in YAML and Learn UI.
> **Canonical cast:** Prof. Quest and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: prep-arrays-two-sum
  id: two-sum-shared-cabinet-refined-v1
  source_room_id: prep-arrays-two-sum
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: web/public/assets/scene-book/two-sum-shared-cabinet-refined-v1.webp
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: >
      One continuous green-moss walkway of n arrivals paired with a freestanding
      key cabinet that adds up to n value hooks with index pouches; each lookup
      reaches one earlier hook directly in O(1) expected time with zero re-scan.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: key-cabinet
  setting_line: >
    Timber-panelled sunlit entry workshop hall with a wide low freestanding
    open-lattice pine key cabinet (value tags on hooks, smaller stamped index
    pouches beneath), a closed umbrella stand, a compact four-slot unsorted
    floor tray, a neutral one-stripe jute rug, a continuous green moss aisle
    to a sunlit garden archway holding an empty velvet exit tray, and an ajar
    boarded trap door on the near right flank.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Why does only hook 2 lift to meet arriving 7 beneath target 9?
    domain_question: Why can arriving 7 find its partner directly in an unsorted tray without scanning?
    physical_evidence: >
      Stored value tag 2 (pouch 1 beneath) lifts off its hook while 11 (pouch 0)
      and 15 (pouch 2) stay still and the empty right hook stays barred behind
      a closed brass flip-latch.
    reveal: Two Sum — one-pass hash-map complement lookup (check target - v before insert).
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug sits a compact carved walnut tray
      remaining visibly unsorted [11, 2, 15, 7] left to right (slot 3 recessed
      empty as Quest lifts 7), with four smaller aligned brass index plates
      [0, 1, 2, 3] directly underneath.
    midground: >
      Beneath overhead brass medallion 9 (plumb cord linked to the lens rim),
      the open-lattice key cabinet holds quiet prior misses 11 (pouch 0) and
      15 (pouch 2), plus ACTIVE hook 2 lifting upward on a taut twine cord with
      smaller grey pouch 1 dangling beneath. On the right upright sits one bare
      empty hook locked behind a closed brass flip-latch, barring arriving 7
      (small brass plate 3 beneath) from hanging before Prof. Quest checks the
      lens; pouch 1 threads the left ring and plate 3 the right ring of clasp [1,3].
    background: >
      A continuous broad ribbon of green moss runs straight down the timber
      hallway (O(n) single pass) to a sunlit garden archway containing a small
      walnut shelf and empty velvet-lined tray (silent nil/None fallback).
  implementation_sequence:
    performer: prof-quest
    stages:
      - zone: foreground
        label: Scan unsorted array with seen map
        height_ratio: 0.44
        width_ratio: 0.44
        code_mapping: 'seen := map[int]int{}; for i, v := range nums {'
        visible_proof: >
          The unsorted tray [11,2,15,7] rests over index plates [0,1,2,3];
          earlier misses 11, 2, and 15 hang on hooks carrying smaller pouches
          0, 1, and 2 beneath.
        handoff: "Before step i=3 arrives, seen maps only earlier values {11:0, 2:1, 15:2}."
      - zone: midground
        label: Check target-v before inserting v
        height_ratio: 0.72
        width_ratio: 0.72
        code_mapping: 'if j, ok := seen[target-v]; ok { return []int{j, i} }'
        visible_proof: >
          Only hook 2 lifts off its pin toward arriving 7 while the empty right
          hook stays sealed behind its brass flip-latch; pouch 1 joins the left
          ring and plate 3 joins the right ring to lock clasp [1,3].
        handoff: Checking before insert returns earlier index j first and blocks self-pairing.
      - zone: background
        label: Store miss or return nil after loop
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'seen[v] = i; } return nil'
        visible_proof: >
          Earlier misses rest quietly on hooks expanding the cabinet linearly
          (O(n) space); beyond the last tray slot waits the empty sunlit velvet
          tray.
        handoff: On a miss, unlatch and store value -> index; if the loop finishes, return nil.
  worked_trace:
    input: 'nums = [11, 2, 15, 7], target = 9'
    three_stages:
      - 'i=0 (v=11, need 9-11=-2): miss -> hang 11 with pouch 0. i=1 (v=2, need 9-2=7): miss -> hang 2 with pouch 1.'
      - 'i=2 (v=15, need 9-15=-6): miss -> hang 15 with pouch 2; seen = {11:0, 2:1, 15:2}.'
      - 'i=3 (v=7, need 9-7=2): HIT pouch j=1 while right hook stays latched -> clasp [1, 3] and return immediately.'
  causal_inference:
    visual_paradox: >
      Stored wooden value tag 2 leaps straight up off its lattice hook on a taut
      twine cord to meet arriving tag 7 behind Prof. Quest's magnifying glass,
      while hooks 11 and 15 hang stone-still and arriving 7's empty hook stays
      bolted behind a closed brass flip-latch.
    constraint_question: >
      Why does only hook 2 lift for arriving 7, why is each index tucked inside
      the pouch under its value tag, and why is 7 barred from its empty hook?
    invariant_rule: >
      Before checking index i, seen maps only previously visited values to their
      zero-based indices (value -> index). Query complement target - v BEFORE
      inserting v so distinct indices (j < i) are guaranteed, then return [j, i]
      or store seen[v] = i on a miss.
    code_mapping: 'if j, ok := seen[target-v]; ok { return []int{j, i} }; seen[v] = i'
    counterfactual:
      scenario: What if Quest opened the brass flip-latch and hung arriving v before checking target - v?
      consequence: >
        When target equals 2 * v (e.g., [3, 2, 4], target = 6), the arriving tag
        would answer its own brand-new hook and wrongly return [0, 0].
  extra_inferences:
    - id: key-vs-value-direction
      question: Do I write `seen[v] = i` or `seen[i] = v`?
      visual_cue: Large wooden value tags (11, 2, 15) hang on the hook shafts; smaller grey index pouches (0, 1, 2) dangle underneath.
      rule: Key by what you look up (complement value `target - v`); store what you return (zero-based index `i`).
      bug_prevented: Inverting map key and value (`seen[i] = v`), breaking complement lookup.
    - id: check-before-insert
      question: Why check `seen[target - v]` before executing `seen[v] = i`?
      visual_cue: The empty right-hand arrival hook sits locked behind a closed hinged brass flip-latch while Quest checks through the lens.
      rule: Lookup first prevents self-pairing (`j < i`) and lets valid duplicates like `[3, 3], target = 6` match before overwriting.
      bug_prevented: Self-pairing bug returning `[0, 0]` on `[3, 2, 4], target = 6`.
    - id: indices-not-values-order
      question: What goes inside the returned pair, and in what order?
      visual_cue: Earlier hook 2's pouch `1` threads the left clasp ring and arriving 7's brass plate `3` threads the right ring to form `[1,3]`.
      rule: Return `[seen[target - v], i]` (earlier index `j` first, current index `i` second) — never raw values `[2, 7]` or reversed `[3, 1]`.
      bug_prevented: Returning values instead of indices or swapping return order.
  edge_case_probes:
    - case: 'Duplicate valid pair: nums = [3, 3], target = 6'
      trace: 'i=0 misses -> hangs 3:0. i=1 checks 6-3=3 in {3:0} -> HIT before overwrite, returns [0, 1].'
      lesson: Check-before-insert also protects the earlier duplicate index from being overwritten.
    - case: 'Half-target trap: nums = [3, 2, 4], target = 6'
      trace: 'i=0 hangs 3:0 (latch stops self-match). i=1 hangs 2:1. i=2 checks 6-4=2 -> HIT, returns [1, 2].'
      lesson: The closed flip-latch keeps an element from ever matching itself.
  recall_probe:
    - q: "What sits on the hook shaft vs. inside the dangling grey pouch?"
      a: "Wooden value tag (`11, 2, 15`) on the shaft (key); smaller zero-based index (`0, 1, 2`) inside the pouch (value) -> `seen[v] = i`."
    - q: "Why is the empty right hook sealed behind a brass flip-latch?"
      a: "Always check `seen[target - v]` BEFORE inserting `seen[v] = i` (prevents self-pairing and keeps `[3, 3]` working)."
    - q: "What order threads the `[1,3]` brass clasp, and what waits in the far archway?"
      a: "Earlier stored pouch `1` left, current plate `3` right (`[j, i]`). The empty sunlit velvet tray encodes `return nil` / `None`."
    - q: "Why is there a cabinet here when Two Sum II has none?"
      a: "This tray is unsorted, so preserving original indices uses O(n) cabinet space for O(n) expected time (brute force hides behind Destiny's door: O(n²) time, O(1) space)."
  anchor:
    technique: one-pass hash-map complement lookup
    performer: prof-quest
    action: >
      Prof. Quest leans forward with knees bent in flustered recoil, bracing his
      dinner-plate brass magnifying glass in his left hand an inch from hook 2
      while holding arriving tag 7 (small plate 3 dangling beneath) in his right
      hand; his wooden dusting brush hangs paused low beneath the latched empty
      hook as tag 2 meets 7 behind the lens.
    apparatus: >
      open-lattice pine key cabinet with wooden value hooks, smaller stamped
      grey index pouches, a closed brass flip-latch shielding the empty arrival
      hook, overhead target medallion 9 linked by a plumb cord to the lens rim,
      and a twin-ring brass clasp stamped [1,3]
    expression: >
      flustered scholarly shock: eyebrows raised below brass forehead goggles,
      mouth open in surprised recognition, eyes locked onto the snapping tags
  witness: null
  data:
    representation: >
      compact unsorted walnut tray of four wooden value tiles with smaller
      aligned brass zero-based index plates beneath; matching value tags on
      lattice hooks carrying smaller stamped grey index pouches
    input_sample: 'nums = [11, 2, 15, 7], target = 9'
    solution_target: 'zero-based indices [1, 3]'
  visible_motion: >
    Only stored wooden tag 2 (with dangling index pouch 1) swings upward off
    its lattice hook on a taut twine cord to strike arriving tag 7 behind the
    magnifying lens; hooks 11 and 15, the latched empty hook, and the tray stay still.
  sensory_tells:
    - The taut twine cord from hook 2 vibrates with crisp stop-motion blur lines where tags 2 and 7 snap together.
    - Fine pale sawdust puffs off the splintered lattice rail directly beneath hook 2.
    - The hinged brass flip-latch barring the empty right hook catches a sharp amber glint.
  event_effects:
    - event: Earlier misses i=0 (11), i=1 (2), and i=2 (15) find no complement yet.
      evidence: Hooks 11, 2, and 15 hang on the cabinet with grey pouches 0, 1, and 2 beneath.
      effect: "seen holds {11: 0, 2: 1, 15: 2} before step i=3 arrives."
    - event: Arriving 7 at index 3 queries complement 2 while the arrival hook remains latched shut.
      evidence: Hook 2 lifts off its pin; pouch 1 threads the left ring and plate 3 the right ring of clasp [1,3].
      effect: Return [1, 3] immediately in O(1) expected lookup time without inserting 7.
  trap:
    wrong_approach: quadratic-every-pair-scan
    manifestation: >
      Through a slightly ajar weathered boarded wooden door on the near right
      flank, tiny russet chibi trap devil Destiny (tousled auburn hair, short
      rough charcoal horns, amber eyes, one small fang, ragged charcoal vest
      and trousers, worn boots, thin arrow-tipped tail) peeks slyly from
      darkness — face, one shoulder, and one hand visible. Dimly behind him,
      short wooden stands pair two tags repeatedly (O(n²) all-pairs wrong turn;
      companion room `two-sum-brute-force-second-solution-v1-2026-11-08`).
```

---

## Annotated Whiteboard Code Trigger (Exact Physical Recall)

```go
func twoSum(nums []int, target int) []int {
	seen := map[int]int{}                  // Open-lattice cabinet: value hook -> grey index pouch
	for i, v := range nums {               // Walk down the O(n) green moss tray [11,2,15,7]
		if j, ok := seen[target-v]; ok {   // Target 9 plumb-cord to lens: hook 2 leaps! (flip-latch blocks 7!)
			return []int{j, i}             // Pouch 1 left ring, plate 3 right ring -> clasp [1,3]
		}
		seen[v] = i                        // Miss: unlatch and hang value tag v with index pouch i
	}
	return nil                             // Sunlit archway empty velvet tray
}
```

```python
def two_sum(nums: list[int], target: int) -> list[int] | None:
    seen = {}                              # Key = wooden value tag, Value = grey index pouch
    for i, v in enumerate(nums):           # Unsorted floor tray [11,2,15,7] over plates [0,1,2,3]
        if target - v in seen:             # Check BEFORE insert (empty hook latched shut!)
            return [seen[target - v], i]   # Earlier pouch j first, current plate i second -> [1, 3]
        seen[v] = i                        # Quiet earlier misses: 11->0, 2->1, 15->2
    return None                            # Far sunlit archway empty velvet tray
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Painting Rule, Canonical Cast)

> **Image Reference:** Match the warm timber-panelled entry hall, stop-motion chibi proportions, lighting mood, wood textures, moss corridor, neutral rug, Prof. Quest, and Destiny of `two-sum-shared-cabinet-refined-v1.webp`. **Strict minimal-text rule:** ONLY the raw numerals `11`, `2`, `15`, `7`, `0`, `1`, `2`, `3`, `9`, and `[1,3]` may appear. No equations (`9-7=2`, `2+7=9`), no `Ø`, no captions, and no words anywhere in the image.

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — soft rounded tactile forms, carved basswood, sculpted polymer clay, spun wool, patinated antique brass, hand-woven jute and linen. Macro 50mm prime lens, f/4 deep focus (near rug and foreground tray crisp through to the far sunlit arch, no heavy bokeh), warm miniature incandescent tungsten key pool over the cabinet, eye-level camera from the doorway, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no captions, no words, no equations, no symbols other than brackets and comma in [1,3].

[SETTING] Timber-panelled entry workshop hall with a wide low freestanding open-lattice pine key cabinet on the left, a dark closed umbrella stand at far left, a compact four-slot walnut input tray on the floor at center-foreground, a continuous green moss corridor down the center back toward a bright sunlit indoor garden archway, and an ajar weathered boarded wooden door on the near right flank.

[CAST:PROF. QUEST] Canonical Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] Quest stands right of the key cabinet with knees bent in startled flustered recoil, mouth open, eyes and goggles turned to the snapping tags. His left hand holds a dinner-plate-sized clear brass magnifying glass (completely clean lens — NO etched text or math!) an inch from hook 2; his right hand holds loose wooden value tag `7` with a small brass index plate `3` dangling underneath; his small wooden dusting brush hangs paused low below the latched empty hook.

[CABINET & MODIFIERS] Open-lattice pine key cabinet with NO header words or signs. Four hooks across the lattice:
  - Hook 1 (quiet, still): wooden value tag `11` on the hook shaft, with a SMALLER grey canvas pouch dangling below clearly stamped `0`.
  - Hook 2 (ACTIVE — ONLY MOVING HOOK): wooden value tag `2` lifts upward off its brass pin on a taut vibrating twine cord (subtle stop-motion blur lines + tiny puff of pale sawdust off the splintered rail beneath), carrying its SMALLER grey canvas pouch clearly stamped `1`.
  - Hook 3 (quiet, still): wooden value tag `15` on the hook shaft, with a SMALLER grey canvas pouch clearly stamped `2`.
  - Hook 4 (right upright, EMPTY): one bare open brass hook shielded behind a clearly visible CLOSED hinged brass flip-latch bar catching an amber glint, visibly barring arriving tag `7` from hanging before the check finishes.

[TARGET, CLASP & FOREGROUND TRAY] Overhead hangs one round antique-brass target medallion stamped `9`, with a fine vertical plumb cord dropping down to the brass rim of Quest's magnifying glass. Where lifted tag `2` meets arriving tag `7`, a twin braided cord threads pouch `1` on the LEFT ring and plate `3` on the RIGHT ring into one hanging brass clasp stamped `[1,3]`. On the foreground jute rug sits one compact carved walnut tray remaining visibly unsorted: four wooden tiles reading `11`, `2`, `15`, `7` left to right (the `7` slot recessed slightly empty as Quest holds it up), with four smaller aligned brass index plates directly underneath reading `0`, `1`, `2`, `3`.

[ODDITY] Only the taut twine cord and stored wooden tag `2` (with pouch `1`) swing upward off the lattice hook to tap arriving tag `7` behind the clear magnifying lens, while hooks `11` and `15` hang motionless and the empty right hook stays bolted behind its closed brass flip-latch.

[TONE] Quiet suspense, medium intensity: one warm amber pool of tungsten lamplight centered deep over the cabinet and Quest, surrounding timber walls falling into rich shadow, bright soft daylight glowing beyond the far archway.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact, separate from the green moss corridor.

[DANGER] O(n): a continuous broad walkable ribbon of green moss and low clover runs straight through the center-back timber hallway to the far sunlit archway, with a few drifting leaves. Inside the sunlit archway sits a tiny walnut shelf holding an empty velvet-lined tray (completely unmarked, no symbol or text).

[TRAP] On the near right flank beside a single splintered lifted floorboard, a weathered boarded wooden door stands slightly ajar with delicate cobwebs. Peeking dimly from darkness around its near edge (small, sly, patient, peripheral — unlit) is canonical Destiny: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, pointed ears, bright amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, only face, one shoulder, and one hand visible. Inside the dim recess behind him sit repeated short wooden stands pairing wooden tags two-by-two (the O(n²) exhaustive scan wrong turn).
```
