# Task Scheduler — a physical invariant in the Arrays wing

The learner first sees ness act in the family laundry pantry with cooling washer gates and a straight calendar rail, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-task-scheduler"
  id: "arrays-task-scheduler-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-task-scheduler"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-task-scheduler-depth-v6-rug-2026-10-29.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(m) over task count and alphabet"
    space: "O(u) for u distinct task labels in the Go frequency map"
    friction_model: "Each laundry token is counted once into a keyed frequency cabinet; one pass over distinct task types finds ties at the maximum, then the frame is computed without candidate-calendar search."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family laundry pantry with cooling washer gates and a straight calendar rail"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why must identical laundry trays be spaced apart?"
    domain_question: "Which greedy scheduling formula is driven by maximum frequency?"
    physical_evidence: "Repeated chores cannot touch across a cooling gap, so the most frequent color shapes the schedule."
    reveal: "Task Scheduler — Greedy scheduling"
  depth_layout:
    foreground: "A keyed cabinet holds three A and three B laundry tokens; the tallest two tally pegs establish maxF=3."
    midground: "Two tied pegs anchor a cooldown frame with two gaps of three positions, including the required two intervening slots."
    background: "One finished eight-slot washer rail reads A, B, idle, A, B, idle, A, B; it is longer than the six-task input row."
  implementation_sequence:
    performer: "ness"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "freq := map[string]int{}; maxF := 0; for _, t := range tasks { freq[t]++; if freq[t] > maxF { maxF = freq[t] } }"
        visible_proof: "The keyed laundry cabinet contains three A and three B tokens; its highest tally peg reaches three."
        handoff: "After counting all six tasks, maxF=3 and both A and B remain candidates for the maximal-frequency tie scan."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "cntMax := 0; for _, f := range freq { if f == maxF { cntMax++ } }; idle := (maxF-1)*(n+1) + cntMax"
        visible_proof: "Two tied tallest tally pegs close the last frame row while two cooldown gaps each reserve three washer positions."
        handoff: "With maxF=3, cntMax=2, and n=2, the required frame is (3-1)*(2+1)+2=8 slots."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if idle < len(tasks) { return len(tasks) }; return idle"
        visible_proof: "The eight-slot washer rail is longer than the six-token source row; its third and sixth slots stay empty."
        handoff: "The answer is eight intervals because the cooldown frame exceeds the six tasks."
  causal_inference:
    visual_paradox: "Repeated chores cannot touch across a cooling gap, so the most frequent color shapes the schedule."
    constraint_question: "Why does the most common chore color establish the minimum frame of intervals?"
    invariant_rule: "If maxF is the highest task frequency and countMax tasks share it, the lower bound is (maxF-1)*(n+1)+countMax; total tasks may fill or exceed idle slots."
    code_mapping: "idle := (maxF-1)*(n+1) + cntMax"
    counterfactual:
      scenario: "What if Ness packed two identical hot trays closer than n intervening intervals?"
      consequence: "Their machine cooldown would be violated even if every visible slot were occupied."
  anchor:
    technique: "Greedy scheduling"
    performer: "ness"
    action: "Ness places one A laundry tray into the next safe washer slot while all other trays and gates stay fixed."
    apparatus: "the family laundry pantry with cooling washer gates and a straight calendar rail"
    expression: "Repeated chores cannot touch across a cooling gap, so the most frequent color shapes the schedule."
  witness: null
  data:
    representation: "the family laundry pantry with cooling washer gates and a straight calendar rail"
    input_sample: "tasks=[A,A,A,B,B,B], cooldown=2"
    solution_target: "8 intervals"
  visible_motion: "Ness places one A tray into the next safe washer slot; the cabinet and other five trays stay fixed."
  sensory_tells:
    - "The cooling gates hiss steam."
    - "A brass calendar rail clicks as the tray arrives."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
