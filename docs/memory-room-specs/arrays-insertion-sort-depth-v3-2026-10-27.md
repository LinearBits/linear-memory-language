# Insertion Sort — a physical invariant in the Arrays wing

The learner first sees tya act in the sunlit family cookbook rack with a sorted prefix and one open card gap, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "insertion-sort"
  id: "arrays-insertion-sort-depth-v3-2026-10-27"
  source_room_id: "insertion-sort"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-insertion-sort-depth-v6-rug-2026-10-29.png"
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n²) worst; O(n) best"
    space: "O(1)"
    friction_model: "Each held card can push through a whole earlier prefix; an already ordered rack needs only one comparison per card."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the sunlit family cookbook rack with a sorted prefix and one open card gap"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Where does this one recipe card fit among already ordered cards?"
    domain_question: "Which sort grows a sorted prefix by inserting the next item?"
    physical_evidence: "A new card fits inside an already ordered row after only larger earlier cards slide aside."
    reveal: "Insertion Sort — Insertion sorting"
  depth_layout:
    foreground: "The left recipe-card rack is already in order."
    midground: "A narrow open gap travels left through cards taller than the key."
    background: "Ness and Dex stand on one floor plane, taller left and shorter right, as the grounded sorted-person lineup while Tya lowers the card into the last open gap."
  implementation_sequence:
    performer: "tya"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "for i := 1; i < len(nums); i++ { key := nums[i]; j := i-1"
        visible_proof: "The left recipe-card rack is already in order."
        handoff: "The next unsorted card is removed into a temporary key before shifting."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for j >= 0 && nums[j] > key { nums[j+1] = nums[j]; j-- }"
        visible_proof: "A narrow open gap travels left through cards taller than the key."
        handoff: "For key 5 after an earlier 5, only the larger 8 shifts right; the earlier equal 5 stays before it."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "nums[j+1] = key"
        visible_proof: "Tya lowers the card into the last open gap."
        handoff: "The key enters the remaining gap; the completed prefix is still sorted and stable."
  causal_inference:
    visual_paradox: "A new card fits inside an already ordered row after only larger earlier cards slide aside."
    constraint_question: "Why can shorter prefix cards stay where they are while larger ones shift?"
    invariant_rule: "Before pass i, [0,i) is sorted; shifting values greater than key opens the correct insertion slot."
    code_mapping: "for j >= 0 && nums[j] > key { nums[j+1] = nums[j]; j-- }"
    counterfactual:
      scenario: "What if Tya overwrote a larger card instead of shifting it right?"
      consequence: "The overwritten value would be lost and the output would no longer contain the original cards."
  anchor:
    technique: "Insertion sorting"
    performer: "tya"
    action: "Tya lowers one new recipe card into the gap opened among earlier sorted cards."
    apparatus: "the sunlit family cookbook rack with a sorted prefix and one open card gap"
    expression: "A new card fits inside an already ordered row after only larger earlier cards slide aside."
  supporting_cast:
    - "Ness and Dex form a grounded height-lineup data group, taller Ness at left and shorter Dex at screen-right; neither handles the cards."
  witness: null
  data:
    representation: "the sunlit family cookbook rack with a sorted prefix and one open card gap"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  visible_motion: "Tya lowers one new recipe card into the gap opened among earlier sorted cards."
  sensory_tells:
    - "Paper edges rasp in the brass slots."
    - "Chalk dust lifts where the card lands."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
