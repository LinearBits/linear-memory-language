# Queue with Max — a physical invariant

Queue with Max uses Buffer as the scene owner. the helper belt throws away smaller arrivals yet still knows the maximum of every future queue state

```yaml
room:
  problem: "prep-stacks-queues-implement-queue-with-max"
  id: "prep-stacks-queues-queue-with-max-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-implement-queue-with-max"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-queue-with-max-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) amortized"
    space: "O(n)"
    friction_model: "Keep a descending candidate deque; on enqueue remove smaller tail candidates, on dequeue remove its head only when it equals the outgoing queue value."
  setting: "brass-clockwork-foundry-queue-with-max"
  setting_line: "a brass pneumatic workshop with a FIFO arrival belt and a second descending helper belt of coin-weight tokens, each with independently hinged exit gates"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "brass gate hinge wear"
    - "coin weight nicks"
    - "grease in belt teeth"
    - "chalk arrival arrows"
    - "felt noise pads at exits"
  learner_inference:
    problem_name_question: "Which older values can Buffer remove from the helper belt when a larger new value arrives?"
    domain_question: "Which older values can Buffer remove from the helper belt when a larger new value arrives?"
    physical_evidence: "a brass pneumatic workshop with a FIFO arrival belt and a second descending helper belt of coin-weight tokens, each with independently hinged exit gates"
    reveal: "Queue with Max — FIFO queue plus monotonic maximum deque"
  depth_layout:
    foreground: "The arrival belt holds 3 then 1, while the helper mirrors [3,1]."
    midground: "When 2 arrives, 1 leaves only the helper; after dequeue 3 the helper front becomes 2."
    background: "When 5 arrives, the helper becomes [5] and max reads 5, even after 1 dequeues."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "q.queue = append(q.queue, val)"
        visible_proof: "Buffer routes each new weight to both tracks."
        handoff: "After 3,1 arrive, queue=[3,1] and maxDQ=[3,1]."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for len(q.maxDQ) > 0 && q.maxDQ[len(q.maxDQ)-1] < val { q.maxDQ = q.maxDQ[:len(q.maxDQ)-1] }; q.maxDQ = append(q.maxDQ, val)"
        visible_proof: "Buffer ejects helper 1 but leaves real queue 1 untouched."
        handoff: "enqueue(2) makes queue=[3,1,2], maxDQ=[3,2]."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "v := q.queue[0]; q.queue = q.queue[1:]; if len(q.maxDQ) > 0 && q.maxDQ[0] == v { q.maxDQ = q.maxDQ[1:] }; return v"
        visible_proof: "Buffer lets queue 1 leave while helper 5 remains."
        handoff: "The calls return max 3, dequeue 3, max 2, max 5, dequeue 1, max 5."
  causal_inference:
    visual_paradox: "the helper belt throws away smaller arrivals yet still knows the maximum of every future queue state"
    constraint_question: "Which older values can Buffer remove from the helper belt when a larger new value arrives?"
    invariant_rule: "Keep a descending candidate deque; on enqueue remove smaller tail candidates, on dequeue remove its head only when it equals the outgoing queue value."
    code_mapping: "q.queue = append(q.queue, val); for len(q.maxDQ) > 0 && q.maxDQ[len(q.maxDQ)-1] < val { q.maxDQ = q.maxDQ[:len(q.maxDQ)-1] }; q.maxDQ = append(q.maxDQ, val); v := q.queue[0]; q.queue = q.queue[1:]; if len(q.maxDQ) > 0 && q.maxDQ[0] == v { q.maxDQ = q.maxDQ[1:] }; return v"
    counterfactual:
      scenario: "What if Buffer removed a smaller value from the real queue when a larger one arrived?"
      consequence: "FIFO dequeue would return the wrong item."
  anchor:
    technique: "FIFO queue plus monotonic maximum deque"
    performer: "buffer"
    action: "Buffer removes dominated tail candidates when a larger coin weight enters."
    apparatus: "a brass pneumatic workshop with a FIFO arrival belt and a second descending helper belt of coin-weight tokens, each with independently hinged exit gates"
    expression: "the helper belt throws away smaller arrivals yet still knows the maximum of every future queue state"
  witness: null
  data:
    representation: "a brass pneumatic workshop with a FIFO arrival belt and a second descending helper belt of coin-weight tokens, each with independently hinged exit gates"
    input_sample: "enqueue(3),enqueue(1),enqueue(2),max(),dequeue(),max(),enqueue(5),max(),dequeue(),max()"
    solution_target: "[3,3,2,5,1,5]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer removes dominated tail candidates when a larger coin weight enters. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A dominated tail token pings into the scrap cup."
    - "The helper front clicks under the maximum pointer."
  event_effects:
    - event: "Expire matching fronts only"
      evidence: "Buffer lets queue 1 leave while helper 5 remains."
      effect: "Keep a descending candidate deque; on enqueue remove smaller tail candidates, on dequeue remove its head only when it equals the outgoing queue value."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
