# Moving Average in Sliding Window — a physical invariant

Moving Average in Sliding Window uses Buffer as the scene owner. the average changes when a new score arrives, yet only the entering and leaving scores need touch the sum dial

```yaml
room:
  problem: "prep-stacks-queues-find-moving-average-in-sliding"
  id: "prep-stacks-queues-moving-average-sliding-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-find-moving-average-in-sliding"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-moving-average-sliding-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(1) per next"
    space: "O(size)"
    friction_model: "Maintain a queue of at most size scores and their running sum; subtract the outgoing score, add the incoming one, then divide by current count."
  setting: "brass-clockwork-foundry-moving-average-sliding"
  setting_line: "a pneumatic scoreboard workshop with a three-slot score conveyor, an intake chute, an exit chute, and a brass running-sum dial"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "chalk score digits"
    - "rubbed conveyor rollers"
    - "brass dial fingerprints"
    - "paper scoreboard fibers"
    - "felt dust by exit chute"
  learner_inference:
    problem_name_question: "How can Buffer update a moving average without recounting every score in the window?"
    domain_question: "How can Buffer update a moving average without recounting every score in the window?"
    physical_evidence: "a pneumatic scoreboard workshop with a three-slot score conveyor, an intake chute, an exit chute, and a brass running-sum dial"
    reveal: "Moving Average in Sliding Window — fixed-size queue and running sum"
  depth_layout:
    foreground: "Scores 1,10,3 fill the conveyor; sum 14 gives 14/3."
    midground: "As 5 arrives, 1 exits, so the sum changes 14-1+5=18."
    background: "The window [3,5,2] gives 10/3 after 10 exits."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "m.dq = append(m.dq, val); m.sum += float64(val)"
        visible_proof: "Buffer opens three slots and seats the first score."
        handoff: "After next(1), the average is 1; after next(10), it is 5.5."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if len(m.dq) > m.winSize { m.sum -= float64(m.dq[0]); m.dq = m.dq[1:] }"
        visible_proof: "Buffer ejects 1 while placing 5."
        handoff: "From [1,10,3] sum 14, next(5) makes [10,3,5] sum 18."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return m.sum / float64(len(m.dq))"
        visible_proof: "Buffer reads the final 10/3 mark."
        handoff: "The five answers are 1,5.5,14/3,6,10/3."
  causal_inference:
    visual_paradox: "the average changes when a new score arrives, yet only the entering and leaving scores need touch the sum dial"
    constraint_question: "How can Buffer update a moving average without recounting every score in the window?"
    invariant_rule: "Maintain a queue of at most size scores and their running sum; subtract the outgoing score, add the incoming one, then divide by current count."
    code_mapping: "m.dq = append(m.dq, val); m.sum += float64(val); if len(m.dq) > m.winSize { m.sum -= float64(m.dq[0]); m.dq = m.dq[1:] }; return m.sum / float64(len(m.dq))"
    counterfactual:
      scenario: "What if Buffer always divided by the full window size?"
      consequence: "The first two averages would be wrong before three scores arrive."
  anchor:
    technique: "fixed-size queue and running sum"
    performer: "buffer"
    action: "Buffer drops the oldest score before admitting a new one when the tray is full."
    apparatus: "a pneumatic scoreboard workshop with a three-slot score conveyor, an intake chute, an exit chute, and a brass running-sum dial"
    expression: "the average changes when a new score arrives, yet only the entering and leaving scores need touch the sum dial"
  witness: null
  data:
    representation: "a pneumatic scoreboard workshop with a three-slot score conveyor, an intake chute, an exit chute, and a brass running-sum dial"
    input_sample: "size=3; next(1),next(10),next(3),next(5),next(2)"
    solution_target: "[1,5.5,4.666…,6,3.333…]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer drops the oldest score before admitting a new one when the tray is full. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The outgoing score tile clicks into the exit chute."
    - "The average needle settles after one subtraction and one addition."
  event_effects:
    - event: "Divide by occupied slots"
      evidence: "Buffer reads the final 10/3 mark."
      effect: "Maintain a queue of at most size scores and their running sum; subtract the outgoing score, add the incoming one, then divide by current count."
  difficulty_rug: "One fully visible neutral jute rug beneath the score conveyor has one countable dark border stripe for Easy."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
