# Design Parking System — Capacity / counters

A test-only Design Memory Room. The scene asks the learner to infer its name and domain before revealing the implementation.

```yaml
room:
  problem: prep-design-design-parking-system
  id: design-parking-system-depth-v3-2026-10-27
  source_room_id: prep-design-design-parking-system
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-parking-system-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  setting: sunlit-linear-pantry-neighborhood-lot
  setting_line: "Canonical Bruno holds the small-car gate shut while nearby larger parking lanes visibly have open spaces."
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: "Three differently sized parking lanes each have their own chalk tally rack."
    midground: "The arriving car faces its size-matched gate, whose tally is empty."
    background: "Other lanes remain open but unchanged; the refused car waits outside."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "The mismatched spare lanes and an exhausted size-specific rack cue three independent counters, rather than a shared pool."
    reveal_problem: "Design Parking System"
    reveal_domain: "Capacity / counters"
  causal_inference:
    visual_paradox: "Parking space exists in the lot, yet Bruno refuses the arriving car."
    constraint_question: "Why can spare space in a neighboring lane not admit this car?"
    invariant_rule: "slots[t] tracks free capacity only for car type t, never drops below zero, and changes only after successful admission."
    code_mapping: "if p.slots[carType] > 0 { p.slots[carType]--; return true }; return false"
    counterfactual:
      scenario: "What if Bruno allowed a gate when its tally was zero?"
      consequence: "A car would enter a full matching lane and the counter would become negative."
  anchor:
    technique: "Capacity / counters"
    performer: bruno
    action: "hold the exhausted size-matched gate latch closed"
    apparatus: "three size-matched gates, chalk tally racks, and one incoming car"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "hold the exhausted size-matched gate latch closed"
  sensory_tells:
    - "visible spring tension in the shut gate"
    - "fine tire dust stopped before the barrier"
  event_effects: []
  data:
    representation: "separate capacity marks for large, medium, and small lanes"
    input_sample: "capacities=(1,1,0); cars=(1,2,1,3)"
    solution_target: "[true,true,false,false]"
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "return ParkingSystem{slots: [4]int{0, big, medium, small}}"
        visible_proof: "Three differently sized parking lanes each have their own chalk tally rack."
        handoff: "The constructor makes independent big, medium and small capacities of one, one and zero."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if p.slots[carType] > 0 { p.slots[carType]--; return true }; return false"
        visible_proof: "The arriving car faces its size-matched gate, whose tally is empty."
        handoff: "The small car reaches a zero small-lane counter, so admission returns false without mutation."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "p.slots[carType]--; return true"
        visible_proof: "Other lanes remain open but unchanged; the refused car waits outside."
        handoff: "Big and medium admissions spend only their own tallies; later cars to exhausted lanes return false."
  trap: "A zero small-car tally returns false; Destiny offers the rejected small car a spare big-car lane, which would spend the wrong capacity."
```

The input and answer above are the technical trace. The painting uses physical props instead of printed numbers.
