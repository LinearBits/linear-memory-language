# Binary Search — a physical invariant in the Binary search wing

The learner sees ness act in orderly jam pantry with a halving shutter, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "binary-search"
  id: "free-binary-search-depth-v3-2026-10-27"
  source_room_id: "binary-search"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-binary-search-depth-v4-rug-legacy-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(log n)"
    space: "O(1)"
    friction_model: "One shutter discards about half of the remaining ordered shelf per comparison."
  setting: "orderly jam pantry with a halving shutter"
  setting_line: "orderly jam pantry with a halving shutter"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which jar holds target 9?"
    domain_question: "How can one midpoint test close off half of the sorted shelf?"
    physical_evidence: "Ness shuts three unopened jars after touching only the middle one."
    reveal: "Binary Search — Binary search"
  depth_layout:
    foreground: "Six jars stand in ascending order from -1 through 12."
    midground: "Ness holds a brass caliper over midpoint 3 while the single shutter covers -1,0,3."
    background: "The surviving right shelf contains 5,9,12, and the next midpoint is jar 9."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "lo, hi := 0, len(nums)-1"
      visible_proof: "All six ordered jars are initially in the window."
      handoff: "The bounds are inclusive."
    -
      zone: "midground"
      code_mapping: "mid := lo + (hi-lo)/2; if nums[mid] < target { lo = mid + 1 }"
      visible_proof: "A brass caliper touches 3 and the left shutter closes."
      handoff: "Next lo is index 3."
    -
      zone: "background"
      code_mapping: "if nums[mid] == target { return mid }"
      visible_proof: "The second midpoint jar is 9 at index 4."
      handoff: "Return 4; a crossed window returns -1."
  causal_inference:
    visual_paradox: "Ness shuts three unopened jars after touching only the middle one."
    constraint_question: "Why is every jar through 3 guaranteed too small for target 9?"
    invariant_rule: "In a sorted interval, if nums[mid] < target, all indices at or left of mid are too small; continue at mid+1."
    code_mapping: "mid := lo + (hi-lo)/2; if nums[mid] < target { lo = mid + 1 }"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If Ness kept the discarded left half or moved hi left after seeing 3, she could miss the target at index 4."
  anchor:
    technique: "Binary search"
    performer: "ness"
    action: "Ness closes one shutter over the left three jars after the midpoint 3 falls below target 9."
    apparatus: "orderly jam pantry with a halving shutter"
    expression: "Ness shuts three unopened jars after touching only the middle one."
  witness: null
  data:
    representation: "orderly jam pantry with a halving shutter"
    input_sample: "nums=[-1,0,3,5,9,12], target=9"
    worked_trace: "lo0 hi5 mid2 value3 <9 so lo3; lo3 hi5 mid4 value9 so return4."
    solution_target: "index 4"
  visible_motion: "Ness closes one shutter over the left three jars after the midpoint 3 falls below target 9."
  sensory_tells:
    - "The shutter vibrates with a short brass ring."
    - "Fine sugar dust hangs in the sunbeam."
  texture_details:
    - "checked jar-lid cloth"
    - "scratched brass caliper"
    - "worn pantry wood grain"
    - "jam residue on glass rims"
    - "stitched detective-coat cuff"
  event_effects: []
  trap: null
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.
