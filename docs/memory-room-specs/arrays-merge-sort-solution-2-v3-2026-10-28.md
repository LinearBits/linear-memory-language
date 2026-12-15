# merge-sort — 2nd solution (Top-down shared-buffer merge)

This published room uses the [1st solution room](arrays-merge-sort-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: merge-sort
  id: arrays-merge-sort-solution-2-v3-2026-10-28
  source_room_id: arrays-merge-sort-depth-v3-2026-10-27
  source_problem_id: merge-sort
  source_solution_approach_id: top-down-shared-buffer
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-merge-sort-solution-2-v4-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "Recursive halves descend logarithmic tiers, while a single shared full-length trough receives every merged run at each tier."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family comic-page workshop with two ordered piles and a brass zipper funnel
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can two ordered comic piles become one ordered pile?
    domain_question: "Which divide-and-conquer sort shares one output buffer across recursive merges?"
    physical_evidence: Separate recursive merges feed the same long trough instead of each needing a new tray.
    reveal: merge-sort — Top-down shared-buffer merge
  depth_layout:
    foreground: Two smaller ordered work areas recurse from one original stack.
    midground: Both halves write to the same buffer and the left page wins ties.
    background: The sorted buffer segment returns to its original shelf.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Split the comic pile
        code_mapping: buffer:=make([]int,len(nums)); middle:=start+(end-start)/2; sortRange(start,middle); sortRange(middle,end)
        visible_proof: Two smaller ordered work areas recurse from one original stack.
        handoff: "Both recursive halves finish as sorted runs before the parent compares their fronts."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Merge through one trough
        code_mapping: left,right,write:=start,middle,start; for left<middle && right<end { if nums[left]<=nums[right] { buffer[write]=nums[left]; left++ } else { buffer[write]=nums[right]; right++ }; write++ }
        visible_proof: Both halves write to the same buffer and the left page wins ties.
        handoff: "The parent writes the smaller front to the shared buffer, choosing the left front on ties."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Copy the run back
        code_mapping: for left<middle { buffer[write]=nums[left]; left++; write++ }; for right<end { buffer[write]=nums[right]; right++; write++ }; copy(nums[start:end],buffer[start:end])
        visible_proof: The sorted buffer segment returns to its original shelf.
        handoff: "After both tails enter the buffer, copy that completed interval back before returning."
  causal_inference:
    visual_paradox: Separate recursive merges feed the same long trough instead of each needing a new tray.
    constraint_question: "Why can each merge choose only the two visible fronts and still preserve equal-page order?"
    invariant_rule: Recursively sort both halves, merge into one reusable buffer, and copy back; take from the left on ties.
    code_mapping: if nums[left]<=nums[right] { buffer[write]=nums[left]; left++ } else { buffer[write]=nums[right]; right++ }
    counterfactual:
      scenario: Take from the right run on equal values.
      consequence: Equal pages from the right can pass earlier equal pages from the left, losing stability.
  anchor:
    technique: Top-down shared-buffer merge
    performer: link
    action: Link places the smaller front comic page into one shared buffer trough.
    apparatus: the family comic-page workshop with two ordered piles and a brass zipper funnel
    expression: Separate recursive merges feed the same long trough instead of each needing a new tray.
  witness: null
  data:
    representation: the family comic-page workshop with two ordered piles and a brass zipper funnel
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  worked_trace:
    input: "[5,2,8,1,9,3]"
    three_stages:
      - "Input [5,2,8,1,9,3] resolves to sorted halves [2,5,8] and [1,3,9]."
      - "The shared buffer receives 1,2,3,5,8,9 by front comparison, taking left on ties."
      - "Copy the buffer interval back; result is [1,2,3,5,8,9]."
    expected_result: "[1,2,3,5,8,9]"
  visible_motion: Link places the smaller front comic page into one shared buffer trough.
  sensory_tells:
    - The brass zipper teeth hum as a page passes.
    - Loose paper fibers flutter in the window light.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
