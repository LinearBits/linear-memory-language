# Max Sum of Subarray Size K — Canonical Deep Recall Room (v3.1)

Canonical Max Sum of Subarray Size K (`prep-arrays-max-sum-of-subarray-size-k`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family picnic fruit row (`arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png`) with the old v2 `sliding-window` pantry cues (`catalog/designed/problems/pantry-run/sliding-window/prep-arrays-max-sum-of-subarray-size-k/prompt.md`). Preserves companion `arrays-max-sum-of-subarray-size-k-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`1`, `4`, `2`, `10`, `2`, `3`, `1`, `0`, `20`, frame stamp `4`, brass latch `24`). No equations, no words, and no captions inside the image.
> **Canonical cast:** Ben (ALWAYS holding his pink frosted donut in one hand — one-handed frame nudge!) and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-max-sum-of-subarray-size-k"
  id: "arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-max-sum-of-subarray-size-k"
  grammar: "v3.1"
  asset_version: "v7"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png"
  publication_state: "test"
  domain: "Arrays · Fixed sliding window"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One rigid four-slot picnic basket frame nudged rightward along nine fruit
      baskets with one hand, changing the hanging weight cup only by entering
      basket nums[i] minus leaving basket nums[i-k].
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear picnic pantry with nine weighted fruit baskets
    [1,4,2,10,2,3,1,0,20] on a cedar bench, one rigid four-slot wooden window
    frame stamped 4, a hanging brass peak latch stamped 24, a neutral
    one-stripe Easy jute rug, a continuous green moss aisle to a far sunlit
    archway, and an ajar boarded trap door on the near right flank.
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why does Ben guard against short rows (< k) first and then slide the rigid four-slot frame by nudging only the two edges?"
    domain_question: "Which O(n)-time, O(1)-space sliding-window pattern guards short inputs and tracks peak sum?"
    physical_evidence: "Rigid four-slot frame slides onto [3,1,0,20], releasing leaving 2 and admitting heavy 20; hanging brass latch snaps to 24."
    reveal: "Max Sum of Subarray Size K — guard len<k -> 0; seed k; slide +nums[i] -nums[i-k]."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug begins the nine-basket cedar
      bench reading 1, 4, 2, 10, 2, 3, 1, 0, 20 left to right (notice the `0`
      empty basket and massive `20` basket at the end).
    midground: >
      Ben (big kid, navy hoodie with badge, warm grin, pink frosted donut held
      in his LEFT hand per canon) uses his RIGHT hand to nudge the rigid
      four-slot wooden frame (stamped 4) onto [3, 1, 0, 20], dropping leaving
      basket `2` behind and capturing heavy basket `20`.
    background: >
      A hanging brass peak latch stamped `24` holds the winning weight above the
      bench; continuous green moss leads O(n) toward the bright sunlit archway.
  implementation_sequence:
    performer: "ben"
    stages:
      - zone: "foreground"
        label: "Guard short inputs before seeding first k baskets"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(nums) < k { return 0 }; sum := 0; for i := 0; i < k; i++ { sum += nums[i] }; best := sum"
        visible_proof: "A complete frame of width 4 requires at least 4 baskets; Destiny's ajar door shows a too-short row returning 0."
        handoff: "Return 0 when len(nums) < k; otherwise sum the first k items and seed best = sum."
      - zone: "midground"
        label: "Slide edge-by-edge from index k onward"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for i := k; i < len(nums); i++ { sum += nums[i] - nums[i-k]"
        visible_proof: "Ben nudges the rigid 4-slot frame right so old `2` leaves left and heavy `20` enters right."
        handoff: "Update sum in O(1) by subtracting nums[i-k] and adding nums[i]."
      - zone: "background"
        label: "Keep the heaviest complete window seen"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if sum > best { best = sum } }; return best"
        visible_proof: "Hanging brass latch clicks to 24 for [3,1,0,20], beating earlier [4,2,10,2] = 18."
        handoff: "Return best = 24 in O(n) time and O(1) space."
  worked_trace:
    input: "nums = [1, 4, 2, 10, 2, 3, 1, 0, 20], k = 4"
    three_stages:
      - "len>=4 -> seed [1,4,2,10]: sum=17, best=17. i=4: 17+2-1=18 (best=18). i=5: 18+3-4=17 (best=18)."
      - "i=6: 17+1-2=16 (best=18). i=7: 16+0-10=6 (best=18)."
      - "i=8 ([3,1,0,20]): 6+20-2=24 -> best=24. Return 24."
  causal_inference:
    visual_paradox: "The brass peak latch shoots from 18 straight to 24 the instant heavy basket 20 slides inside — even though 0 sits empty inside the frame and middle baskets 3, 1, 0 are never re-weighed."
    constraint_question: "Why must we check `len(nums) < k` before summing, and why do we subtract `nums[i-k]` even when a `0` sits inside the frame?"
    invariant_rule: "A valid window contains exactly k contiguous slots (zero counts as a slot!). After guarding len(nums) < k and seeding [0..k-1], every slide i >= k keeps exact width k via sum += nums[i] - nums[i-k]."
    code_mapping: "if len(nums)<k { return 0 }; ... for i:=k; i<len(nums); i++ { sum+=nums[i]-nums[i-k]; if sum>best { best=sum } }"
    counterfactual:
      scenario: "What if Ben skipped zero basket `0` when counting the window width?"
      consequence: "The rigid frame would stretch to five physical baskets (`[2,3,1,0,20]`), violating the exact k-contiguous-elements contract."
  extra_inferences:
    - id: "short-array-guard"
      question: "What protects the loop if `len(nums) < k`?"
      visual_cue: "Behind Destiny's ajar door waits a tiny short row with fewer than 4 baskets — the 4-slot frame overhangs off the edge."
      rule: "Guard `if len(nums) < k { return 0 }` before indexing `nums[0..k-1]` to prevent out-of-bounds panics."
      bug_prevented: "Index-out-of-range crash when input is shorter than `k`."
    - id: "zero-occupies-a-slot"
      question: "Does a `0` inside the window get skipped like in Move Zeros?"
      visual_cue: "Empty basket `0` sits physically inside the rigid 4-slot frame right beside `3`, `1`, and `20`, consuming one of the four slots."
      rule: "Every element — including `0` — counts toward the rigid window width `k`; never skip zeros when indexing `i - k`."
      bug_prevented: "Confusing fixed-window width with non-zero count."
    - id: "best-seeded-from-first-k"
      question: "Why seed `best = sum` instead of `best = 0`?"
      visual_cue: "The brass peak latch starts hanging on the first complete frame `[1,4,2,10] = 17`, never dropped to zero."
      rule: "Starting `best = sum` guarantees correct results even when all window sums are negative."
      bug_prevented: "Returning `0` on all-negative inputs."
  edge_case_probes:
    - case: "Too short: nums = [5, 2], k = 4"
      trace: "`len(nums) < k` (2 < 4) fires immediately and returns `0`."
      lesson: "Explicit guard prevents panic before the seed loop."
    - case: "Heavy tail win: [1, 4, 2, 10, 2, 3, 1, 0, 20], k = 4"
      trace: "Middle drops to `sum = 6` at `i = 7`, then `i = 8` spikes to `24` (6 + 20 - 2)."
      lesson: "Never stop early when `sum` dips — a big value at the tail can still win!"
  recall_probe:
    - q: "What guard differentiates this problem from a blind `sum(values[:k])`?"
      a: "`if len(nums) < k { return 0 }` before accessing `nums[0..k-1]`."
    - q: "Does the `0` basket consume one of the `k = 4` frame slots?"
      a: "Yes — `3, 1, 0, 20` is 4 contiguous slots, totaling `24`."
    - q: "Why didn't the window stop when the sum dropped down to `6`?"
      a: "The final basket `20` can still lift the sum to a new best (`24`); you must traverse all `n` baskets."
    - q: "What sits behind Destiny's ajar door?"
      a: "A too-short row of fewer than `k` baskets where no complete 4-slot frame can fit (`return 0`)."
  anchor:
    technique: "Guarded fixed-width sliding sum with peak tracker"
    performer: "ben"
    action: >
      Ben holds his canonical pink frosted donut in his left hand and uses his
      right hand to nudge the rigid four-slot frame onto [3,1,0,20], releasing
      basket `2` behind left as heavy basket `20` enters right and the brass
      peak latch locks at `24`.
    apparatus: >
      nine-basket cedar picnic rail [1,4,2,10,2,3,1,0,20], rigid four-slot
      wooden window frame stamped 4, and hanging brass peak latch stamped 24
    expression: >
      delighted certainty: brows high and relaxed, wide open grin, chest out as
      heavy basket 20 lands inside the frame
  witness: null
  data:
    representation: "nine weighted miniature fruit baskets along one cedar bench, framed by a four-slot wooden window"
    input_sample: "nums = [1, 4, 2, 10, 2, 3, 1, 0, 20], k = 4"
    solution_target: "24 (window [3, 1, 0, 20])"
  visible_motion: "Ben nudges only the rigid four-slot frame rightward onto [3,1,0,20] with his right hand (donut steady in left); baskets and latch 24 stay still."
  sensory_tells:
    - "A leaf/apple stem brushes softly against the sliding timber frame edge."
    - "The brass peak latch stamped 24 trembles lightly on its hook."
  event_effects:
    - event: "Window dips to 6 on [2,3,1,0], then slides to [3,1,0,20]."
      evidence: "Basket 2 departs left as heavy basket 20 enters right while empty 0 stays inside."
      effect: "sum leaps from 6 to 24, replacing earlier best 18 on the brass latch."
  trap:
    wrong_approach: "missing-len-less-than-k-guard"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly beside a short
      two-basket row where the four-slot frame hangs off the edge (missing
      `len(nums) < k` guard -> return 0).
```

---

## Annotated Whiteboard Code Trigger

```go
func maxSumOfSubarraySizeK(nums []int, k int) int {
	if len(nums) < k { return 0 }              // Destiny's short-row trap door guard!
	sum := 0
	for i := 0; i < k; i++ { sum += nums[i] }
	best := sum
	for i := k; i < len(nums); i++ {           // 0 still takes a slot; never stop early!
		sum += nums[i] - nums[i-k]             // +20 right, -2 left -> latch locks at 24
		if sum > best { best = sum }
	}
	return best
}
```

```python
def max_sum_of_subarray_size_k(nums: list[int], k: int) -> int:
    if len(nums) < k:
        return 0
    s = sum(nums[:k])
    best = s
    for i in range(k, len(nums)):
        s += nums[i] - nums[i - k]
        if s > best:
            best = s
    return best
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, woven miniature wicker baskets, sculpted apples/pears, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit picnic pantry key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 0, 1, 2, 3, 4, 10, 20, and 24 only.

[SETTING] Sunlit whitewashed linear picnic pantry with one long waist-high nine-basket cedar bench, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:BEN] Canonical Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held firmly in his LEFT hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by BEN] Ben stands behind the bench grinning in delighted certainty, holding his pink frosted donut in his left hand while his RIGHT hand nudges one rigid four-slot wooden window frame (brass tag `4`) onto the last four baskets `3`, `1`, `0`, `20` — basket `2` sitting just outside left as heavy basket `20` enters right.

[DATA] Nine miniature wicker fruit baskets in one straight row left-to-right with small wooden front tags: `1`, `4`, `2`, `10`, `2`, `3`, `1`, `0` (visibly empty basket), `20` (large overflowing basket). Rigid four-slot frame stamped `4` encloses `3`, `1`, `0`, `20`. Above hangs one antique-brass peak latch clearly stamped `24`.

[ODDITY] Peak latch `24` snaps up as heavy basket `20` enters the rigid frame while empty basket `0` still occupies its full slot inside and middle baskets stay untouched.

[SENSORY] Subtle leaf tremor against the sliding timber frame and a faint amber shimmer on vibrating latch `24`.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail, beside a short two-basket shelf where a four-slot frame overhangs off the edge (missing len < k guard).
```
