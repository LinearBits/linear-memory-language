# Dot Product of Two Sparse Vectors — Sparse Data / two pointers

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-dot-product-of-two-sparse-vectors
  id: design-sparse-dot-product-depth-v3-2026-10-27
  source_room_id: prep-design-dot-product-of-two-sparse-vectors
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-sparse-dot-product-depth-v4-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: sunlit-linear-pantry-laundry-rails
  setting_line: "Tya with high ponytail, pink hoodie and T tee moves the lagging brass clip along two mostly empty household laundry rails."
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: "Two aligned rails have mostly empty holes and only a few occupied fabric hooks."
    midground: "One cursor clip sits at an earlier occupied socket and moves while its partner is fixed."
    background: "A matched opposing pair feeds a combined parcel into a single bowl; unmatched hooks stay out."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "Two mostly empty but position-aligned rails, single moving lower-index cursor, and one shared result bowl cue sparse vector multiplication."
    reveal_problem: "Dot Product of Two Sparse Vectors"
    reveal_domain: "Sparse Data / two pointers"
  causal_inference:
    visual_paradox: "A long empty aisle contributes nothing, while one facing occupied pair alone changes the bowl."
    constraint_question: "Why may Tya skip the earlier unmatched occupied socket without losing a later match?"
    invariant_rule: "The retained nonzero pairs are sorted by index; any lower unmatched index cannot match a later higher index in the other rail."
    code_mapping: "if sv.pairs[i][0] == vec.pairs[j][0] { res += sv.pairs[i][1] * vec.pairs[j][1]; i++; j++ } else if sv.pairs[i][0] < vec.pairs[j][0] { i++ } else { j++ }"
    counterfactual:
      scenario: "What if Tya advanced both clips on a mismatch?"
      consequence: "A later equal-position pair could be skipped, producing a falsely low dot product."
  anchor:
    technique: "Sparse Data / two pointers"
    performer: tya
    action: "advance only the lagging clip to its next occupied socket"
    apparatus: "two aligned sparse peg rails, cursor clips, fabric weight parcels, and sum bowl"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "advance only the lagging clip to its next occupied socket"
  sensory_tells:
    - "small brass clamp vibration on the moving clip"
    - "taut laundry cord at the fixed clip"
  event_effects: []
  data:
    representation: "nonzero array entry as a fabric parcel on its original index peg"
    input_sample: "[1,0,0,2,3] dot [0,3,0,4,0]"
    solution_target: "8"
  trap: null
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
