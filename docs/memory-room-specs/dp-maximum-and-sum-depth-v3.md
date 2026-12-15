# Maximum AND Sum of Array — Bitmask DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-72-maximum-and-sum-of-array"
  id: "dp-maximum-and-sum-depth-v3-2026-10-27"
  source_room_id: "imp-72-maximum-and-sum-of-array"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-maximum-and-sum-depth-v6-2026-10-29.png"
  publication_state: test
  difficulty: Hard
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family sorting-cubby bench in the amber stone archive"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Each slot uses two bits to remember how many seats are filled."
    midground: "Try a slot only while its stored occupancy is below two."
    background: "Only stencil holes present in both the item and the cubby glow; their bitwise overlap adds to the best remaining score."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Only holes shared by the keepsake and cubby mask shine, while a tempting full cubby remains shut. A full pair of seats physically blocks the next item."
    reveal_problem: "Maximum AND Sum of Array"
    reveal_domain: "Bitmask DP"
  causal_inference:
    visual_paradox: "Only holes shared by the keepsake and cubby mask shine, while a tempting full cubby remains shut."
    constraint_question: "Which shared holes score, and which cubby still has a legal seat?"
    invariant_rule: "Two bits encode each slot occupancy (zero, one, two); a legal placement earns nums[idx] AND slot plus the best remaining score memoized by state."
    code_mapping: "occ := (state >> (2 * (slot - 1))) & 3; if occ < 2 { next := state + (1 << (2 * (slot - 1))); val := (nums[idx] & slot) + btMaxAndSum(nums, idx+1, next, numSlots, memo) }"
    counterfactual:
      scenario: "If light passed through a hole present on only one stencil?"
      consequence: "A bit absent from one operand would score even though bitwise AND must exclude it."
  anchor:
    technique: "memoized assignment with two-bit occupancy per slot"
    performer: "dex"
    action: "Dex aligns one keepsake mask with an open cubby stencil."
    apparatus: "Two perforated brass masks and a two-seat cubby gate"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Dex aligns one keepsake mask with an open cubby stencil."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family sorting-cubby bench in the amber stone archive"
    input_sample: "Nums [3,3,2] and two slots yield maximum AND sum five."
    solution_target: "Cache the maximum for the state before returning."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
