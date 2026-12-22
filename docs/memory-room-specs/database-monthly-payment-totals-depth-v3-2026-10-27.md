# Monthly Payment Totals — a physical invariant in a miniature payments office with two month trays and two status pouches each

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-monthly-payment-totals
  id: database-monthly-payment-totals-depth-v3-2026-10-27
  source_room_id: prep-database-monthly-payment-totals
  source_problem_id: prep-database-monthly-payment-totals
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-monthly-payment-totals-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-monthly-payment-totals-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(P)
    space: O(M)
    friction_model: Group by month; add each amount only to the CASE bucket matching
      its status, with zero for all other statuses.
  setting: a miniature payments office with two month trays and two status pouches each
  setting_line: a miniature payments office with two month trays and two status pouches each
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does February’s pending 50 never enter either total pouch?
    domain_question: How does one month group hold separate paid and refunded sums?
    physical_evidence: February contains a pending 50 receipt but its paid total stays 20.
    reveal: Monthly Payment Totals — SQL · conditional aggregation
  depth_layout:
    foreground: January has paid 100, paid 20, refunded 30; February has paid 20,
      pending 50.
    midground: Paid amounts enter paid pouches, refunds enter refunded pouches, and
      pending contributes zero.
    background: January reads paid 120/refunded 30; February reads paid 20/refunded 0.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: FROM Payments GROUP BY month
        visible_proof: January has paid 100, paid 20, refunded 30; February has paid 20,
          pending 50.
        handoff: Both months are present and must have output rows.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS PaidTotal
        visible_proof: Paid amounts enter paid pouches, refunds enter refunded pouches,
          and pending contributes zero.
        handoff: Never add pending 50 to either February total.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT month AS Month, SUM(CASE WHEN status = 'paid' THEN amount
          ELSE 0 END) AS PaidTotal, SUM(CASE WHEN status = 'refunded' THEN
          amount ELSE 0 END) AS RefundedTotal FROM Payments GROUP BY month
        visible_proof: January reads paid 120/refunded 30; February reads paid 20/refunded 0.
        handoff: Return (2026-01,120,30) and (2026-02,20,0).
  causal_inference:
    visual_paradox: February contains a pending 50 receipt but its paid total stays 20.
    constraint_question: Why must pending add zero to both status buckets?
    invariant_rule: Group by month; add each amount only to the CASE bucket matching
      its status, with zero for all other statuses.
    code_mapping: SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS PaidTotal
    counterfactual:
      scenario: What if Ness added every receipt to the paid pouch?
      consequence: February paid would incorrectly become 70 instead of 20.
  anchor:
    technique: per-month status buckets
    performer: ness
    action: Ness moves January’s paid 100 receipt into the paid status gate.
    apparatus: a miniature payments office with two month trays and two status
      pouches each
    expression: February contains a pending 50 receipt but its paid total stays 20.
  witness: null
  data:
    representation: a miniature payments office with two month trays and two status
      pouches each
    input_sample: |-
      {
        "payments": [
          {"id": 1, "month": "2026-01", "status": "paid", "amount": 100},
          {"id": 2, "month": "2026-01", "status": "paid", "amount": 20},
          {"id": 3, "month": "2026-01", "status": "refunded", "amount": 30},
          {"id": 4, "month": "2026-02", "status": "paid", "amount": 20},
          {"id": 5, "month": "2026-02", "status": "pending", "amount": 50}
        ]
      }
    solution_target: '[{"Month":"2026-01","PaidTotal":120,"RefundedTotal":30},{"Month":"2026-02","PaidTotal":20,"RefundedTotal":0}]'
  visible_motion: Ness files February’s pending 50 outside both paid and refunded pouches.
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
