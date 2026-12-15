# prep-arrays-task-scheduler — 2nd solution (Priority-queue cooldown simulation)

This published room uses the [1st solution room](arrays-task-scheduler-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-task-scheduler
  id: arrays-task-scheduler-solution-2-v3-2026-10-28
  source_room_id: arrays-task-scheduler-depth-v3-2026-10-27
  source_problem_id: prep-arrays-task-scheduler
  source_solution_approach_id: priority-queue-cooldown-simulation
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-task-scheduler-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(T log u) for T elapsed intervals and u distinct task types"
    space: "O(u) heap and cooldown queue"
    friction_model: "A ranking heap is revisited each elapsed interval, while a cooldown gate may force idle travel; at most one cooling token per task type remains queued."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family laundry pantry with cooling washer gates and a straight calendar rail
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why must identical laundry trays be spaced apart?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: The most urgent basket rises from a heap, then waits behind a timed cooldown gate before it can return.
    reveal: prep-arrays-task-scheduler — Priority-queue cooldown simulation
  depth_layout:
    foreground: A triangular rack orders available task types by remaining loads.
    midground: The highest remaining count takes the current washer slot.
    background: Unfinished work waits in a dated queue; empty availability creates an idle slot.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Count and heap tasks
        code_mapping: "frequencies := map[byte]int{}; for _, task := range tasks { frequencies[task]++ }; available := taskCountHeap{}; for _, count := range frequencies { available = append(available, count) }; heap.Init(&available)"
        visible_proof: A triangular rack orders available task types by remaining loads.
        handoff: "Count A=3 and B=3, then heap both task types; the first washer slot may take either tied maximum."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Run one available task
        code_mapping: "time++; if available.Len() > 0 { remaining := heap.Pop(&available).(int)-1; if remaining > 0 { cooling = append(cooling, coolingTask{remaining: remaining, readyAt: time+n}) } }"
        visible_proof: The highest remaining count takes the current washer slot.
        handoff: "After A runs at time 1, A has two loads left but stays behind a gate until time 4; B runs at time 2 and the third slot is idle."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Respect cooldown time
        code_mapping: "for len(cooling) > 0 && cooling[0].readyAt <= time { heap.Push(&available, cooling[0].remaining); cooling = cooling[1:] }; return time"
        visible_proof: Unfinished work waits in a dated queue; empty availability creates an idle slot.
        handoff: "Release A at time 4 and B at time 5; the schedule A,B,idle,A,B,idle,A,B uses eight intervals."
  causal_inference:
    visual_paradox: The most urgent basket rises from a heap, then waits behind a timed cooldown gate before it can return.
    constraint_question: "Why can a task return to the available heap only after its dated cooldown gate opens?"
    invariant_rule: At each time slot choose the available task with largest remaining count, and release unfinished tasks only after cooldown.
    code_mapping: "time++; if available.Len() > 0 { remaining := heap.Pop(&available).(int)-1; if remaining > 0 { cooling = append(cooling, coolingTask{remaining: remaining, readyAt: time+n}) } }"
    counterfactual:
      scenario: Release a task before n full intervening slots have passed.
      consequence: The same laundry type is scheduled again too soon and violates its cooldown.
  anchor:
    technique: Priority-queue cooldown simulation
    performer: ness
    action: Ness takes the available laundry task with the most remaining loads for the current washer slot.
    apparatus: the family laundry pantry with cooling washer gates and a straight calendar rail
    expression: The most urgent basket rises from a heap, then waits behind a timed cooldown gate before it can return.
  witness: null
  data:
    representation: "One washer timeline, a max-count task heap, and a dated cooling queue for A and B laundry trays."
    input_sample: tasks=[A,A,A,B,B,B], cooldown=2
    solution_target: 8 intervals
  worked_trace:
    input: tasks=[A,A,A,B,B,B], cooldown=2
    three_stages:
      - "The heap starts with counts A=3 and B=3; the cooling queue is empty."
      - "A runs at 1 and B at 2; neither can return by slot 3, so slot 3 is idle."
      - "Repeat A,B,idle,A,B; all six jobs finish at time 8 with two idle intervals."
    expected_result: 8 intervals
  visible_motion: Ness takes the available laundry task with the most remaining loads for the current washer slot.
  sensory_tells:
    - The cooling gates hiss steam.
    - A brass calendar rail clicks as the tray arrives.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
