# prep-arrays-max-profit-selling-stocks — 2nd solution (Brute-force buy/sell pairs)

This published room uses the [1st solution room](arrays-max-profit-selling-stocks-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-max-profit-selling-stocks
  id: arrays-max-profit-selling-stocks-solution-2-v3-2026-10-28
  source_room_id: arrays-max-profit-selling-stocks-depth-v3-2026-10-27
  source_problem_id: prep-arrays-max-profit-selling-stocks
  source_solution_approach_id: brute-force-pairs
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-max-profit-selling-stocks-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²)"
    space: "O(1)"
    friction_model: "For every buy basket, a later-sale runner crosses the remaining row in an orange pair grid."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp
  setting_line: the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: When should the family buy and later sell one crate for the largest gain?
    domain_question: "Which brute-force pair scan considers every buy day with only later sale days?"
    physical_evidence: Each buy day tests every later sale day instead of carrying one cheapest-price memory.
    reveal: prep-arrays-max-profit-selling-stocks — Brute-force buy/sell pairs
  depth_layout:
    foreground: One fruit basket anchors the left side of the pair grid.
    midground: Only tags strictly to the right can be sold after this buy.
    background: The clasp never records a negative profit.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Fix a buy day
        code_mapping: best := 0; for buy := 0; buy < len(prices); buy++ {
        visible_proof: One fruit basket anchors the left side of the pair grid.
        handoff: "Fix a buy day, then restrict the sale scan to strictly later positions."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Try later sales
        code_mapping: for sell := buy+1; sell < len(prices); sell++ { profit := prices[sell]-prices[buy]
        visible_proof: Only tags strictly to the right can be sold after this buy.
        handoff: "Buying at 2 on day 1 and selling at 8 on day 2 gives profit 6."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep the best gain
        code_mapping: if profit > best { best = profit } } }; return best
        visible_proof: The clasp never records a negative profit.
        handoff: "Compare every legal pair; no later pair exceeds six, so return 6."
  causal_inference:
    visual_paradox: Each buy day tests every later sale day instead of carrying one cheapest-price memory.
    constraint_question: "Why can the day-two basket pair with the later price eight but not an earlier tag?"
    invariant_rule: Inspect each ordered buy/sell pair with buy before sell and retain the largest nonnegative difference.
    code_mapping: for sell := buy+1; sell < len(prices); sell++ { profit := prices[sell]-prices[buy]
    counterfactual:
      scenario: Allow a sale tag before its buy day.
      consequence: The market can report a profit from a chronologically impossible trade.
  anchor:
    technique: Brute-force buy/sell pairs
    performer: ness
    action: Ness compares one earlier buy basket with a strictly later fruit-market sale tag.
    apparatus: the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp
    expression: Each buy day tests every later sale day instead of carrying one cheapest-price memory.
  witness: null
  data:
    representation: the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp
    input_sample: prices=[5,2,8,4,1,3]
    solution_target: "6"
  worked_trace:
    input: prices=[5,2,8,4,1,3]
    three_stages:
      - "Price row is [5,2,8,4,1,3] and best starts at zero."
      - "The buy at index 1 price 2 pairs with later index 2 price 8 for gain 6."
      - "All later pairs are checked; maximum one-trade gain is 6."
    expected_result: "6"
  visible_motion: Ness compares one earlier buy basket with a strictly later fruit-market sale tag.
  sensory_tells:
    - Chalk dust falls from the lifted market tag.
    - The brass profit clasp hums with tension.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
