# Count of Range Sum — the household budget-band ledger

Unpublished standalone room for the [LeetCode problem](https://leetcode.com/problems/count-of-range-sum/). It counts consecutive date spans with a net total inside an inclusive budget band using prefix sums and merge-sort counting.

```yaml
room:
  problem: lc-327-count-of-range-sum
  id: count-of-range-sum-everyday-depth-v3
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/count-of-range-sum-everyday-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n log n)
    space: O(n)
    friction_model: tiered merge-sort chutes touch each balance on every level, then bounded pointers sweep forward
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-budget-ledger-with-sorting-alcove
  setting_line: >
    A household budget desk has a straight line of dated income and expense
    envelopes. A separate balance token marks the total before the first
    date. The desk opens into a tiered sorting alcove with two ordered
    balance rails and one brass sliding budget-band frame. No arithmetic
    or ledger numbers are painted into the room.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya tallies a running household balance after each envelope,
      including the starting balance before any date. Colored cords can
      connect two balance tokens to mark one contiguous date span.
    midground: >
      Taller Tya has recursively sorted the left and right halves of the
      balance tokens into two physical rails. A budget-band frame around
      the right rail encloses exactly those endings whose balance minus
      the current left start stays between the allowed lower and upper bounds.
    background: >
      Full-size Tya slides only the lower edge of that frame forward as she
      advances to the next left balance. The upper edge and previously
      counted cords are still. The two sorted rails then feed a single
      merged rail for the parent pass; three valid consecutive spans are preserved.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'prefix[0]=0; for i,x:=range nums { prefix[i+1]=prefix[i]+x }'
        visible_proof: >
          One balance token precedes all dates; each envelope updates the
          next token, so a span is the difference of its two endpoints.
        handoff: Split the prefix balances into date-ordered halves.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          count(lo,mid)+count(mid,hi);
          for left:=lo;left<mid;left++ {
          while lowerPtr<hi && prefix[lowerPtr]-prefix[left]<lower { lowerPtr++ };
          while upperPtr<hi && prefix[upperPtr]-prefix[left]<=upper { upperPtr++ };
          answer+=upperPtr-lowerPtr }
        visible_proof: >
          The independently sorted right rail makes all eligible endings
          form one contiguous band for each left starting balance.
        handoff: Count the band width, then advance both bounds only forward.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'merge(prefix[lo:mid],prefix[mid:hi]); return answer'
        visible_proof: >
          The two ordered rails merge into one order-preserving rail after
          their cross-half spans are counted; no date-span pair is recounted.
        handoff: Return the sum of left, right, and cross-half counts.
  causal_inference:
    visual_paradox: >
      A sliding physical budget band counts several different consecutive
      household date spans at once, even though the original income and
      expense envelopes include negative amounts.
    constraint_question: >
      Why do the valid ending balances form one contiguous block on the
      sorted right rail, and why never move either band edge backward?
    invariant_rule: >
      A range sum is the difference between two prefix balances. During
      merge-sort counting, each half is sorted; for one left prefix, right
      prefixes whose difference lies in the inclusive band are contiguous.
      As left prefixes increase, both right-side boundaries move forward
      monotonically. Merge the halves afterward for the parent level.
    code_mapping: >
      while prefix[lowerPtr]-prefix[left]<lower: lowerPtr+=1
      while prefix[upperPtr]-prefix[left]<=upper: upperPtr+=1
      answer+=upperPtr-lowerPtr
      merge_sorted_halves()
    counterfactual:
      scenario: What if Tya sorted all prefixes without retaining their left and right date halves?
      consequence: >
        She could pair an ending that occurs before its starting balance,
        counting a non-consecutive backward date span.
  anchor:
    technique: prefix sums with merge-sort cross-half range counting
    performer: tya
    action: slide only the lower budget-band edge to the next eligible ending balance
    apparatus: dated household envelopes, prefix balance tokens, two sorted rails, one brass budget-band frame
    expression: focused relief that the family's valid budget periods can be counted without checking every pair
  witness: null
  data:
    representation: income and expense envelopes carry signed value physically; exact totals stay in the study trace
    input_sample: 'nums=[-2,5,-1], lower=-2, upper=2'
    solution_target: '3 valid ranges: [-2], [-1], [-2,5,-1]'
  visible_motion: only full-size Tya slides one edge of the budget-band frame
  sensory_tells:
    - a fine vibration arc on the moving brass edge makes its click visible
    - worn paper fibers and coin-impressed ledger tokens show hand pressure and weight
  event_effects:
    - event: the three sample spans fall inside the inclusive budget band
      evidence: their net totals are negative two, negative one, and positive two
      effect: three physical span cords remain counted after the final merge
  trap: null
```

## Recognition check

- **Scene-only question:** What problem and domain do Tya’s dated envelopes, sorted balance rails, and sliding budget band reveal?
- **Answer:** Count of Range Sum — prefix sums with merge-sort counting.
- **Implementation hinge:** Count valid ending balances in the inclusive band between already sorted date halves, advance both band edges forward, then merge the halves for the parent pass.
