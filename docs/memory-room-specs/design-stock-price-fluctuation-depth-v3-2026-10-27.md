# Stock Price Fluctuation — the stale market ticket

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-stock-price-fluctuation
  id: stock-price-fluctuation-depth-v3-2026-10-27
  source_room_id: prep-design-stock-price-fluctuation
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-stock-price-fluctuation-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "Update O(log n); Current O(1); Maximum/Minimum amortized O(log n) per popped stale ticket"
    space: "O(n) ledger entries and pushed heap tickets"
    friction_model: "every update lifts two heap tickets; each stale top is physically discarded at most once when queried"
  setting: high-stakes-trading-floor-market-stall
  setting_line: "A neighborhood produce market counter has a timestamp ledger, latest-time clock, and two ordered price hoppers."
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What live-price problem lets a once-highest slip become wrong after its timestamp is corrected?"
    domain: "Why do a timestamp map and lazy max/min heaps jointly answer current and extreme prices?"
    visible_evidence: "An old high slip remains in the hopper but visibly disagrees with the corrected ledger slot; H discards it only when checking the top."
  depth_layout:
    foreground: "Small Detective H corrects one old timestamp in the ledger without moving the latest-time clock backward."
    midground: "Two heaps keep all price tickets; the exposed high slip is now stale because its timestamp's ledger value changed."
    background: "Full-size H removes that one stale top to reveal the valid extreme while the clock still marks the latest update time."
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sp.records[timestamp] = price; if timestamp > sp.latestTime { sp.latestTime = timestamp }; heap.Push(sp.maxH, [2]int{price, timestamp}); heap.Push(sp.minH, [2]int{price, timestamp})"
        visible_proof: "Small Detective H corrects one old timestamp in the ledger without moving the latest-time clock backward."
        handoff: "The ledger is authoritative for each timestamp and the latest-time pointer."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for (*sp.maxH)[0][0] != sp.records[(*sp.maxH)[0][1]] { heap.Pop(sp.maxH) }"
        visible_proof: "Two heaps keep all price tickets; the exposed high slip is now stale because its timestamp's ledger value changed."
        handoff: "A heap ticket is valid only if it agrees with its timestamp's current ledger entry."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "func (sp *StockPrice) Current() int { return sp.records[sp.latestTime] }; func (sp *StockPrice) Minimum() int { for (*sp.minH)[0][0] != sp.records[(*sp.minH)[0][1]] { heap.Pop(sp.minH) }; return (*sp.minH)[0][0] }"
        visible_proof: "Full-size H removes that one stale top to reveal the valid extreme while the clock still marks the latest update time."
        handoff: "Clean exposed stale tops before reading extremes; current reads the latest timestamp directly."
  causal_inference:
    visual_paradox: "The visibly highest paper slip is wrong until H lifts it away."
    constraint_question: "How can an extreme ticket lose authority without being immediately removed from the hopper?"
    invariant_rule: "The timestamp map is authoritative; heap entries are lazily valid only when their price equals the map's current price for that timestamp."
    code_mapping: "for (*sp.maxH)[0][0] != sp.records[(*sp.maxH)[0][1]] { heap.Pop(sp.maxH) }; return (*sp.maxH)[0][0]"
    counterfactual:
      scenario: "What if H returned the high hopper's top without comparing it with the corrected ledger?"
      consequence: "Maximum would report an obsolete price after a correction."
  anchor:
    technique: "timestamp map with two lazy heaps"
    performer: h
    action: "Only H lifts one stale top ticket from the high-price hopper."
    apparatus: "corrected ledger, highest and lowest ticket hoppers, latest-time clock and stale slip"
    expression: "skeptical focus on the mismatched ticket"
  witness: null
  data:
    representation: "each paper ticket carries a timestamp and price; the ledger's current entry is the truth"
    input_sample: "update(1,10), update(2,5), update(3,8), update(1,3)"
    solution_target: "current 8, maximum 8, minimum 3"
  visible_motion: "Only H lifts one stale top ticket from the high-price hopper."
  sensory_tells:
    - "a brass hopper tooth vibrates as the stale slip is lifted"
    - "paper slips rustle under H's hand"
  event_effects:
    - event: "the old time-one price is corrected from ten to three"
      evidence: "the ledger now disagrees with the original top high ticket"
      effect: "Maximum discards that stale slip and exposes eight"
  trap: null
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
