# Range Module — the interrupted sidewalk cover

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-range-module
  id: range-module-depth-v3-2026-10-27
  source_room_id: prep-design-range-module
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-range-module-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: "AddRange O(m); RemoveRange O(m); QueryRange O(log m)"
    space: "O(m) stored intervals"
    friction_model: "Bruno drags across only intersecting covers for updates; one halving search inspects query coverage"
  setting: sunlit-linear-pantry-sidewalk-workshop
  setting_line: "A neighborhood sidewalk repair bench has one straight stone path, green canvas interval covers, a bare gap, and a rigid inspection bar."
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What Design problem asks whether an entire path stretch stays covered after covers are added or lifted?"
    domain: "Which interval-set invariant explains joining touching covers, splitting a cover, and rejecting a query across the gap?"
    visible_evidence: "Touching covers merge, one removed middle patch exposes bare stones, and an inspection bar cannot rest across that gap."
  depth_layout:
    foreground: "Small canonical Bruno has joined touching green covers over one continuous run of paving stones."
    midground: "Bruno lifts one short interior patch, leaving two disjoint covered pieces and a bare gap."
    background: "The far inspection bar cannot rest over a requested span that crosses the gap; a smaller bar fits on one remaining cover."
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "for i < n && rm.intervals[i][0] <= right { if rm.intervals[i][0] < left { left = rm.intervals[i][0] }; if rm.intervals[i][1] > right { right = rm.intervals[i][1] }; i++ }"
        visible_proof: "Small canonical Bruno has joined touching green covers over one continuous run of paving stones."
        handoff: "One stored cover represents every touching or overlapping run."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if iv[0] < left { result = append(result, [2]int{iv[0], left}) }; if iv[1] > right { result = append(result, [2]int{right, iv[1]}) }"
        visible_proof: "Bruno lifts one short interior patch, leaving two disjoint covered pieces and a bare gap."
        handoff: "Removing an interior range makes left and right surviving fragments."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "i := sort.Search(len(rm.intervals), func(i int) bool { return rm.intervals[i][1] > left }); return i < len(rm.intervals) && rm.intervals[i][0] <= left && rm.intervals[i][1] >= right"
        visible_proof: "The far inspection bar cannot rest over a requested span that crosses the gap; a smaller bar fits on one remaining cover."
        handoff: "A query succeeds only if one stored interval contains it completely."
  causal_inference:
    visual_paradox: "Lifting one small patch makes a much longer claimed walk fail although green canvas remains on both sides."
    constraint_question: "Why can the inspection bar not bridge two separate covered pieces?"
    invariant_rule: "Stored intervals are sorted, disjoint, half-open; coverage of [left,right) requires one interval with start<=left and end>=right."
    code_mapping: "i := sort.Search(len(rm.intervals), func(i int) bool { return rm.intervals[i][1] > left }); return i < len(rm.intervals) && rm.intervals[i][0] <= left && rm.intervals[i][1] >= right"
    counterfactual:
      scenario: "What if Bruno treated a bare gap as covered just because there is canvas on both sides?"
      consequence: "QueryRange would incorrectly return true for a walk through uncovered stones."
  anchor:
    technique: "ordered disjoint half-open interval set"
    performer: bruno
    action: "Only Bruno's hands lift the middle green canvas patch."
    apparatus: "straight paving ruler, joined green covers, one lifted gap and inspection bars"
    expression: "protective concern for the exposed walkway"
  witness: null
  data:
    representation: "real covers on equal-width paving stones express half-open ranges"
    input_sample: "add [1,3), [5,7), [9,11), then add [3,6), remove [4,5)"
    solution_target: "query [5,7) true; query [3,6) false"
  visible_motion: "Only Bruno's hands lift the middle green canvas patch."
  sensory_tells:
    - "cloth fibers strain where the patch is lifted"
    - "the unsupported brass bar hums against the bare stone"
  event_effects:
    - event: "Bruno removes the interior cover [4,5)"
      evidence: "the previously merged [1,7) cover is physically cut by the lifted patch"
      effect: "the stored cover splits into [1,4) and [5,7) and a cross-gap query fails"
  trap: null
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
