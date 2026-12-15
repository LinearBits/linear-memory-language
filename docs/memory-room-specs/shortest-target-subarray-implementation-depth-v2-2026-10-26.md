# Shortest subarray contains all — shrink while the sum holds

Three graduated echoes of canonical Link Lincoln move a window
over positive bins. The last subtraction removes a 2 from
[2,4,3], leaving [4,3] at target seven and length two.

```yaml
room:
  problem: prep-strings-shortest-subarray-contains-all
  id: shortest-target-subarray-implementation-depth-v2
  source_room_id: prep-strings-shortest-subarray-contains-all
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/shortest-target-subarray-everyday-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
  setting: sunlit-linear-pantry-workshop
  setting_line: >
    A sunlit market stall has one uninterrupted row of produce
    baskets. A shopper needs the shortest consecutive run whose
    combined weight reaches a delivery quota. One brass frame
    grips the current run and one scale holds the quota marker.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Link reads the six reference baskets
      in their original order. Every basket adds positive weight;
      moving the frame's right edge forward cannot make the
      shopper's load lighter.
    midground: >
      A taller, wider Link holds the frame's left release lever.
      The current three-basket run is heavier than the quota.
      Removing its left basket still leaves the scale exactly
      at the required mark, so the lever must be tried again
      while the remaining run qualifies.
    background: >
      Full-size Link alone draws the left edge past the released
      basket. The frame now surrounds only the last two baskets;
      the scale still meets its quota, and no shorter qualifying
      run from this sample remains on the market shelf. A separate tiny side
      tray holds failed [1,2] against target seven, where Destiny opens the
      zero-output hatch without touching the main six-basket rail.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          sum,l,best:=0,0,int(^uint(0)>>1);
          for r:=0;r<len(nums);r++ { sum+=nums[r] }
        visible_proof: >
          Six original bins preserve the published input;
          a target line is etched at seven on the vessel.
        handoff: >
          Keep sum equal to the total inside the current
          contiguous frame and add each new right value.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for sum>=target {
          if r-l+1<best { best=r-l+1 };
          sum-=nums[l]; l++ }
        visible_proof: >
          The earlier [2,4,3] chalk window totals nine;
          its left 2 can be removed and leave seven.
        handoff: >
          Record every qualifying length, subtract the left
          value and repeat until this window no longer qualifies.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if best==int(^uint(0)>>1) { return 0 };
          return best
        visible_proof: >
          Only bins 4 and 3 remain in the gold frame,
          with sum seven and best length two.
        handoff: >
          Return the shortest recorded qualifying length,
          or zero when no window ever reached target.
  causal_inference:
    visual_paradox: >
      A produce run becomes shorter when its left basket leaves,
      yet the shopper's scale still meets the delivery quota.
    constraint_question: >
      Why may Link keep subtracting from the left while the
      sum qualifies, and why does this still find the optimum?
    invariant_rule: >
      sum equals nums[l..r]. Because all inputs are positive,
      extending right cannot lower sum, and removing left
      cannot raise it. For each right boundary, the while
      loop considers qualifying left boundaries until the
      first one that drops below target. Every recorded
      length is valid; the minimum across them is the answer.
    code_mapping: >
      sum+=nums[r];
      for sum>=target {
      if r-l+1<best { best=r-l+1 };
      sum-=nums[l]; l++ }
    counterfactual:
      scenario: What if Link used if instead of while after adding the right bin?
      consequence: >
        One large new value can make several left bins
        removable. Stopping after one subtraction can leave
        a longer best; [1,1,1,10] at target 10 needs repeated
        removal to reveal the single 10.
  anchor:
    technique: positive-number minimum-length sliding window
    performer: link
    action: draw the frame's left edge past the now unnecessary basket
    apparatus: six produce baskets, left release lever, quota scale
    expression: delighted recognition that the shorter frame still qualifies
  witness: null
  data:
    representation: one six-basket positive-weight market row and a movable brass frame
    input_sample: 'nums=[2,3,1,2,4,3], target=7'
    solution_target: 'length 2 at indices 4..5, values [4,3]'
  visible_motion: full-size Link pulls only the frame's left edge past the released basket
  sensory_tells:
    - wicker fibers bend under the released basket's weight
    - the scale needle quivers exactly against its quota notch
  event_effects:
    - event: the final right-hand 3 joins the window [2,4]
      evidence: indices 3..5 hold 2,4,3 in the published input
      effect: the running sum becomes nine and qualifies
    - event: Link subtracts the left 2 from that valid window
      evidence: the remaining values are 4 and 3
      effect: sum stays at seven and best length falls to two
  trap: 'Destiny opens the zero-output side hatch when no qualifying window was ever recorded; return 0 for [1,2] against target 7.'
```

Despite the catalog title, the published task uses a numeric
sum threshold. The room uses that exact condition.
