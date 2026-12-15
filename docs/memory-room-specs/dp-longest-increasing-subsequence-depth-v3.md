# Longest Increasing Subsequence — Binary Search

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-66-longest-increasing-subsequence"
  id: "dp-longest-increasing-subsequence-depth-v3-2026-10-27"
  source_room_id: "imp-66-longest-increasing-subsequence"
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-longest-increasing-subsequence-depth-v5-2026-10-29.png"
  publication_state: test
  difficulty: Medium
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family-height-marker rail in a warm stone-vault alcove"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Each rail notch stands for a possible rising-chain length."
    midground: "Binary search locates the leftmost marker at least as tall as the new item."
    background: "The finished smallest-tail rail reads 1,2,5,6 in strictly increasing order while the original input ribbon retains 3,1,4,1,5,9,2,6."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "A chain becomes easier to extend when its final marker moves lower, yet its recorded length stays the same. She changes one notch, preserving all shorter possibilities."
    reveal_problem: "Longest Increasing Subsequence"
    reveal_domain: "Binary Search"
  causal_inference:
    visual_paradox: "A chain becomes easier to extend when its final marker moves lower, yet its recorded length stays the same."
    constraint_question: "Why replace an existing tail instead of appending every new height?"
    invariant_rule: "tails[k] is the smallest possible ending value of an increasing subsequence of length k+1; binary search finds the first tail >= x."
    code_mapping: "if tails[mid] < x { low = mid+1 } else { high = mid }; tails[low] = x"
    counterfactual:
      scenario: "If Tya searched for the first tail greater than x?"
      consequence: "Equal values could extend a supposedly strictly increasing sequence."
  anchor:
    technique: "patience tails with lower-bound binary search"
    performer: "tya"
    action: "Tya slides one end marker to the leftmost admissible rail notch."
    apparatus: "Tya’s sliding marker"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Tya slides one end marker to the leftmost admissible rail notch."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family-height-marker rail in a warm stone-vault alcove"
    input_sample: "For [3,1,4,1,5,9,2,6], the length is four; final tails are [1,2,5,6]."
    solution_target: "Return len(tails), not the sum of their values."
  code_recovery:
    - zone: foreground
      code_mapping: "tails := []int{}"
      visible_proof: "The original input ribbon reads 3,1,4,1,5,9,2,6 separately from the smallest-tail rail."
    - zone: midground
      code_mapping: "for low < high { mid := low + (high-low)/2; if tails[mid] < x { low = mid+1 } else { high = mid } }"
      visible_proof: "Tya's brass caliper changes one notch on the ordered tail rail."
    - zone: background
      code_mapping: "if low == len(tails) { tails = append(tails, x) } else { tails[low] = x }; return len(tails)"
      visible_proof: "Four occupied notches read sorted tails 1,2,5,6, so the answer is length four."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
