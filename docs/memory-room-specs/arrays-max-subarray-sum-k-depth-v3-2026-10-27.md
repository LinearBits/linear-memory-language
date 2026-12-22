# Max Subarray Sum (Size k) — Canonical Deep Recall Room (v3.1)

Canonical Max Subarray Sum (Size k) (`max-subarray-sum-k`, Easy) room upgraded to Deep Recall v1 combining the v3.1 sunlit meal pantry (`arrays-max-subarray-sum-k-depth-v5-2026-10-28.png`) with the old v2 `sliding-window` pantry-run cues (`catalog/designed/problems/pantry-run/sliding-window/max-subarray-sum-k/prompt.md`). Preserves companion `arrays-max-subarray-sum-k-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`2`, `1`, `5`, `1`, `3`, `2`, `7`, `1`, `3`, and `12`). No equations, no words, and no captions inside the image.
> **Canonical cast:** Leo and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "max-subarray-sum-k"
  id: "arrays-max-subarray-sum-k-depth-v3-2026-10-27"
  source_room_id: "max-subarray-sum-k"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-subarray-sum-k-depth-v5-2026-10-28.png"
  publication_state: "test"
  domain: "Arrays · Fixed sliding window"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One fixed three-slot tray slides one cubby at a time along n breakfast
      parcels, updating its total by one entering right weight and one leaving
      left weight regardless of k.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear breakfast pantry with an eight-cubby cedar rail
    [2,1,5,1,3,2,7,1], a rigid three-slot wheeled wooden window tray (frame
    stamped 3), an overhead brass best-sum balance stamped 12, a neutral
    one-stripe Easy jute rug, a continuous green moss aisle to a far sunlit
    archway, and an ajar boarded trap door on the near right flank.
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why does Leo weigh only the single entering parcel and single leaving parcel instead of re-weighing all three meals inside the tray?"
    domain_question: "Which O(n)-time, O(1)-space pattern finds the best sum of k consecutive elements?"
    physical_evidence: "Rigid three-slot frame rolls rightward past 2,1,5,1 into [3,2,7]; middle parcel 2 stays untouched inside while brass balance locks at 12."
    reveal: "Max Subarray Sum (Size k) — fixed sliding window (+entering -leaving)."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug runs the eight-cubby cedar rail
      holding breakfast parcels stamped 2, 1, 5, 1, 3, 2, 7, 1 left to right.
    midground: >
      Leo (eight-year-old boy, huge round glasses, olive jacket, oversized boots)
      slides the rigid three-slot wheeled frame (small brass tag 3) onto
      [3, 2, 7]: entering right parcel 7 rolls in while leaving left parcel 1
      slips out the rear; middle parcel 2 stays untouched.
    background: >
      An overhead brass best-so-far balance plate reads 12 for the winning tray
      [3,2,7]; a continuous green moss floor corridor (O(n) time) reaches the
      bright sunlit pantry archway.
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        label: "Seed initial sum of the first k items and set best"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sum := 0; for i := 0; i < k; i++ { sum += values[i] }; best := sum"
        visible_proof: "The rigid three-slot tray first covers [2, 1, 5] (sum 8) and seeds best = 8."
        handoff: "Initialize best = sum (NOT 0!) so negative arrays still return the true best window."
      - zone: "midground"
        label: "Slide one cubby right: add entering, subtract leaving"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for right := k; right < len(values); right++ { sum += values[right] - values[right-k]"
        visible_proof: "Entering 7 joins the right slot as leaving 1 departs left; untouched middle meals are never re-added."
        handoff: "Start right at k (not k-1) and subtract values[right-k] to keep exactly k items inside."
      - zone: "background"
        label: "Update best after every slide and return best"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if sum > best { best = sum } }; return best"
        visible_proof: "Brass balance locks at 12 on window [3, 2, 7] and ignores smaller final window [2, 7, 1] = 10."
        handoff: "Every complete window competes once; return best = 12 in O(n) time and O(1) space."
  worked_trace:
    input: "values = [2, 1, 5, 1, 3, 2, 7, 1], k = 3"
    three_stages:
      - "Seed [2,1,5]: sum=8, best=8. right=3: 8 + 1 - 2 = 7 (best=8). right=4: 7 + 3 - 1 = 9 (best=9)."
      - "right=5: 9 + 2 - 5 = 6 (best=9). right=6 ([3,2,7]): 6 + 7 - 1 = 12 -> best=12."
      - "right=7 ([2,7,1]): 12 + 1 - 3 = 10 (best=12). Return best = 12."
  causal_inference:
    visual_paradox: "The brass scale jumps accurately to 12 the instant Leo slides the three-slot tray one notch right, yet he only touches the entering 7 and leaving 1 — the middle 2 is never lifted."
    constraint_question: "Why does updating only the two edges keep the window sum exact, and why must best start at the first window sum rather than 0?"
    invariant_rule: "Consecutive windows of width k share k-1 middle values. After seeding sum = values[0..k-1] and best = sum, each step right >= k maintains exact sum via sum += values[right] - values[right-k] and updates best = max(best, sum)."
    code_mapping: "sum += values[right] - values[right-k]; if sum > best { best = sum }"
    counterfactual:
      scenario: "What if Leo subtracted values[right-k+1] instead of values[right-k]?"
      consequence: "He would drop a middle element still inside the window instead of the departed left edge, corrupting every subsequent sum."
  extra_inferences:
    - id: "seed-best-from-first-window"
      question: "Should `best` be initialized to `0` or to the first window `sum`?"
      visual_cue: "The overhead brass balance starts pinned to the first weighed tray `[2,1,5] = 8`, never resting at `0`."
      rule: "Initialize `best = sum` (the first complete window) so all-negative inputs like `[-5,-2,-8], k=2` return `-7` instead of `0`."
      bug_prevented: "Wrongly returning `0` on arrays whose windows are all negative."
    - id: "exact-leaving-index"
      question: "Which index leaves when `right` enters?"
      visual_cue: "At tray width `3`, entering parcel `7` (index 6) pushes out parcel `1` sitting exactly `3` cubbies left (index 3)."
      rule: "Subtract `values[right - k]` (NOT `right - k + 1` and NOT `right - k - 1`) starting at `right = k`."
      bug_prevented: "Off-by-one window drift summing `k+1` or wrong elements."
    - id: "why-not-nested-k-loop"
      question: "Why is this O(n) instead of O(n·k)?"
      visual_cue: "Middle parcel `2` stays glued inside the frame — only one arrival and one departure happen per step."
      rule: "Reusing the previous sum cuts each slide from `k` additions down to 2 O(1) operations."
      bug_prevented: "Nested O(n·k) recomputation hiding behind Destiny's ajar door."
  edge_case_probes:
    - case: "All negative values: values = [-5, -2, -8, -1], k = 2"
      trace: "Seed [-5,-2] -> sum=-7, best=-7. Slide [-2,-8] -> -10. Slide [-8,-1] -> -9. Returns -7."
      lesson: "Initializing `best = sum` avoids falsely returning `0`."
    - case: "Full array window: k == len(values), e.g. [4, 1, 3], k = 3"
      trace: "Seed sum=8, best=8; slide loop `for right := 3; right < 3` runs 0 times. Returns 8."
      lesson: "The `right := k` loop exits cleanly with zero slides."
  recall_probe:
    - q: "Why does `best` start at the first window `sum` instead of `0`?"
      a: "So all-negative arrays return the least-negative window (e.g. `-7`) instead of `0`."
    - q: "When `right` enters (`right >= k`), which exact element leaves?"
      a: "`values[right - k]` — keeping exactly `k` items inside the rigid frame."
    - q: "Why is sliding O(n) instead of O(n·k)?"
      a: "The `k-1` middle elements stay inside and are never re-added."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Re-summing all `k` meals inside a nested loop on every slide (`O(n·k)` time)."
  anchor:
    technique: "Fixed-width sliding window (+entering -leaving)"
    performer: "leo"
    action: >
      Leo slides the rigid three-slot wheeled wooden tray one cubby right onto
      [3,2,7], letting right parcel 7 enter while left parcel 1 slips out behind
      the frame; untouched middle parcel 2 stays inside as the overhead brass
      balance locks at 12.
    apparatus: >
      eight-cubby cedar rail [2,1,5,1,3,2,7,1], rigid three-slot wheeled window
      frame stamped 3, and overhead brass balance plate stamped 12
    expression: >
      quiet recognition: soft closed smile, relaxed lids behind huge round
      glasses, head tilted toward the clicking brass balance
  witness: null
  data:
    representation: "eight wrapped breakfast parcels stamped on one cedar rail, spanned by a rigid three-slot wheeled tray"
    input_sample: "values = [2, 1, 5, 1, 3, 2, 7, 1], k = 3"
    solution_target: "12 (window [3, 2, 7])"
  visible_motion: "Leo slides only the rigid three-slot wheeled tray one notch right onto [3,2,7] as parcel 7 enters and parcel 1 slips behind; all rail parcels and balance 12 stay still."
  sensory_tells:
    - "A faint curl of warm breakfast steam lifts off entering parcel 7."
    - "Tiny pine dust puffs behind the brass tray wheels along the rail."
  event_effects:
    - event: "Window [3,2,7] replaces [1,3,2] by dropping 1 and admitting 7."
      evidence: "Entering parcel 7 sits inside the right edge; departed 1 sits just outside left."
      effect: "sum updates from 6 to 12 in O(1), locking best = 12."
    - event: "Final window [2,7,1] sums to 10."
      evidence: "Overhead balance plate stays fixed at 12."
      effect: "Return 12 (never overwritten by a smaller trailing window)."
  trap:
    wrong_approach: "re-sum-all-k-elements-every-step"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly from darkness.
      Dimly behind him, piled parcels are repeatedly dumped back onto a scale
      from scratch on every slide (O(n·k) nested-loop wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func maxSubarraySumK(values []int, k int) int {
	sum := 0                                   // Seed first rigid 3-slot tray [2,1,5]
	for i := 0; i < k; i++ { sum += values[i] }
	best := sum                                // Init best = sum (NOT 0!) for negative inputs
	for right := k; right < len(values); right++ {
		sum += values[right] - values[right-k] // +entering 7, -leaving 1 (middle 2 untouched!)
		if sum > best { best = sum }
	}
	return best                                // Overhead brass balance locked at 12
}
```

```python
def max_subarray_sum_k(values: list[int], k: int) -> int:
    window = sum(values[:k])                   # Seed first k meals
    best = window                              # Handles all-negative arrays
    for right in range(k, len(values)):
        window += values[right] - values[right - k]
        best = max(best, window)
    return best
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, wrapped parchment breakfast parcels, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 5, 7, and 12 only.

[SETTING] Sunlit whitewashed linear breakfast pantry with one waist-high eight-cubby cedar rail, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:LEO] Canonical Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by LEO] Leo stands behind the rail with quiet recognition (soft closed smile, glasses glinting), sliding one rigid three-slot wheeled wooden tray (brass rim stamp `3`) right onto parcels `3`, `2`, `7` — right parcel `7` entering the frame while left parcel `1` slips out behind the rear edge; middle parcel `2` stays untouched inside.

[DATA] Straight row of eight wrapped breakfast parcels stamped left-to-right: `2`, `1`, `5`, `1`, `3`, `2`, `7`, `1`. Rigid three-slot wheeled tray stamped `3` spans `3`, `2`, `7`. Overhead hangs one round antique-brass balance plate stamped `12`. NO extra sum table in the main room.

[ODDITY] Balance plate `12` locks immediately as Leo slides the frame onto `[3,2,7]` touching only entering `7` and leaving `1` while middle `2` never moves.

[SENSORY] Gentle wisp of warm breakfast steam rising off entering parcel `7` and tiny pine dust puff behind the sliding tray wheels.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail. Inside sits a pile of parcels re-weighed from scratch on every slide (O(n·k) wrong turn).
```
