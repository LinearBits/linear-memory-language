# prep-arrays-jump-game — 2nd solution (Bottom-up reachability DP)

This published room uses the [1st solution room](arrays-jump-game-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-jump-game
  id: arrays-jump-game-solution-2-v3-2026-10-28
  source_room_id: arrays-jump-game-depth-v3-2026-10-27
  source_problem_id: prep-arrays-jump-game
  source_solution_approach_id: bottom-up-reachability
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-jump-game-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²) worst"
    space: "O(n)"
    friction_model: "Backward stones test multiple later landings in an orange cross-grid; the triangular search can touch quadratic pairs."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the backyard stepping-stone creek with hop-length ribbons and backward safety lamps
  setting_line: the backyard stepping-stone creek with hop-length ribbons and backward safety lamps
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Can Leo reach the far bank from the first stone?
    domain_question: "Which bottom-up table marks a stone safe only when one reachable landing is already safe?"
    physical_evidence: Safety spreads backward from the far bank without Leo jumping forward at all.
    reveal: prep-arrays-jump-game — Bottom-up reachability DP
  depth_layout:
    foreground: The far bank is safe without a jump.
    midground: A backward-working stone checks every landing within its hop length.
    background: One safe landing lights the earlier stone.
  implementation_sequence:
    performer: leo
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Seed the final stone
        code_mapping: reachable := make([]bool, len(nums)); reachable[len(nums)-1] = true
        visible_proof: The far bank is safe without a jump.
        handoff: "The final stone at index 4 is safe without a jump; inspect earlier stones from right to left."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Test possible landings
        code_mapping: for i := len(nums)-2; i >= 0; i-- { for j := i+1; j <= min(len(nums)-1, i+nums[i]); j++ {
        visible_proof: A backward-working stone checks every landing within its hop length.
        handoff: "Index 3 can reach 4, but zero-hop index 2 cannot reach any later stone; test index 1 next."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Carry safety backward
        code_mapping: if reachable[j] { reachable[i] = true; break } } }; return reachable[0]
        visible_proof: One safe landing lights the earlier stone.
        handoff: "Index 1 reaches safe index 4 and index 0 reaches safe index 1, so return true."
  causal_inference:
    visual_paradox: Safety spreads backward from the far bank without Leo jumping forward at all.
    constraint_question: "Why does the zero-hop stone remain dark while an earlier stone can still light?"
    invariant_rule: Mark the last index reachable, then mark an earlier index reachable if any permitted later landing is already marked.
    code_mapping: for i := len(nums)-2; i >= 0; i-- { for j := i+1; j <= min(len(nums)-1, i+nums[i]); j++ {
    counterfactual:
      scenario: Check only the immediately following stone.
      consequence: A longer permitted jump to a safe stone is missed and a reachable start can be called blocked.
  anchor:
    technique: Bottom-up reachability DP
    performer: leo
    action: Leo lights an earlier stepping stone because one of its reachable landings is already safe.
    apparatus: the backyard stepping-stone creek with hop-length ribbons, backward safety lamps, and an orange landing grid
    expression: Safety spreads backward from the far bank without Leo jumping forward at all.
  witness: null
  data:
    representation: the backyard stepping-stone creek with hop-length ribbons, backward safety lamps, and an orange landing grid
    input_sample: nums=[2,3,0,1,4]
    solution_target: "true"
  worked_trace:
    input: nums=[2,3,0,1,4]
    three_stages:
      - "For [2,3,0,1,4], reachable[4] starts true."
      - "Working backward yields reachable[3]=true and reachable[2]=false."
      - "Index 1 can reach 4 and index 0 can reach 1, giving [true,true,false,true,true] and return true."
    expected_result: "true"
  visible_motion: Leo lights an earlier stepping stone because one of its reachable landings is already safe.
  sensory_tells:
    - Creek splash ripples freeze beside the active stone.
    - The extended paper ribbon bends under tension.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
