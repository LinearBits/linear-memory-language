# Find Kth Largest in Stream — a physical invariant

Find Kth Largest in Stream uses Buffer as the scene owner. the smallest of the three retained largest weights is exactly the third-largest of everything seen

```yaml
room:
  problem: "prep-streams-io-find-kth-largest-in-stream"
  id: "prep-streams-io-kth-largest-stream-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-find-kth-largest-in-stream"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-kth-largest-stream-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(log k) per add"
    space: "O(k)"
    friction_model: "Keep a min-heap of only the k largest values seen; the heap root is the kth largest after each add."
  setting: "brass-clockwork-foundry-kth-largest-stream"
  setting_line: "a brass clockwork heap hopper with exactly three permanent weight cups, a temporary fourth intake cup, and arriving number weights 3,5,10,9,4 after starting weights 4,5,8,2"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "brass cup rim nicks"
    - "scuffed number weights"
    - "hopper gear oil"
    - "felt under heap cups"
    - "chalk root pointer"
  learner_inference:
    problem_name_question: "Why does Buffer eject the smallest weight whenever the heap exceeds k cups?"
    domain_question: "Why does Buffer eject the smallest weight whenever the heap exceeds k cups?"
    physical_evidence: "a brass clockwork heap hopper with exactly three permanent weight cups, a temporary fourth intake cup, and arriving number weights 3,5,10,9,4 after starting weights 4,5,8,2"
    reveal: "Find Kth Largest in Stream — bounded min-heap of k largest stream values"
  depth_layout:
    foreground: "Starting weights 4,5,8,2 leave heap cups [4,5,8] after 2 is ejected."
    midground: "Adding 3 leaves root 4; adding 5 replaces 4 and root becomes 5."
    background: "Adding 10,9,4 finishes with roots 5,8,8."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "h := &kthHeap{}; for _, v := range nums { h.push(v); if len(h.vals) > k { h.popMin() } }"
        visible_proof: "Buffer drops initial 2 out of the hopper."
        handoff: "From [4,5,8,2], eject 2 and keep [4,5,8]."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "h.push(v); if len(h.vals) > k { h.popMin() }"
        visible_proof: "Buffer removes the smallest after each arrival."
        handoff: "After add 3 root 4; after add 5 root 5."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return h.vals[0]"
        visible_proof: "Buffer points to the final root 8."
        handoff: "The add calls return [4,5,5,8,8]."
  causal_inference:
    visual_paradox: "the smallest of the three retained largest weights is exactly the third-largest of everything seen"
    constraint_question: "Why does Buffer eject the smallest weight whenever the heap exceeds k cups?"
    invariant_rule: "Keep a min-heap of only the k largest values seen; the heap root is the kth largest after each add."
    code_mapping: "h := &kthHeap{}; for _, v := range nums { h.push(v); if len(h.vals) > k { h.popMin() } }; h.push(v); if len(h.vals) > k { h.popMin() }; return h.vals[0]"
    counterfactual:
      scenario: "What if Buffer kept the three smallest weights instead?"
      consequence: "The root would describe a small value, not the third-largest seen."
  anchor:
    technique: "bounded min-heap of k largest stream values"
    performer: "buffer"
    action: "Buffer admits each arriving weight and ejects the smallest if a fourth cup appears."
    apparatus: "a brass clockwork heap hopper with exactly three permanent weight cups, a temporary fourth intake cup, and arriving number weights 3,5,10,9,4 after starting weights 4,5,8,2"
    expression: "the smallest of the three retained largest weights is exactly the third-largest of everything seen"
  witness: null
  data:
    representation: "a brass clockwork heap hopper with exactly three permanent weight cups, a temporary fourth intake cup, and arriving number weights 3,5,10,9,4 after starting weights 4,5,8,2"
    input_sample: "k=3; nums=[4,5,8,2]; add(3),add(5),add(10),add(9),add(4)"
    solution_target: "[4,5,5,8,8]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer admits each arriving weight and ejects the smallest if a fourth cup appears. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The temporary fourth weight pings into the hopper."
    - "The root cup rises to show the new kth value."
  event_effects:
    - event: "Read the kth-largest root"
      evidence: "Buffer points to the final root 8."
      effect: "Keep a min-heap of only the k largest values seen; the heap root is the kth largest after each add."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
