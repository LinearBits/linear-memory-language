# Stack with Min — a physical invariant

Stack with Min uses Buffer as the scene owner. the minimum can disappear when its plate is popped, yet the next exposed plate already knows the earlier minimum

```yaml
room:
  problem: "prep-stacks-queues-implement-stack-with-min"
  id: "prep-stacks-queues-stack-with-min-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-implement-stack-with-min"
  grammar: "v3.1"
  asset_version: "v4"
  draft_preview_asset: /assets/memory-scene-previews/prep-stacks-queues-implement-stack-with-min-linked-v1.png
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-stack-with-min-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) per operation"
    space: "O(n)"
    friction_model: "Store with each pushed value the minimum of that value and the previous top minimum; the top note is always the current stack minimum."
  setting: "brass-clockwork-foundry-stack-with-min"
  setting_line: "a clockwork foundry stack of pancake-shaped metal plates, each plate carrying a tiny attached minimum note that descends with it when popped"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "steel plate scuffs"
    - "pencil minimum notes"
    - "felt between plates"
    - "brass lifting-hook scratches"
    - "flour-like foundry dust"
  learner_inference:
    problem_name_question: "What must Buffer write on every new plate so a pop restores the correct prior minimum?"
    domain_question: "What must Buffer write on every new plate so a pop restores the correct prior minimum?"
    physical_evidence: "a clockwork foundry stack of pancake-shaped metal plates, each plate carrying a tiny attached minimum note that descends with it when popped"
    reveal: "Stack with Min — per-node running minimum"
  depth_layout:
    foreground: "Plates 5,3,7 have notes 5,3,3 from bottom to top."
    midground: "A 2 plate arrives with note 2, then is popped to reveal the old note 3."
    background: "Further pops expose 7 then 3; the bottom plate still reports minimum 5."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "type minStackNode struct { val int; min int; next *minStackNode }"
        visible_proof: "Buffer attaches a note to every new plate."
        handoff: "Push 5,3,7 creates (5,5),(3,3),(7,3)."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "m := val; if s.top != nil && s.top.min < m { m = s.top.min }; s.top = &minStackNode{val: val, min: m, next: s.top}"
        visible_proof: "Buffer compares 2 with the previous 3 note."
        handoff: "Push 2 makes the top pair (2,2)."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "v := s.top.val; s.top = s.top.next; return v"
        visible_proof: "Buffer lifts plates and reads the note beneath."
        handoff: "After pop 2, Min()=3; later pop 7 and 3 leaves Min()=5."
  causal_inference:
    visual_paradox: "the minimum can disappear when its plate is popped, yet the next exposed plate already knows the earlier minimum"
    constraint_question: "What must Buffer write on every new plate so a pop restores the correct prior minimum?"
    invariant_rule: "Store with each pushed value the minimum of that value and the previous top minimum; the top note is always the current stack minimum."
    code_mapping: "type minStackNode struct { val int; min int; next *minStackNode }; m := val; if s.top != nil && s.top.min < m { m = s.top.min }; s.top = &minStackNode{val: val, min: m, next: s.top}; v := s.top.val; s.top = s.top.next; return v"
    counterfactual:
      scenario: "What if Buffer kept only one global minimum variable?"
      consequence: "After popping the minimum value, the earlier minimum would be lost."
  anchor:
    technique: "per-node running minimum"
    performer: "buffer"
    action: "Buffer stamps each new plate with the smaller of its value and the prior top note."
    apparatus: "a clockwork foundry stack of pancake-shaped metal plates, each plate carrying a tiny attached minimum note that descends with it when popped"
    expression: "the minimum can disappear when its plate is popped, yet the next exposed plate already knows the earlier minimum"
  witness: null
  data:
    representation: "a clockwork foundry stack of pancake-shaped metal plates, each plate carrying a tiny attached minimum note that descends with it when popped"
    input_sample: "push(5),push(3),push(7),min(),push(2),min(),pop(),min(),pop(),pop(),min()"
    solution_target: "[3,2,2,3,7,3,5]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer stamps each new plate with the smaller of its value and the prior top note. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Each new plate lands with a damped metallic thud."
    - "A revealed minimum note rustles as the upper plate lifts."
  event_effects:
    - event: "Read the exposed top note"
      evidence: "Buffer lifts plates and reads the note beneath."
      effect: "Store with each pushed value the minimum of that value and the previous top minimum; the top note is always the current stack minimum."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
