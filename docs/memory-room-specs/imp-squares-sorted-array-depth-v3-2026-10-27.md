# Squares of a Sorted Array — a physical invariant

Squares of a Sorted Array uses Tya as the scene owner. the leftmost negative block can square larger than middle positive blocks, yet choosing the larger endpoint square from the back keeps the output sorted.

```yaml
room:
  problem: "imp-56-squares-of-a-sorted-array"
  id: "imp-squares-sorted-array-depth-v3-2026-10-27"
  source_room_id: "imp-56-squares-of-a-sorted-array"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-squares-sorted-array-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "The largest remaining absolute value is at one sorted-array end; square that end into the last open output slot, then move only its pointer inward."
  setting: "sunlit-pantry-opposite-end-square-calipers"
  setting_line: "a sunlit linear pantry with sorted signed number blocks -4,-1,0,3,10, opposite-end brass calipers, and a five-slot output rack filled from the right"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "chalk minus signs on clay blocks"
    - "brass caliper thumb wear"
    - "pine rack grain"
    - "sunlit flour dust"
    - "soft felt under output slots"
  learner_inference:
    problem_name_question: "Why does filling the result from right to left using the two ends yield ascending squares?"
    domain_question: "Why does filling the result from right to left using the two ends yield ascending squares?"
    physical_evidence: "a sunlit linear pantry with sorted signed number blocks -4,-1,0,3,10, opposite-end brass calipers, and a five-slot output rack filled from the right"
    reveal: "Squares of a Sorted Array — Two Pointers"
  depth_layout:
    foreground: "Tya clamps both ends of the signed number rack."
    midground: "She compares endpoint square weights and fills the rightmost free output slot."
    background: "Five ascending square blocks fill the output rack."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "out:=make([]int,len(nums)); left,right:=0,len(nums)-1"
        visible_proof: "Tya grips the -4 and 10 endpoints of the sorted rack."
        handoff: "For [-4,-1,0,3,10], compare squares 16 and 100 first."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for write:=len(nums)-1;write>=0;write-- { a,b:=nums[left]*nums[left],nums[right]*nums[right]; if a>b { out[write]=a; left++ } else { out[write]=b; right-- } }"
        visible_proof: "Tya places the larger endpoint square into the rightmost empty slot."
        handoff: "Ten produces 100 in the last slot before -4 produces 16."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return out"
        visible_proof: "Tya reveals five ascending square blocks in the final rack."
        handoff: "Return [0,1,9,16,100]."
  causal_inference:
    visual_paradox: "the leftmost negative block can square larger than middle positive blocks, yet choosing the larger endpoint square from the back keeps the output sorted"
    constraint_question: "Why does filling the result from right to left using the two ends yield ascending squares?"
    invariant_rule: "The largest remaining absolute value is at one sorted-array end; square that end into the last open output slot, then move only its pointer inward."
    code_mapping: "if nums[left]*nums[left]>nums[right]*nums[right] { out[write]=nums[left]*nums[left]; left++ } else { out[write]=nums[right]*nums[right]; right-- }"
    counterfactual:
      scenario: "What if Tya squared the input in place and trusted the original order?"
      consequence: "The negative -4 would produce 16 before smaller 0,1,9 values, so the output would not be sorted."
  anchor:
    technique: "opposing two pointers with descending fill"
    performer: "tya"
    action: "Tya moves only the caliper whose endpoint has the larger square."
    apparatus: "a sunlit linear pantry with sorted signed number blocks -4,-1,0,3,10, opposite-end brass calipers, and a five-slot output rack filled from the right"
    expression: "the leftmost negative block can square larger than middle positive blocks, yet choosing the larger endpoint square from the back keeps the output sorted"
  witness: null
  data:
    representation: "a sunlit linear pantry with sorted signed number blocks -4,-1,0,3,10, opposite-end brass calipers, and a five-slot output rack filled from the right"
    input_sample: "nums=[-4,-1,0,3,10]"
    solution_target: "[0,1,9,16,100]"
  visible_motion: "Only the middle Tya echo performs the active step: Tya moves only the caliper whose endpoint has the larger square. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A large square block lands in the far-right slot with a hollow wooden tap."
    - "One caliper slides inward with a dry brass scrape."
  event_effects:
    - event: "Read ascending squares"
      evidence: "Tya reveals five ascending square blocks in the final rack."
      effect: "Every original element was consumed once; the completed rack is sorted."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
