# Shortest Subarray with Sum at Least K — the family's savings streak

Unpublished standalone room for the [LeetCode problem](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/). This version accepts negative days, so the positive-only sliding window used by a different Studio problem would be wrong here.

```yaml
room:
  problem: lc-862-shortest-subarray-with-sum-at-least-k
  id: shortest-subarray-at-least-k-everyday-depth-v3
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/shortest-subarray-at-least-k-everyday-depth-canonical-v4-2026-10-28.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n)
    friction_model: one continuous day-by-day corridor with each prefix receipt entering and leaving a double-ended chute once
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-savings-workshop
  setting_line: >
    A family savings shelf has a straight row of daily earning and spending
    envelopes, a train-ticket price on a brass balance, and a two-ended
    wooden candidate tray. Some envelopes remove coins from the jar, so
    the balance can fall before rising again. No amounts are written on the set.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Ness walks the daily envelope row and records the running coin
      balance after each day, including the empty-before-first-day balance.
      A spent-coin envelope visibly lowers the jar even while time advances.
    midground: >
      Taller Ness has filed candidate starting balances in increasing order
      along the two-ended tray. The newest lower balance has already displaced
      a higher, earlier balance from the back: that old start could never
      beat the newer lower one for a future savings target.
    background: >
      Full-size Ness lifts the oldest qualifying start ticket from the front
      as the current balance reaches the train-ticket price above it. A
      measured cord spans exactly the consecutive days between those two
      balances. The family can now buy the ticket; the shortest such cord is kept.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'prefix[0]=0; for i,x:=range nums { prefix[i+1]=prefix[i]+x }'
        visible_proof: >
          Each day adds or removes coins from the running jar; an initial
          empty-balance token sits before the first envelope.
        handoff: Every consecutive period is a difference of two prefix balances.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          while len(dq)>0 && prefix[i]<=prefix[dq[len(dq)-1]] {
          dq=dq[:len(dq)-1] }; dq=append(dq,i)
        visible_proof: >
          A newer lower balance ejects the older higher candidate from the
          back of the tray, leaving increasing balances in time order.
        handoff: The tray retains only starts that can still win a future comparison.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          while len(dq)>0 && prefix[i]-prefix[dq[0]]>=k {
          best=min(best,i-dq[0]); dq=dq[1:] };
          if best==INF { return -1 }; return best
        visible_proof: >
          The train-ticket balance is reached from the oldest start; Ness
          measures its consecutive-day cord, records its length, then removes
          that front candidate before considering a shorter start.
        handoff: Return the shortest valid period, or failure if none reached the price.
  causal_inference:
    visual_paradox: >
      A bad savings day lowers the jar, yet a newer low balance makes an
      older higher balance useless; later, one qualifying start is thrown
      away from the opposite end as soon as its ticket is affordable.
    constraint_question: >
      Why can Ness discard candidates from both ends without missing the
      shortest consecutive savings streak?
    invariant_rule: >
      Prefix difference gives each interval sum. Candidate prefix balances
      remain strictly increasing in the deque. A newer balance no higher
      than an older one dominates it for all future endings; once a front
      start reaches the target, later endings cannot make that same start's
      interval shorter, so measure and remove it.
    code_mapping: >
      while dq and prefix[i]-prefix[dq[0]]>=k:
        best=min(best,i-dq.popleft())
      while dq and prefix[i]<=prefix[dq[-1]]: dq.pop()
      dq.append(i)
    counterfactual:
      scenario: What if Ness used a positive-only sliding window and discarded the first day after a spending envelope?
      consequence: >
        A negative day can make a later longer window smaller in sum; the
        usual monotonic shrinking argument fails and can miss a valid streak.
  anchor:
    technique: monotonic deque of prefix balances for shortest threshold interval
    performer: ness
    action: lift the oldest qualifying start ticket from the tray front
    apparatus: daily coin envelopes, running-balance jar, two-ended candidate tray, train-ticket balance
    expression: relief as the family can finally afford the trip
  witness: null
  data:
    representation: earned and spent coin envelopes carry signed values; exact amounts stay in study trace
    input_sample: 'nums=[2,-1,2], k=3'
    solution_target: '3 days'
  visible_motion: only full-size Ness lifts one qualifying start ticket from the tray front
  sensory_tells:
    - vibration in the train-ticket balance beam shows it reaching the price
    - bent paper fibers on the removed ticket show the pull against the tray lip
  event_effects:
    - event: the spending day creates a lower new prefix
      evidence: the balances after the first two days are two then one
      effect: the earlier higher candidate is removed from the deque back
    - event: the final balance reaches the ticket price from the initial balance
      evidence: the full three-day sum is three
      effect: Ness records the three-day interval and removes its start from the front
  trap: "On the short no-answer edge case [2,-1] with target three, no qualifying ticket exists and best stays infinity; Ness returns minus one before Destiny can claim a false span."
```

## Recognition check

- **Scene-only question:** What problem and domain do Ness’s dated receipts and front-ejected start tickets reveal?
- **Answer:** Shortest Subarray with Sum at Least K — prefix sums with a monotonic deque.
- **Implementation hinge:** Use differences of prefix balances; discard weaker starting balances from the tray back, and remove qualifying old starts from the front while shortening the span.
