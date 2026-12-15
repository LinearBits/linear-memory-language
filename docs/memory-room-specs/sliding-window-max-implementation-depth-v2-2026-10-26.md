# Sliding Window Maximum — the two doors of the candidate chute

Three graduated echoes of canonical Bruno Uno inspect a moving two-carton
pantry frame. Tall, short, and medium cartons make both deque removals
visible: the short tag leaves at the back, then the tall tag expires at
the front so the medium carton can win the second view.

```yaml
room:
  problem: prep-stacks-queues-find-max-in-sliding-window
  id: sliding-window-max-implementation-depth-v2
  source_room_id: prep-stacks-queues-find-max-in-sliding-window
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/sliding-window-max-implementation-depth-v4-daily-life-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(k)
    friction_model: each carton tag enters the two-ended candidate chute once and leaves once
  setting: sunlit-linear-pantry-workshop
  setting_line: >
    A household pantry shelf holds three same-shaped food cartons in one
    arrival line: tall, short, medium. A brass frame encloses two adjacent
    cartons at a time, and a two-ended wooden chute holds color-matched
    position tags for candidates that can still become the tallest in a view.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno sees the brass frame enclose the tall and short cartons.
      Their matching position tags enter the chute in arrival order, tallest
      at the front. The first result tray holds a settled tall-carton token.
    midground: >
      Taller Bruno sees the medium carton enter as the frame moves to the
      short and medium pair. The short carton's older tag lies in the rear
      reject tray because medium outranks it; the tall tag remains at the
      chute front for the moment, even though its carton is beyond the frame.
    background: >
      Full-size Bruno slides only the tall tag through the front expiry gate.
      The medium tag becomes the chute front and a second result tray receives
      the medium-carton token. The two trays display tall then medium without
      a written output plaque.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'var dq []int; var res []int; dq=append(dq,i); if i>=k-1 { res=append(res,nums[dq[0]]) }'
        visible_proof: >
          Three cartons have strictly tall, short, medium heights. The first
          two alone fit in the frame, and the tall front tag wins that view.
        handoff: >
          Store positions, not only heights, so a candidate can be removed
          when its carton leaves the moving frame.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for len(dq)>0 && nums[dq[len(dq)-1]]<=x {
          dq=dq[:len(dq)-1] }; dq=append(dq,i)
        visible_proof: >
          The short tag has fallen out of the rear while the newer, taller
          medium tag joins behind the old tall front tag.
        handoff: >
          Before appending the new position, pop every back candidate no
          taller than its incoming carton.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if dq[0]<=i-k { dq=dq[1:] };
          if i>=k-1 { res=append(res,nums[dq[0]]) }
        visible_proof: >
          The frame now covers only short and medium cartons. The tall tag
          exits at the front gate, leaving medium as the second visible win.
        handoff: >
          Expire the front position once it lies outside the frame, then
          report the eligible front for each complete view.
  causal_inference:
    visual_paradox: >
      The short carton is still inside the new frame when its tag is thrown
      out the back, while the once-winning tall carton is thrown out the
      opposite end because its position has left that frame.
    constraint_question: >
      Why do the short and tall tags leave through different chute doors,
      and why does the medium carton become the next winner?
    invariant_rule: >
      The deque holds eligible positions in increasing arrival order and
      decreasing carton height. A newer carton at least as tall dominates
      older back candidates; the front is the maximum only while its
      position remains inside the width-two frame.
    code_mapping: >
      for len(dq)>0 && nums[dq[len(dq)-1]]<=x {
      dq=dq[:len(dq)-1] }; dq=append(dq,i);
      if dq[0]<=i-k { dq=dq[1:] };
      if i>=k-1 { res=append(res,nums[dq[0]]) }
    counterfactual:
      scenario: What if Bruno removed the short rear tag but never expired the tall front tag?
      consequence: >
        The tall carton would falsely win the second frame even though it
        stands outside that frame; the required second winner is medium.
  anchor:
    technique: monotonic decreasing deque of candidate positions
    performer: bruno
    action: slide the stale tall-carton tag through the front expiry gate
    apparatus: three graded pantry cartons, two-carton brass frame, two-ended candidate chute, two result trays
    expression: focused as the earlier winner expires, pleased when medium takes the front
  witness: null
  data:
    representation: >
      carton heights encode values, while colored position tags and the
      physical two-wide frame encode order and expiry without painted digits
    input_sample: 'nums=[3,1,2], k=2'
    solution_target: '[3,2]'
  visible_motion: only full-size Bruno slides the tall tag out of the chute front
  sensory_tells:
    - felt dust rests beside the already rejected short tag at the rear
    - tiny vibration rings cling to the front gate as the stale tall tag exits
  event_effects:
    - event: medium carton enters the second frame
      evidence: the short carton is older and shorter than medium
      effect: its tag leaves the chute rear; medium's tag enters behind tall
    - event: the first tall carton falls outside the width-two frame
      evidence: the second frame encloses only short and medium cartons
      effect: the tall tag exits the front and medium becomes the second winner
  trap: null
```

The two-ended chute makes the code's two removal tests distinct: height
removes from the back, while position expires from the front.
