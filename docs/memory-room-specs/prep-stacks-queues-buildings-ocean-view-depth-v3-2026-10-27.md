# Buildings With an Ocean View — a physical invariant

Buildings With an Ocean View uses Buffer as the scene owner. two neighboring height-3 towers compete, but the left one is blocked by the equal tower nearer the sea

```yaml
room:
  problem: "prep-stacks-queues-buildings-with-an-ocean-view"
  id: "prep-stacks-queues-buildings-ocean-view-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-buildings-with-an-ocean-view"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-buildings-ocean-view-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Sweep from the ocean leftward; retain index i only when height[i] exceeds the tallest height seen so far, then reverse the retained indices."
  setting: "brass-clockwork-foundry-buildings-ocean-view"
  setting_line: "a brass foundry roofline facing a painted ocean on the right, with five numbered chimney towers of heights 4,2,3,3,1 and a sliding sightline gauge"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "sooty chimney seams"
    - "salt flecks on the window"
    - "scratched brass sightline gauge"
    - "felt cuff fuzz"
    - "chalk indices along the roof rail"
  learner_inference:
    problem_name_question: "Which tower can see the ocean without any equal-or-taller tower to its right?"
    domain_question: "Which tower can see the ocean without any equal-or-taller tower to its right?"
    physical_evidence: "a brass foundry roofline facing a painted ocean on the right, with five numbered chimney towers of heights 4,2,3,3,1 and a sliding sightline gauge"
    reveal: "Buildings With an Ocean View — right-to-left running maximum"
  depth_layout:
    foreground: "The ocean sits to the right of the five roofline towers."
    midground: "The rightmost 1 and nearer 3 survive; equal 3 at index 2 is blocked."
    background: "The tallest 4 survives and the reversed record slate reads 0,3,4."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var res []int; maxH := 0"
        visible_proof: "Buffer positions the gauge at the rightmost chimney."
        handoff: "The source roofline is [4,2,3,3,1], with ocean to the right."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if heights[i] > maxH { res = append(res, i); maxH = heights[i] }"
        visible_proof: "Buffer rejects the equal height-3 tower at index 2."
        handoff: "From right to left, keep indices 4 (1), 3 (3), then 0 (4)."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for i, j := 0, len(res)-1; i < j; i, j = i+1, j-1 { res[i], res[j] = res[j], res[i] }; return res"
        visible_proof: "Buffer flips the slate to street order."
        handoff: "Reverse [4,3,0] to return [0,3,4]."
  causal_inference:
    visual_paradox: "two neighboring height-3 towers compete, but the left one is blocked by the equal tower nearer the sea"
    constraint_question: "Which tower can see the ocean without any equal-or-taller tower to its right?"
    invariant_rule: "Sweep from the ocean leftward; retain index i only when height[i] exceeds the tallest height seen so far, then reverse the retained indices."
    code_mapping: "var res []int; maxH := 0; if heights[i] > maxH { res = append(res, i); maxH = heights[i] }; for i, j := 0, len(res)-1; i < j; i, j = i+1, j-1 { res[i], res[j] = res[j], res[i] }; return res"
    counterfactual:
      scenario: "What if Buffer accepted a tower equal to the current right-side maximum?"
      consequence: "Index 2 would be shown as visible though index 3 blocks it."
  anchor:
    technique: "right-to-left running maximum"
    performer: "buffer"
    action: "Buffer compares each chimney with the highest one closer to the sea."
    apparatus: "a brass foundry roofline facing a painted ocean on the right, with five numbered chimney towers of heights 4,2,3,3,1 and a sliding sightline gauge"
    expression: "two neighboring height-3 towers compete, but the left one is blocked by the equal tower nearer the sea"
  witness: null
  data:
    representation: "a brass foundry roofline facing a painted ocean on the right, with five numbered chimney towers of heights 4,2,3,3,1 and a sliding sightline gauge"
    input_sample: "heights=[4,2,3,3,1]"
    solution_target: "[0,3,4]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer compares each chimney with the highest one closer to the sea. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The sightline ruler taps each new record chimney."
    - "A sea breeze rattles the final three-number slate."
  event_effects:
    - event: "Restore street order"
      evidence: "Buffer flips the slate to street order."
      effect: "Sweep from the ocean leftward; retain index i only when height[i] exceeds the tallest height seen so far, then reverse the retained indices."
  difficulty_rug: "One fully visible neutral jute rug beneath the foundry bench has one countable dark border stripe for Easy."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
