# Find Right Interval — a physical invariant

Find Right Interval uses Tya as the scene owner. a ribbon can hand off exactly at its end time, but the [3,4] ribbon has no later start and receives -1.

```yaml
room:
  problem: "imp-50-find-right-interval"
  id: "imp-find-right-interval-depth-v3-2026-10-27"
  source_room_id: "imp-50-find-right-interval"
  grammar: "v3.1"
  asset_version: v4
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-find-right-interval-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "Sort starts with original indices, then lower-bound each end against start values; record that index or -1 if no start remains."
  setting: "sunlit-pantry-appointment-strip-rail"
  setting_line: "a sunlit appointment pantry with three interval ribbons [3,4],[2,3],[1,2], a start-time index rail, and three right-interval answer tags"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed appointment ribbons"
    - "brass start-rail teeth"
    - "pencil index labels"
    - "pine appointment shelf grain"
    - "sunlit dust at the end gate"
  learner_inference:
    problem_name_question: "How does Tya find the smallest start at or after each interval's end while preserving original indices?"
    domain_question: "How does Tya find the smallest start at or after each interval's end while preserving original indices?"
    physical_evidence: "a sunlit appointment pantry with three interval ribbons [3,4],[2,3],[1,2], a start-time index rail, and three right-interval answer tags"
    reveal: "Find Right Interval — Binary Search"
  depth_layout:
    foreground: "Tya labels three original ribbons 0,1,2 and sorts their starts separately."
    midground: "She lower-bounds each end against the sorted start rail."
    background: "The pink end-four ribbon reaches no start and drops to the separate -1 cup; the other two touch equal-time starts."
  code_recovery:
    - zone: "foreground"
      code_mapping: "starts:=make([][2]int,len(intervals)); for i,x:=range intervals { starts[i]=[2]int{x[0],i} }; sort.Slice(starts,func(i,j int)bool{return starts[i][0]<starts[j][0]})"
      visible_proof: "Tya separates a sorted start rail from three original-index ribbons."
    - zone: "midground"
      code_mapping: "bound:=func(end int)int { lo,hi:=0,len(starts); for lo<hi { mid:=lo+(hi-lo)/2; if starts[mid][0]<end { lo=mid+1 } else { hi=mid } }; return lo }"
      visible_proof: "Tya slides the caliper to the first eligible start for each end."
    - zone: "background"
      code_mapping: "ans:=make([]int,len(intervals)); for i,x:=range intervals { p:=bound(x[1]); if p==len(starts) { ans[i]=-1 } else { ans[i]=starts[p][1] } }; return ans"
      visible_proof: "Green end two touches blue start two, blue end three touches pink start three, and pink end four has no successor."
  causal_inference:
    visual_paradox: "a ribbon can hand off exactly at its end time, but the [3,4] ribbon has no later start and receives -1"
    constraint_question: "How does Tya find the smallest start at or after each interval's end while preserving original indices?"
    invariant_rule: "Sort starts with original indices, then lower-bound each end against start values; record that index or -1 if no start remains."
    code_mapping: "p:=bound(end); if p==len(starts) { ans[i]=-1 } else { ans[i]=starts[p][1] }"
    counterfactual:
      scenario: "What if Tya required a start strictly greater than an end?"
      consequence: "She would miss valid endpoint-sharing matches such as [1,2] handing off to [2,3]."
  anchor:
    technique: "sorted starts plus lower-bound search"
    performer: "tya"
    action: "Tya slides the start-time caliper to the first start not earlier than an interval end."
    apparatus: "a sunlit appointment pantry with three interval ribbons [3,4],[2,3],[1,2], a start-time index rail, and three right-interval answer tags"
    expression: "a ribbon can hand off exactly at its end time, but the [3,4] ribbon has no later start and receives -1"
  witness: null
  data:
    representation: "a sunlit appointment pantry with three interval ribbons [3,4],[2,3],[1,2], a start-time index rail, and three right-interval answer tags"
    input_sample: "intervals=[[3,4],[2,3],[1,2]]"
    solution_target: "[-1,0,1]"
  visible_motion: "Tya slides one lower-bound caliper to the shared endpoint while the three interval ribbons remain fixed."
  sensory_tells:
    - "A handoff ribbon brushes the exact endpoint marker."
    - "The no-successor tag drops into a small -1 cup."
  event_effects:
    - event: "Report original indices"
      evidence: "The endpoint connectors and empty -1 cup map the original pink, blue, green ribbons to -1,0,1."
      effect: "Each interval receives its matching original index or -1."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The trace carries the exact catalog input and output while physical endpoint connectors keep the invariant visible.
