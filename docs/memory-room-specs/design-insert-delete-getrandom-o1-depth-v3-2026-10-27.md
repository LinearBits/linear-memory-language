# Insert Delete GetRandom O(1) — a family-sized physical invariant

Canonical link acts alone in the family toy workshop with a dense cubby row, brass index tags, and a blind grab cup. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-insert-delete-getrandom-o1"
  id: "design-insert-delete-getrandom-o1-depth-v3-2026-10-27"
  source_room_id: "prep-design-insert-delete-getrandom-o1"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-insert-delete-getrandom-o1-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) average per operation"
    space: "O(n)"
    friction_model: "A direct brass value tag and one tail-to-hole reach replace a full shelf walk."
  setting: "sunlit-linear-pantry-toy-workshop"
  setting_line: "the family toy workshop with a dense cubby row, brass index tags, and a blind grab cup"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What collection lets a toy arrive, leave, or be drawn fairly from the live row?"
    domain_question: "What collection design supports fast changes and equal-chance draws?"
    physical_evidence: "One live toy per cubby, a matching slot tag, a tail toy crossing into a deletion hole, and a blind draw cup."
    reveal: "Insert Delete GetRandom O(1) — Randomized Sets"
  depth_layout:
    foreground: "No cubby between the first and last live toy is empty."
    midground: "Link moves the fox toy into the vacancy and re-pins its index tag."
    background: "The lowered blind cup cannot land on a deleted empty position."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if _,ok:=s.idx[val];ok { return false }; s.idx[val]=len(s.nums); s.nums=append(s.nums,val); return true"
        visible_proof: "No cubby between the first and last live toy is empty."
        handoff: "Reject duplicate insertions; append a new value only at the end."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "i,ok:=s.idx[val]; if !ok { return false }; last:=s.nums[len(s.nums)-1]; s.nums[i]=last; s.idx[last]=i; s.nums=s.nums[:len(s.nums)-1]; delete(s.idx,val); return true"
        visible_proof: "Link moves the fox toy into the vacancy and re-pins its index tag."
        handoff: "Repair the moved value’s map entry before popping the tail; self-copy is safe when removing the last value."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return s.nums[rand.Intn(len(s.nums))]"
        visible_proof: "The lowered blind cup cannot land on a deleted empty position."
        handoff: "A random array index gives each current value equal probability."
  causal_inference:
    visual_paradox: "removing a middle toy never leaves a gap for the blind grab"
    constraint_question: "What must happen to the final toy and its brass tag after a middle toy leaves?"
    invariant_rule: "The array holds each live value exactly once without gaps and pos[vals[i]]==i after every operation; a uniformly chosen slot is a uniformly chosen live member."
    code_mapping: "i,ok:=s.idx[val]; if !ok { return false }; last:=s.nums[len(s.nums)-1]; s.nums[i]=last; s.idx[last]=i; s.nums=s.nums[:len(s.nums)-1]; delete(s.idx,val); return true"
    counterfactual:
      scenario: "What if Link moved the tail toy but left its old index tag?"
      consequence: "A later removal could read a stale position beyond the shortened row and panic."
  anchor:
    technique: "dense array with value-to-index hash map and swap deletion"
    performer: "link"
    action: "Link moves the final live toy into the vacated middle cubby and repairs its brass tag."
    apparatus: "the family toy workshop with a dense cubby row, brass index tags, and a blind grab cup"
    expression: "Link removes a toy from a middle cubby and immediately hauls the last toy into its empty place before the blind grab cup descends."
  witness: null
  data:
    representation: "One live toy per cubby, a matching slot tag, a tail toy crossing into a deletion hole, and a blind draw cup."
    input_sample: "insert 1, insert 2, remove 1, getRandom"
    solution_target: "the only possible draw is 2"
  visible_motion: "Link moves the final live toy into the vacated middle cubby and repairs its brass tag."
  sensory_tells:
    - "Fine wood dust hangs at the vacated cubby."
    - "A brass tag is caught at the instant of its re-pin click."
  event_effects:
    - event: "A middle toy is removed."
      evidence: "The last live toy visibly moves into its vacancy and its tag changes slot."
      effect: "The row stays dense, so a blind slot draw cannot select a deleted toy."
  trap: "A duplicate fox is already in the dense cubby row; Destiny offers a second fox for insertion, but the membership guard returns false before changing the slots."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
