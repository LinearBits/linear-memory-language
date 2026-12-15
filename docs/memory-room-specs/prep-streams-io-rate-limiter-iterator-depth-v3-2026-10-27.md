# Rate Limiter Iterator — a physical invariant

Rate Limiter Iterator uses Tya as the scene owner. two parcels leave at time zero, the third waits until one second, but a five-second rest refills only the bucket's two-token capacity

```yaml
room:
  problem: "prep-streams-io-rate-limiter-iterator"
  id: "prep-streams-io-rate-limiter-iterator-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-rate-limiter-iterator"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-rate-limiter-iterator-depth-v5-tya-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(1) amortized per next plus wait"
    space: "O(1)"
    friction_model: "Refill tokens from elapsed time capped at burst capacity; next waits until at least one token, spends one, and then yields exactly one underlying item."
  setting: "skyway-relay-clock-rate-limiter-iterator"
  setting_line: "a skyway relay workshop with five numbered parcels 10,20,30,40,50, a brass token bucket holding two tickets, and a clock pendulum that replenishes one token per second"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "pendulum brass tarnish"
    - "ticket paper fibers"
    - "relay cable frays"
    - "clock face scratches"
    - "tiny dust at bucket rim"
  learner_inference:
    problem_name_question: "How can Tya release each next item only when a token exists, including after idle time?"
    domain_question: "How can Tya release each next item only when a token exists, including after idle time?"
    physical_evidence: "a skyway relay workshop with five numbered parcels 10,20,30,40,50, a brass token bucket holding two tickets, and a clock pendulum that replenishes one token per second"
    reveal: "Rate Limiter Iterator — token-bucket iterator with elapsed-time refill"
  depth_layout:
    foreground: "At t=0 the bucket has two tickets and parcels 10 and 20 leave immediately."
    midground: "The third parcel 30 waits one second for a new ticket."
    background: "After five idle seconds, the bucket has only two tickets; 40 and 50 leave at t=6."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "it := &rateLimiterIterator{source: source, rate: ratePerSec, burst: burst, tokens: burst, lastTime: time.Now()}"
        visible_proof: "Tya spends both starting tickets at t=0."
        handoff: "At t=0, tokens=2, yield 10 then 20."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "elapsed := now.Sub(it.lastTime).Seconds(); it.tokens += elapsed * it.rate; if it.tokens > it.burst { it.tokens = it.burst }; it.lastTime = now"
        visible_proof: "Tya waits one second, then refills after the rest."
        handoff: "Parcel 30 leaves at t=1; after five idle seconds, tokens cap at 2."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for { it.refill(); if it.tokens >= 1 { it.tokens--; val := it.source[it.index]; it.index++; return val, true }; time.Sleep(time.Millisecond * 10) }"
        visible_proof: "Tya releases the last two parcels together at t=6."
        handoff: "At t=6, yield 40 and 50; hasNext then becomes false."
  causal_inference:
    visual_paradox: "two parcels leave at time zero, the third waits until one second, but a five-second rest refills only the bucket's two-token capacity"
    constraint_question: "How can Tya release each next item only when a token exists, including after idle time?"
    invariant_rule: "Refill tokens from elapsed time capped at burst capacity; next waits until at least one token, spends one, and then yields exactly one underlying item."
    code_mapping: "it := &rateLimiterIterator{source: source, rate: ratePerSec, burst: burst, tokens: burst, lastTime: time.Now()}; elapsed := now.Sub(it.lastTime).Seconds(); it.tokens += elapsed * it.rate; if it.tokens > it.burst { it.tokens = it.burst }; it.lastTime = now; for { it.refill(); if it.tokens >= 1 { it.tokens--; val := it.source[it.index]; it.index++; return val, true }; time.Sleep(time.Millisecond * 10) }"
    counterfactual:
      scenario: "What if Tya added all five idle seconds as uncapped tokens?"
      consequence: "The bucket would exceed its burst capacity and allow too many immediate releases."
  anchor:
    technique: "token-bucket iterator with elapsed-time refill"
    performer: "tya"
    action: "Tya reads the clock, refills up to two tokens, waits if empty, and spends one ticket per item."
    apparatus: "a skyway relay workshop with five numbered parcels 10,20,30,40,50, a brass token bucket holding two tickets, and a clock pendulum that replenishes one token per second"
    expression: "two parcels leave at time zero, the third waits until one second, but a five-second rest refills only the bucket's two-token capacity"
  witness: null
  data:
    representation: "a skyway relay workshop with five numbered parcels 10,20,30,40,50, a brass token bucket holding two tickets, and a clock pendulum that replenishes one token per second"
    input_sample: "values=[10,20,30,40,50], rate=1/s, burst=2; next,next,next, rest 5s, next,next"
    solution_target: "10@0s,20@0s,30@1s,40@6s,50@6s"
  visible_motion: "Only the middle Tya echo performs the active step: Tya reads the clock, refills up to two tokens, waits if empty, and spends one ticket per item. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The empty bucket rings once as the third parcel waits."
    - "Two refilled tickets tap the relay chute after the rest."
  event_effects:
    - event: "Spend one token per item"
      evidence: "Tya releases the last two parcels together at t=6."
      effect: "Refill tokens from elapsed time capped at burst capacity; next waits until at least one token, spends one, and then yields exactly one underlying item."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
