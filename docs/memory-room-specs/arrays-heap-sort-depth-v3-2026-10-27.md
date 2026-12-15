# Heap Sort — a physical invariant in the Arrays wing

The learner first sees bruno act in the family shoe workshop with a triangular max-heap rack and sorted suffix rail, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "heap-sort"
  id: "arrays-heap-sort-depth-v3-2026-10-27"
  source_room_id: "heap-sort"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-heap-sort-depth-v5-2026-10-28.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(1) auxiliary"
    friction_model: "The top boot retires once per extraction and its replacement descends at most the height of the shoe tree; the rack is reused in place."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family shoe workshop with a triangular max-heap rack and sorted suffix rail"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why can the largest boot leave the family tree each round?"
    domain_question: "Which in-place sort repeatedly extracts a max-heap root?"
    physical_evidence: "The largest boot always comes from the top and retires behind a divider, even though the remaining rack is not sorted."
    reveal: "Heap Sort — Heap sorting"
  depth_layout:
    foreground: "Every parent shoe is at least as large as its children after bottom-up sifting."
    midground: "The max root exchanges with the last active slot."
    background: "The replacement root descends until every parent again dominates its children."
  implementation_sequence:
    performer: "bruno"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "n:=len(nums); for i:=n/2-1; i>=0; i-- { siftDown(nums,i,n) }"
        visible_proof: "Every parent shoe is at least as large as its children after bottom-up sifting."
        handoff: "An in-place heap uses array child slots 2*i+1 and 2*i+2."
      -
        zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for end:=n-1; end>0; end-- { nums[0],nums[end]=nums[end],nums[0]"
        visible_proof: "The max root exchanges with the last active slot."
        handoff: "The retired suffix at [end,n) is already sorted and never reenters the heap."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "siftDown(nums,0,end) }"
        visible_proof: "The replacement root descends while the completed right suffix stays fenced off."
        handoff: "Shrink the heap boundary before sifting; the retired boot stays untouched."
  causal_inference:
    visual_paradox: "The largest boot always comes from the top and retires behind a divider, even though the remaining rack is not sorted."
    constraint_question: "Why is the root safe to move to the final unsorted position?"
    invariant_rule: "The max-heap parent >= children property places the current maximum at index zero; after extraction, sift-down restores this property within the smaller heap."
    code_mapping: "nums[0],nums[end]=nums[end],nums[0]"
    counterfactual:
      scenario: "What if Bruno shrank the heap without sifting the new root down?"
      consequence: "The next extraction might retire a nonmaximum shoe and the suffix would become incorrectly ordered."
  anchor:
    technique: "Heap sorting"
    performer: "bruno"
    action: "Bruno trades the largest top boot with the last active shoe before shrinking the heap."
    apparatus: "the family shoe workshop with a triangular max-heap rack and sorted suffix rail"
    expression: "The largest boot always comes from the top and retires behind a divider, even though the remaining rack is not sorted."
  witness: null
  data:
    representation: "the family shoe workshop with a triangular max-heap rack and sorted suffix rail"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  visible_motion: "Bruno trades the largest top boot with the last active shoe before shrinking the heap."
  sensory_tells:
    - "The brass tree rails chime."
    - "Fine leather dust hangs by the extracted boot."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
