# Heap Operations — a physical invariant in the Min heap wing

The learner sees bruno act in flour-dusted brass-tray bakery, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "heap-operations"
  id: "free-heap-operations-depth-v3-2026-10-27"
  source_room_id: "heap-operations"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-heap-operations-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(log n) per insert or extract"
    space: "O(n)"
    friction_model: "Only one root-to-leaf path is repaired in a level-filled tree."
  setting: "flour-dusted brass-tray bakery"
  setting_line: "flour-dusted brass-tray bakery"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which bread comes out first when the bakery must always serve its smallest bun?"
    domain_question: "How can a tree support both adding and removing the minimum without scanning every bun?"
    physical_evidence: "The smallest bun is always available at the top even though new buns enter at the bottom."
    reveal: "Heap Operations — Min heap"
  depth_layout:
    foreground: "Five input tags read 5,3,8,1,4 beside the flour-dusted counter."
    midground: "Bruno lifts root bun 3 from the four-node heap; 4 and 8 are its children, and 5 lies below 4."
    background: "The basket already holds 1 and is ready for the next bun 3."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "h.a = append(h.a, v); h.siftUp(len(h.a) - 1)"
      visible_proof: "Input tags feed a level-filled tree."
      handoff: "After five inserts the heap is [1,3,8,5,4]."
    -
      zone: "midground"
      code_mapping: "min := h.a[0]; h.a[0] = h.a[last]; h.a = h.a[:last]; h.siftDown(0)"
      visible_proof: "One bun leaves the top while the last bun takes its place."
      handoff: "The first extract returns 1 and repairs to [3,4,8,5]."
    -
      zone: "background"
      code_mapping: "return min"
      visible_proof: "The basket contains 1 and Bruno now lifts 3."
      handoff: "A second extract returns 3; [4,5,8] remains."
  causal_inference:
    visual_paradox: "The smallest bun is always available at the top even though new buns enter at the bottom."
    constraint_question: "Why can Bruno find the minimum without inspecting the rest of the trays?"
    invariant_rule: "Each parent is no larger than either child; after root replacement, only one downward path needs repair."
    code_mapping: "min := h.a[0]; h.a[0] = h.a[last]; h.a = h.a[:last]; h.siftDown(0)"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If Bruno kept the moved last bun at the root without sifting, a smaller child could remain beneath it and the next extract would be wrong."
  anchor:
    technique: "Min heap"
    performer: "bruno"
    action: "Bruno lifts the root bun marked 3 while every child beneath it is larger."
    apparatus: "flour-dusted brass-tray bakery"
    expression: "The smallest bun is always available at the top even though new buns enter at the bottom."
  witness: null
  data:
    representation: "flour-dusted brass-tray bakery"
    input_sample: "insert [5,3,8,1,4]; extract twice"
    worked_trace: "After inserts [1,3,8,5,4]; first extract returns 1 and leaves [3,4,8,5]; second returns 3 and leaves [4,5,8]."
    solution_target: "[1,3]; remaining heap [4,5,8]"
  visible_motion: "Bruno lifts the root bun marked 3 while every child beneath it is larger."
  sensory_tells:
    - "Flour motes hang around the lifted bun."
    - "The brass tray rings from a single root movement."
  texture_details:
    - "flour in the brass tray grooves"
    - "stitched apron hem"
    - "scuffed wood counter edge"
    - "tiny copper oven rivets"
    - "crumbs around the empty basket"
  event_effects: []
  trap: null
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.
