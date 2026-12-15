# heap-sort — 2nd solution (Auxiliary min-heap extraction)

This published room uses the [1st solution room](arrays-heap-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: heap-sort
  id: arrays-heap-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-heap-sort-depth-v3-2026-10-27
  source_problem_id: heap-sort
  source_solution_approach_id: auxiliary-min-heap-extraction
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-heap-sort-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "A separate full-length min-heap rack stores every shoe; each extraction rises through a logarithmic tree path."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family shoe workshop with a separate triangular min-heap rack and ascending output rail
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does the smallest shoe leave a separate tree for the next left output slot?
    domain_question: "Which sort copies values into a min-heap and extracts the minimum into ascending slots?"
    physical_evidence: The smallest shoe repeatedly rises from a separate triangular rack while the output fills left to right.
    reveal: heap-sort — Auxiliary min-heap extraction
  depth_layout:
    foreground: Every input shoe is copied into an extra triangular rack.
    midground: The rack raises its current minimum for the next output slot.
    background: The shortened min-heap repairs its root while the completed left rail grows from smallest to largest.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Build a separate min heap
        code_mapping: heap:=append([]int(nil),nums...); for parent:=len(heap)/2-1; parent>=0; parent-- { siftMinDown(heap,parent) }
        visible_proof: Every input shoe is copied into an extra triangular rack.
        handoff: "Copy all six input shoes into a separate min-heap before filling the original row."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Extract the smallest
        code_mapping: for index:=range nums { nums[index]=heap[0]; last:=len(heap)-1; heap[0]=heap[last]; heap=heap[:last]; if len(heap)>0 { siftMinDown(heap,0) } }
        visible_proof: The rack raises its current minimum for the next output slot.
        handoff: "The root minimum 1 is popped into output slot zero; the heap repairs its root."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Repair then fill next slot
        code_mapping: for { left:=2*root+1; right:=left+1; smallest:=root; if left<len(heap) && heap[left]<heap[smallest] { smallest=left }; if right<len(heap) && heap[right]<heap[smallest] { smallest=right }; if smallest==root { return }; heap[root],heap[smallest]=heap[smallest],heap[root]; root=smallest }
        visible_proof: The shortened min-heap repairs its root while the completed left rail grows from smallest to largest.
        handoff: "Each later pop fills the next empty slot, so the output row ends 1,2,3,5,8,9."
  causal_inference:
    visual_paradox: The smallest shoe repeatedly rises from a separate triangular rack while the output fills left to right.
    constraint_question: "Why does the smallest shoe always rise to the next empty left output slot?"
    invariant_rule: Build an auxiliary min heap and repeatedly extract its minimum into successive output positions.
    code_mapping: nums[index]=heap[0]; heap[0]=heap[last]; heap=heap[:last]; if len(heap)>0 { siftMinDown(heap,0) }
    counterfactual:
      scenario: Use a max heap while filling output from left to right.
      consequence: The output begins with the largest shoe and is descending.
  anchor:
    technique: Auxiliary min-heap extraction
    performer: bruno
    action: Bruno lifts the smallest shoe from a separate heap into the next left output slot.
    apparatus: the family shoe workshop with a separate triangular min-heap rack and ascending output rail
    expression: The smallest shoe repeatedly rises from a separate triangular rack while the output fills left to right.
  witness: null
  data:
    representation: the family shoe workshop with a separate triangular min-heap rack and ascending output rail
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  worked_trace:
    input: "[5,2,8,1,9,3]"
    three_stages:
      - "Input [5,2,8,1,9,3] is copied into an auxiliary min-heap of six shoes."
      - "Pop 1 into the first empty output slot; five shoes remain in the heap."
      - "Repeated pops fill [1,2,3,5,8,9], with no duplicate insertion."
    expected_result: "[1,2,3,5,8,9]"
  visible_motion: Bruno lifts the smallest shoe from a separate heap into the next left output slot.
  sensory_tells:
    - The brass tree rails chime.
    - Fine leather dust hangs by the extracted boot.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
