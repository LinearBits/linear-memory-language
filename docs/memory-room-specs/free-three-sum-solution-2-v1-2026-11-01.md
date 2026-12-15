# 3Sum — 2nd solution (Pair complement hash set)

This room encodes the catalog's `pair-complement-hash-set` implementation. The [first solution room](free-three-sum-depth-v3-2026-10-27.md) supplies its Sunlit Linear Workshop setting; the second solution replaces the opposing sliders with a cabinet of previously seen values.

```yaml
room:
  problem: prep-sorting-3sum
  id: free-three-sum-solution-2-v1-2026-11-01
  source_room_id: free-three-sum-depth-v3-2026-10-27
  source_problem_id: prep-sorting-3sum
  source_solution_approach_id: pair-complement-hash-set
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: /assets/memory-scene-previews/free-three-sum-solution-2-v1-2026-11-01.png
  publication_state: published
  difficulty: Medium
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-workshop-budget-cabinet
  setting_line: a household budget workshop with a sorted cedar rail, previous-value cabinet, and one-copy result trays
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  complexity:
    time: "O(n² + k log k), where k is the number of distinct triplets"
    space: "O(n + k) auxiliary for previous and found sets, plus O(k) output"
    friction_model: "For every fixed envelope Ness crosses the remaining row once, making a quadratic grid of constant-reach cabinet lookups; the k filed bundles are finally sorted into order."
  learner_inference:
    problem_name_question: Why does a stored debt envelope answer the incoming credit envelope before the credit enters the cabinet?
    domain_question: Which 3Sum method checks a previously seen complement for each later value?
    physical_evidence: The fixed -1, stored -1, and incoming 2 make zero while the unique-result gate admits each triple only once.
    reveal: 3Sum — Pair complement hash set
  depth_layout:
    foreground: Six signed envelopes are sorted -4,-1,-1,0,1,2 on one cedar rail; the first -1 stays clipped.
    midground: A stored -1 hook rises from the previous-value cabinet toward Ness's still-unfiled 2 envelope.
    background: Two unique bundles sit in ordered trays while the duplicate gate remains shut.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Sort and fix one value
        code_mapping: "sort.Ints(nums); result := make([][]int, 0); found := make(map[[3]int]bool); for first := 0; first < len(nums); first++ { if first > 0 && nums[first] == nums[first-1] { continue }; previous := make(map[int]bool)"
        visible_proof: The ordered rail fixes the first -1 and places its equal neighbor immediately beside it.
        handoff: "When first=1 fixes -1, start an empty previous cabinet and scan only third>first."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Look up before filing
        code_mapping: "for third := first + 1; third < len(nums); third++ { second := -nums[first] - nums[third]; if previous[second] { ... }; previous[nums[third]] = true }"
        visible_proof: The prior -1 hook lifts toward the incoming 2 envelope, which Ness still holds outside the cabinet.
        handoff: "At first=1 and third=5, previous already contains -1, so -1 + -1 + 2 = 0; then file the incoming 2."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep each triple once
        code_mapping: "triple := [3]int{nums[first], second, nums[third]}; if !found[triple] { found[triple] = true; result = append(result, []int{triple[0], triple[1], triple[2]}) }; sort.Slice(result, ...); return result"
        visible_proof: The result trays hold [-1,-1,2] and [-1,0,1] in order; a brass gate bars any duplicate copy.
        handoff: "After all anchors are scanned and duplicate anchors skipped, sort the two unique bundles and return them."
  causal_inference:
    visual_paradox: A stored -1 hook answers an incoming 2 before that 2 has ever entered the cabinet.
    constraint_question: Why must Ness check the complement in previous before filing the current envelope?
    invariant_rule: For each distinct fixed value, only earlier scanned suffix values may complete the current value; guard the resulting triple with found before appending.
    code_mapping: "second := -nums[first] - nums[third]; if previous[second] { ... }; previous[nums[third]] = true"
    counterfactual:
      scenario: File the incoming value before checking the complement.
      consequence: A zero value could be reused as both second and third from the same index.
  anchor:
    technique: Pair complement hash set
    performer: ness
    action: Ness holds the incoming 2 outside the cabinet while the stored -1 hook alone rises.
    apparatus: a sorted signed-envelope rail, previous-value pigeonholes, and found-guarded result trays
    expression: Suspense breaks into relief when the stored complement answers before the new envelope is filed.
  witness: null
  data:
    representation: Creased paper envelopes carry signed household debit or credit amounts on the rail and in the cabinet.
    input_sample: "nums=[-1,0,1,2,-1,-4]"
    solution_target: "[[-1,-1,2],[-1,0,1]]"
  worked_trace:
    input: "nums=[-1,0,1,2,-1,-4]"
    three_stages:
      - "Sorting gives [-4,-1,-1,0,1,2]; first=1 fixes -1 and opens an empty previous set."
      - "At third=5 (2), previous contains -1 from third=2, so second=-(-1)-2=-1 and the triple [-1,-1,2] is found before 2 is inserted."
      - "The earlier [-1,0,1] and this [-1,-1,2] pass found once; the second -1 anchor is skipped and final sorting returns [[-1,-1,2],[-1,0,1]]."
    expected_result: "[[-1,-1,2],[-1,0,1]]"
  visible_motion: Only the stored -1 hook lifts; Ness, her incoming 2, the sorted rail, and the result trays remain still.
  sensory_tells:
    - A vibration blur trails the lifting brass hook.
    - Flour dust hangs in the warm side light above the cabinet.
  event_effects:
    - event: The previous cabinet answers the complement lookup for incoming 2.
      evidence: The fixed -1 and stored -1 pair with the unfiled 2 on the sorted input.
      effect: The unique-result tray can accept [-1,-1,2] once.
  trap: null
```

The 1536×1024 plate was reviewed at full and 480-pixel card size. It shows the six ordered values, the check-before-insert hook, Ness's badge and dark curls, two distinct results, the shut duplicate gate, and only one active motion.

## Art prompt

Create a new landscape 3:2 Handcrafted 1:12 Miniature Diorama and Tactile Stop-Motion plate using the first 3Sum room as a setting reference. In the Sunlit Linear Pantry, place the sorted signed envelopes -4,-1,-1,0,1,2 on a cedar rail with the first -1 fixed. Ness, the dark-curled teenage detective in black with a gold badge, holds an incoming 2 outside a brass previous-value cabinet while its stored -1 hook alone lifts on a taut cord. Behind her, unique-result trays contain [-1,-1,2] and [-1,0,1] and a duplicate gate stays shut. Use a macro 50mm lens, shallow tilt-shift focus, tungsten light, creased paper, basswood, hammered copper, spun wool, hook vibration blur, flour dust, and a two-stripe Medium rug. Put numbers only on physical envelopes; omit code, floating glyphs, two-pointer jaws, CGI, and watermarks.
