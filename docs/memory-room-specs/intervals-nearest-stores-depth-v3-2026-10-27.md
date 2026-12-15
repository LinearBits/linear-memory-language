# Distance of Nearest Stores — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-distance-of-nearest-stores
  id: intervals-nearest-stores-depth-v3-2026-10-27
  source_room_id: prep-intervals-distance-of-nearest-stores
  source_problem_id: prep-intervals-distance-of-nearest-stores
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-nearest-stores-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(c × s)
    space: O(c)
    friction_model: Each of c customers compares its squared distance with every one
      of s stores and writes one result.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer street-map table with two store
    kiosks and two customer pins
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer street-map table with two store kiosks and two customer pins?
    domain_question: Why does each customer choose a different shop despite using the same map?
    physical_evidence: The nearer shop differs by customer even though both shops
      share one street edge.
    reveal: Distance of Nearest Stores — scan every store for each customer
  depth_layout:
    foreground: Stores are S0=(0,0), S1=(4,0); customers are C0=(1,1), C1=(3,2).
    midground: C0 to S0 has d²=2 versus 10 to S1; C1 to S1 has d²=5 versus 13 to S0.
    background: The two-slot output drawer reads 2 then 5, matching C0 then C1.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "res := make([]float64, len(customers)); for i, cust := range customers { best := -1.0"
        visible_proof: Stores are S0=(0,0), S1=(4,0); customers are C0=(1,1), C1=(3,2).
        handoff: "Full verified input: stores=[(0,0),(4,0)], customers=[(1,1),(3,2)].
          Target result, in customer order: [2,5]."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for _, store := range stores { d := distED(cust, store); if best < 0 || d < best { best = d } }"
        visible_proof: C0 to S0 has d²=2 versus 10 to S1; C1 to S1 has d²=5 versus 13 to S0.
        handoff: For each customer, use dx*dx+dy*dy and keep the smallest value; a
          square root is unnecessary.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "res[i] = best }; return res"
        visible_proof: The two-slot output drawer reads 2 then 5, matching C0 then C1.
        handoff: "Store order never determines result order; return one minimum squared
          distance per input customer: [2,5]."
  causal_inference:
    visual_paradox: The nearer shop differs by customer even though both shops share
      one street edge.
    constraint_question: Why does each customer choose a different shop despite using the same map?
    invariant_rule: For each customer independently, choose the minimum of dx²+dy²
      across all store positions.
    code_mapping: "res := make([]float64, len(customers)); for i, cust := range customers { best := -1.0; for _, store := range stores { d := distED(cust, store); if best < 0 || d < best { best = d } }; res[i] = best }; return res"
    counterfactual:
      scenario: What if bruno ignored the constraint shown in this room?
      consequence: If Bruno chooses one shop for every customer, C1 receives squared
        distance 13 instead of 5.
  anchor:
    technique: scan every store for each customer
    performer: bruno
    action: Bruno holds a brass ruler over the nearer customer-to-store twine.
    apparatus: the Brass Sunbeam Chronometer street-map table with two store kiosks
      and two customer pins
    expression: The nearer shop differs by customer even though both shops share one
      street edge.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer street-map table with two store
      kiosks and two customer pins
    input_sample: "Full verified input: stores=[(0,0),(4,0)],
      customers=[(1,1),(3,2)]. Target result, in customer order: [2,5]."
    solution_target: "Store order never determines result order; return one minimum
      squared distance per input customer: [2,5]."
  visible_motion: Bruno holds a brass ruler over the nearer customer-to-store twine.
  sensory_tells:
    - Taut twine hums faintly against the measuring rule.
    - The two result tiles click into a wooden drawer.
  event_effects:
    - event: Bruno lays the brass measure from each customer marker to its nearest store.
      evidence: The two cords are labeled squared distances 2 and 5, which match the two cards in the output tray.
      effect: The sample returns the nearest-store squared distances [2,5] in customer order.
  difficulty_rug: One neutral jute rug on the foreground worktable has one complete dark border stripe for Easy.
  subordinate_texture_details:
    - Miniature roof tiles
    - Threaded map pins
    - Brass ruler scratches
    - Cedar map frame
    - Paper street wear
    - Soft dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
