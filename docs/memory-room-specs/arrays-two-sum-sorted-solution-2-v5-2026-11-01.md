# two-sum-sorted — 2nd solution (Per-index binary search)

This published room uses the [1st solution room](arrays-two-sum-sorted-depth-v3-2026-10-27.md) as its problem and cast reference. Its binary-search action uses the grammar's `too-hot-too-cold` jar beacon: the fixed left jar sits apart from a five-jar ordered suffix, and one midpoint test shuts the impossible half.

```yaml
room:
  problem: two-sum-sorted
  id: arrays-two-sum-sorted-solution-2-v5-2026-11-01
  source_room_id: arrays-two-sum-sorted-depth-v3-2026-10-27
  source_problem_id: two-sum-sorted
  source_solution_approach_id: per-index-complement-search
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-two-sum-sorted-solution-2-v5-2026-11-01.png
  publication_state: published
  complexity:
    time: "O(n log n)"
    space: "O(1)"
    friction_model: "For each fixed left jar, one shutter repeatedly halves only the later sorted jar shelf; the outer walk can revisit logarithmic tiers."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the sunlit jam pantry with a separate fixed jar, five graded suffix jars, and one sliding timber shutter
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two ordered jars exactly fill the delivery box?
    domain_question: "Which method fixes one jar and halves only the later sorted shelf to find its complement?"
    physical_evidence: Leo touches steaming midpoint jar 11 and shuts it together with two unopened hotter jars, leaving the cold-to-neutral jars 4 and 7 exposed.
    reveal: two-sum-sorted — Per-index binary search
  depth_layout:
    foreground: Fixed jar 2 is pegged apart from the suffix beside the target-9 box, which has a 7-unit gap.
    midground: Five later jars run 4,7,11,15,18 from frost-rimed to steaming; Leo touches the exact middle jar 11 while one timber shutter slides across 11,15,18.
    background: The surviving jar 7 fits the gap beside fixed jar 2, and brass output slots 1 and 3 show the one-based positions.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Fix a left jar
        code_mapping: for left, value := range numbers { complement := target - value
        visible_proof: Fixed jar 2 cannot enter its own suffix; the target-9 box exposes a 7-unit gap.
        handoff: "Fixing left=0 at value 2 makes complement 7; only later indices 1 through 5 are eligible."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Halve the suffix
        code_mapping: low, high := left+1, len(numbers); for low < high { middle := low+(high-low)/2; if numbers[middle] < complement { low = middle+1 } else { high = middle } }
        visible_proof: Leo's hand touches the middle jar 11; its thin steam marks too hot, and the single shutter closes 11,15,18 while frost-rimed 4 and neutral 7 remain open.
        handoff: "The suffix is [4,7,11,15,18]. With bounds [1,6), middle=3 holds 11>7, so high=3; a too-cold jar would instead set low=middle+1."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Return one-based positions
        code_mapping: if low < len(numbers) && numbers[low] == complement { return []int{left+1, low+1} } }; return nil
        visible_proof: The later jar 7 fills the 9-unit box beside fixed jar 2; output slots 1 and 3 are open.
        handoff: "Lower-bound search finishes at index 2, where value 7 equals the complement, so return one-based [1,3]."
  causal_inference:
    visual_paradox: One hot middle jar shuts itself and two unopened hotter jars, yet the exact partner remains on the open shelf.
    constraint_question: "Why can Leo close jars 11,15,18 after testing only midpoint 11 while looking for 7?"
    invariant_rule: "For each fixed left jar, binary search only later sorted jars for its complement. A cold short midpoint advances low past itself; a hot or exact midpoint lowers high to itself."
    code_mapping: low, high := left+1, len(numbers); for low < high { middle := low+(high-low)/2; if numbers[middle] < complement { low = middle+1 } else { high = middle } }
    counterfactual:
      scenario: Search the whole shelf, including the fixed jar.
      consequence: The same index or an earlier jar can be returned as its own partner.
  anchor:
    technique: Per-index binary search
    performer: leo
    action: Leo keeps one hand on the steaming middle jar 11 while his other hand slides one shutter across the impossible upper suffix.
    apparatus: the sunlit jam pantry with a separate fixed jar, five graded suffix jars, and one sliding timber shutter
    expression: Leo recoils with raised brows and open mouth from the too-hot midpoint while the frosted short jar remains visible.
  witness: null
  data:
    representation: the sunlit jam pantry with a separate fixed jar, five graded suffix jars, and one sliding timber shutter
    input_sample: numbers=[2,4,7,11,15,18], target=9
    solution_target: 1-based positions [1,3]
  worked_trace:
    input: numbers=[2,4,7,11,15,18], target=9
    three_stages:
      - "left=0 fixes jar 2; complement=7; later jars [4,7,11,15,18] remain."
      - "middle=11 is hot, so high=3 closes 11,15,18; middle=7 lowers high to 2; middle=4 is cold, so low=2."
      - "Lower bound ends at index 2 with value 7, so equality returns one-based positions [1,3]."
    expected_result: 1-based positions [1,3]
  visible_motion: Leo holds the steaming midpoint jar 11 while sliding exactly one timber shutter left across 11,15,18; every jar stays still.
  sensory_tells:
    - Thin steam wisps rise from the too-hot middle and higher jars.
    - White frost rime clings to the shorter jar 4 and its checked cloth lid.
    - The timber shutter carries a frozen vibration line from its single slide.
  event_effects: []
  trap: At a small peripheral boarded door, Destiny tempts Leo to include fixed jar 2 in the suffix; the search must begin at left+1 to return two distinct indices.
```

The v5 plate was reviewed at full and gallery size for five correctly ordered suffix jars, the frost-to-steam gradient, a touched midpoint, one shutter covering the tested jar and the hotter half, and the one-based result. The closed right section is physical evidence of `high = middle`, not a distance-to-answer thermometer.
