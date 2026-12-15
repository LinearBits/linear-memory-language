# Logger Rate Limiter — a family-sized physical invariant

Canonical buffer acts alone in the household notice printer with message pictograms, separate hourglasses, and spring gates. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-logger-rate-limiter"
  id: "design-logger-rate-limiter-depth-v3-2026-10-27"
  source_room_id: "prep-design-logger-rate-limiter"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-logger-rate-limiter-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(1) average per call"
    space: "O(distinct messages)"
    friction_model: "Each message has one arm’s-reach keyed hourglass, avoiding a global scan of old notices."
  setting: "skyway-relay-tower-household-print-desk"
  setting_line: "the household notice printer with message pictograms, separate hourglasses, and spring gates"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What household notice printer refuses a repeated message until its own clock clears?"
    domain_question: "What control rule is implied by separate clocks for distinct notices?"
    physical_evidence: "A repeated pictogram slip at a closed gate, a half-drained private hourglass, and a different pictogram printed at another gate."
    reveal: "Logger Rate Limiter — Rate Limits"
  depth_layout:
    foreground: "The flower notice faces only its own half-drained hourglass."
    midground: "Buffer’s repeated flower slip cannot pass through the locked gate."
    background: "A different pictogram notice has passed its own gate and received a stamp."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "t,ok:=l.logs[msg]"
        visible_proof: "The flower notice faces only its own half-drained hourglass."
        handoff: "Look up the message key, not a global timestamp."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if ok && ts<t+10 { return false }"
        visible_proof: "Buffer’s repeated flower slip cannot pass through the locked gate."
        handoff: "If last print was at one, the same message at five is refused; the inclusive release is eleven."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "l.logs[msg]=ts; return true"
        visible_proof: "A different pictogram notice has passed its own gate and received a stamp."
        handoff: "Only a successful print updates the per-message map, so a call at eleven can print after one at one."
  causal_inference:
    visual_paradox: "one repeated message is refused while another prints, and refusal does not restart the blocked message’s clock"
    constraint_question: "Why does the refused slip leave its hourglass unchanged?"
    invariant_rule: "printed[m] is the time m last actually printed; a call is allowed iff m is unseen or timestamp≥printed[m]+10, and a refused call does not update printed[m]."
    code_mapping: "if ok && ts<t+10 { return false }"
    counterfactual:
      scenario: "What if Buffer restamped the hourglass on a refused call?"
      consequence: "A message printed at one, refused at ten, would wrongly be refused again at eleven."
  anchor:
    technique: "per-message last-printed timestamp cooldown map"
    performer: "buffer"
    action: "Buffer holds one repeated notice against its closed spring gate without restamping the clock."
    apparatus: "the household notice printer with message pictograms, separate hourglasses, and spring gates"
    expression: "Buffer holds a repeated family notice at a shut printer gate; its own hourglass is still draining, while another notice prints beside it."
  witness: null
  data:
    representation: "A repeated pictogram slip at a closed gate, a half-drained private hourglass, and a different pictogram printed at another gate."
    input_sample: "foo at t=1, t=5, t=11"
    solution_target: "true, false, true"
  visible_motion: "Buffer holds one repeated notice against its closed spring gate without restamping the clock."
  sensory_tells:
    - "The blocked gate’s spring is held in a frozen vibration."
    - "The earlier accepted notice’s ink is visibly dry while the blocked one is unstamped."
  event_effects:
    - event: "A repeated notice reaches its closed gate before its private clock clears."
      evidence: "The matching half-drained hourglass still runs beside the unstamped slip."
      effect: "The notice is refused and the last-printed clock remains unchanged."
  trap: "The flower notice printed at time one returns false at time five; Destiny offers another print and a restarted hourglass before the ten-second release at eleven."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
