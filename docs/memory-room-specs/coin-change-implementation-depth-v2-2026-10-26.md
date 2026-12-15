# Coin Change — compare every reusable last coin

One canonical child Ness has brown wavy side-parted hair, a black detective
jacket, a gold badge, and exceptionally long bottom-up legs. A deep coin vault stages amount six
from denominations [1,3,4], showing why two threes beat greedy 4+1+1.

```yaml
room:
  problem: imp-59-coin-change
  id: coin-change-implementation-depth-v2
  source_room_id: imp-59-coin-change
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: '/assets/memory-scene-previews/coin-change-everyday-v7-2026-10-29.png'
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(amount * len(coins))
    space: O(amount)
    friction_model: every amount drawer is tested against each denomination coin
  setting: sunlit-linear-pantry-coin-vault
  setting_line: >
    Under a familiar market till, a stone change vault has drawers for every
    payable amount up to the customer's bill. Three real coin denominations
    sit on a felt counter; a smaller pair can settle the bill with fewer coins
    than a tempting large coin plus small change. Tiered drawers make the
    dynamic-programming build visible.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - fine wool fibers along the red drawer linings
    - tarnished brass rivets on the amount drawers
    - creased edge on a blank market receipt
    - worn copper relief on the denomination coins
    - faint soot around Destiny's tiny stone hatch
  depth_layout:
    foreground: >
      Ness touches the empty amount-zero drawer. Three denomination coins sit
      in a separate tray, while solved amount drawers hold countable coins.
    midground: >
      Ness compares the possible last coins for the bill. Each choice
      reaches back to an already solved smaller-amount drawer; the tray for an
      unreachable remainder stays shut.
    background: >
      The amount-six drawer holds two matching threes. A nearby larger-first
      tray visibly needs an extra piece. The final drawer therefore shows the
      minimum count without a written recurrence. A separate tiny Destiny
      hatch contains only denominations three and four; the trace supplies its
      unreachable amount-two side case.
  causal_inference:
    visual_paradox: >
      A pair of equal smaller coins settles the customer's bill with fewer
      pieces than the larger-first handful. The last coin must be chosen by
      looking at a solved remainder, not by size alone.
    constraint_question: Why must Ness compare every possible last coin instead of taking the largest coin first?
    invariant_rule: >
      dp[a] is the minimum number of reusable coins forming amount a.
      Any valid solution has some last coin c and leaves an optimal
      subproblem a-c; therefore dp[a] is the minimum of dp[a-c]+1
      over legal denominations.
    code_mapping: 'if c <= a && dp[a-c]+1 < dp[a] { dp[a] = dp[a-c]+1 }'
    counterfactual:
      scenario: What if Ness chose denomination four first because it is largest?
      consequence: She would need two additional one-coins and return three instead of the true minimum two.
  anchor:
    technique: bottom-up minimum-coin dynamic programming
    performer: ness
    action: >
      compare the final pair of threes against the larger-first handful
    apparatus: >
      stone change vault, amount drawers, and three denomination coins
    expression: skeptical of greedy, satisfied by the two-coin drawer
  witness: null
  data:
    representation: >
      real denomination coins and progressively solved amount drawers; exact
      values remain in the trace
    input_sample: 'coins=[1,3,4], amount=6'
    solution_target: '2 coins, 3+3'
  visible_motion: >
    Ness reaches across the settled amount drawers while the two-coin result,
    greedy alternative, and earlier drawers remain still
  sensory_tells:
    - >
        Red wool bends beneath the matching pair in the amount-six drawer.
    - >
        Felt fibers bend under the heavier, extra-piece greedy handful.
  event_effects:
    - event: the three last-coin choices are compared at amount six
      evidence: 'dp[5]+1=3, dp[3]+1=2, dp[2]+1=3'
      effect: the amount-six result drawer holds two denomination-three coins
    - event: the largest-first alternative uses denomination four
      evidence: '4+1+1 is six but requires three coins'
      effect: the greedy tray visibly contains one more coin than the chosen pair
  trap: 'A tiny separate Destiny hatch shows coins [3,4] with target 2: no coin fits, so the unreachable-target guard returns -1. The main [1,3,4], amount 6 solution remains two threes.'
```

The reference implementation fills amounts in increasing order, scans every
coin at each amount, and returns -1 only when the target remains unreachable.
