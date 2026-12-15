# Missing Number in Arithmetic Progression — a physical invariant

Missing Number in Arithmetic Progression uses Tya as the scene owner. the physical spaces keep the same two-step beat, but the labels jump from 7 to 11 at the missing slot.

```yaml
room:
  problem: "imp-51-missing-number-in-arithmetic-progression"
  id: "imp-missing-arithmetic-progression-depth-v3-2026-10-27"
  source_room_id: "imp-51-missing-number-in-arithmetic-progression"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-missing-arithmetic-progression-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(log n)"
    space: "O(1)"
    friction_model: "Compute the common difference from both surviving endpoints, binary search the first index where a[mid] != a[0]+mid*diff, and return that expected value."
  setting: "sunlit-pantry-even-spaced-ticket-rail"
  setting_line: "a sunlit pantry ticket rail with evenly spaced 5,7,blank,11,13 slots, a two-step brass ruler, and a missing 9 tile"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "pencil marks on ticket slots"
    - "brass ruler thumb wear"
    - "sunlit paper dust"
    - "pine rail knots"
    - "frayed blank-slot label"
  learner_inference:
    problem_name_question: "How can Tya locate the first array position that drifts from its expected arithmetic value?"
    domain_question: "How can Tya locate the first array position that drifts from its expected arithmetic value?"
    physical_evidence: "a sunlit pantry ticket rail with evenly spaced 5,7,blank,11,13 slots, a two-step brass ruler, and a missing 9 tile"
    reveal: "Missing Number in Arithmetic Progression — Binary Search"
  depth_layout:
    foreground: "Tya measures the full endpoint span to infer a two-step interval."
    midground: "She bisects ticket positions to find the first drift from the ruler."
    background: "The missing 9 ticket fills the exact gap between 7 and 11."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "diff:=(a[len(a)-1]-a[0])/len(a); lo,hi:=0,len(a)-1"
        visible_proof: "Tya aligns the first and last tickets with a uniform step ruler."
        handoff: "For [5,7,11,13], diff=(13-5)/4=2."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for lo<hi { mid:=lo+(hi-lo)/2; expected:=a[0]+mid*diff; if a[mid]==expected { lo=mid+1 } else { hi=mid } }"
        visible_proof: "Tya moves the caliper to the first label that overshoots its position."
        handoff: "The first mismatch is index two, where expected 9 but actual 11."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return a[0]+lo*diff"
        visible_proof: "Tya fits the 9 tile between 7 and 11."
        handoff: "Return 9; a decreasing progression such as [15,13,12] returns 14."
  causal_inference:
    visual_paradox: "the physical spaces keep the same two-step beat, but the labels jump from 7 to 11 at the missing slot"
    constraint_question: "How can Tya locate the first array position that drifts from its expected arithmetic value?"
    invariant_rule: "Compute the common difference from both surviving endpoints, binary search the first index where a[mid] != a[0]+mid*diff, and return that expected value."
    code_mapping: "expected:=a[0]+mid*diff; if a[mid]==expected { lo=mid+1 } else { hi=mid }"
    counterfactual:
      scenario: "What if Tya inferred the step from the first two surviving tickets only?"
      consequence: "A missing term near the start could make that local gap twice the true difference."
  anchor:
    technique: "binary search first arithmetic-progression mismatch"
    performer: "tya"
    action: "Tya compares a midpoint ticket with its expected ruler position and discards the matching half."
    apparatus: "a sunlit pantry ticket rail with evenly spaced 5,7,blank,11,13 slots, a two-step brass ruler, and a missing 9 tile"
    expression: "the physical spaces keep the same two-step beat, but the labels jump from 7 to 11 at the missing slot"
  witness: null
  data:
    representation: "a sunlit pantry ticket rail with evenly spaced 5,7,blank,11,13 slots, a two-step brass ruler, and a missing 9 tile"
    input_sample: "a=[5,7,11,13]"
    solution_target: "9"
  visible_motion: "Only the middle Tya echo performs the active step: Tya compares a midpoint ticket with its expected ruler position and discards the matching half. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The midpoint caliper clicks at the first off-beat ticket."
    - "A new 9 tile slides into the empty slot with a paper scrape."
  event_effects:
    - event: "Fill the expected gap"
      evidence: "Tya fits the 9 tile between 7 and 11."
      effect: "The expected value at the first shifted index is the removed term."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
