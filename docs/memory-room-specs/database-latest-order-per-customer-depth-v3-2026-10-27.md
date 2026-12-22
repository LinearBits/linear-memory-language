# Latest Order per Customer — a physical invariant in a miniature parcel office with two customer lanes and dated order cards

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-latest-order-per-customer
  id: database-latest-order-per-customer-depth-v3-2026-10-27
  source_room_id: prep-database-latest-order-per-customer
  source_problem_id: prep-database-latest-order-per-customer
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-latest-order-per-customer-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-latest-order-per-customer-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(O log O)
    space: O(O)
    friction_model: Partition by customer, order by date descending and ID
      descending, then keep ROW_NUMBER 1.
  setting: a miniature parcel office with two customer lanes and dated order cards
  setting_line: a miniature parcel office with two customer lanes and dated order cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which dated card wins when two latest orders share one day?
    domain_question: How do partitions and a second ordering key choose one row per customer?
    physical_evidence: Two orders share the latest date, yet only order 12 leaves
      customer 1’s lane.
    reveal: Latest Order per Customer — SQL · partitioned ROW_NUMBER
  depth_layout:
    foreground: Customer 1 owns Jan 1 order 10 and Jan 3 orders 11 and 12; customer
      2 owns Jan 2 order 20.
    midground: Orders 11 and 12 tie on Jan 3, so order 12 wins by larger ID.
    background: The two winner slots show customer 1 order 12 Jan 3 and customer 2
      order 20 Jan 2.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: PARTITION BY customerId
        visible_proof: Customer 1 owns Jan 1 order 10 and Jan 3 orders 11 and 12;
          customer 2 owns Jan 2 order 20.
        handoff: Dates are ISO YYYY-MM-DD strings; output one order per customer.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: ROW_NUMBER() OVER (PARTITION BY customerId ORDER BY placedAt DESC,
          id DESC) AS rn
        visible_proof: Orders 11 and 12 tie on Jan 3, so order 12 wins by larger ID.
        handoff: A date-only maximum leaves an unresolved tie; ROW_NUMBER orders both
          keys.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT customerId AS CustomerId, id AS OrderId, placedAt AS
          PlacedAt FROM ranked WHERE rn = 1
        visible_proof: The two winner slots show customer 1 order 12 Jan 3 and customer
          2 order 20 Jan 2.
        handoff: "Return two rows: (1,12,2026-01-03) and (2,20,2026-01-02)."
  causal_inference:
    visual_paradox: Two orders share the latest date, yet only order 12 leaves
      customer 1’s lane.
    constraint_question: Why does order 12 beat order 11 when both are from Jan 3?
    invariant_rule: Partition by customer, order by date descending and ID
      descending, then keep ROW_NUMBER 1.
    code_mapping: ROW_NUMBER() OVER (PARTITION BY customerId ORDER BY placedAt DESC,
      id DESC) AS rn
    counterfactual:
      scenario: What if Ness ranked by date alone?
      consequence: Customer 1 would have an unresolved tie and could return the wrong
        latest order.
  anchor:
    technique: date-descending partition with ID tie-break
    performer: ness
    action: Ness points at the larger same-day order ID 12 before closing the winner
      drawer.
    apparatus: a miniature parcel office with two customer lanes and dated order cards
    expression: Two orders share the latest date, yet only order 12 leaves customer
      1’s lane.
  witness: null
  data:
    representation: a miniature parcel office with two customer lanes and dated order cards
    input_sample: |-
      {
        "orders": [
          {"id": 10, "customerId": 1, "placedAt": "2026-01-01"},
          {"id": 11, "customerId": 1, "placedAt": "2026-01-03"},
          {"id": 12, "customerId": 1, "placedAt": "2026-01-03"},
          {"id": 20, "customerId": 2, "placedAt": "2026-01-02"}
        ]
      }
    solution_target: '[{"CustomerId":1,"OrderId":12,"PlacedAt":"2026-01-03"},{"CustomerId":2,"OrderId":20,"PlacedAt":"2026-01-02"}]'
  visible_motion: Ness promotes order 12 above same-day order 11 in customer 1’s tray.
  sensory_tells:
    - Paper files brush the worn felt.
    - A brass drawer clicks when Ness sorts the records.
  event_effects: []
  subordinate_texture_details:
    - Frayed file corners
    - Scratched brass
    - Wax seal flakes
    - Felt fibers
    - Worn wood grain
    - Lamplight dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
