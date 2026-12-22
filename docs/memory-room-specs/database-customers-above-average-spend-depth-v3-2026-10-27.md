# Customers Above Average Spend — a physical invariant in a records office with three customer receipt bundles and a brass average bar

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-database-customers-above-average-spend
  id: database-customers-above-average-spend-depth-v3-2026-10-27
  source_room_id: prep-database-customers-above-average-spend
  source_problem_id: prep-database-customers-above-average-spend
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-customers-above-average-spend-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-customers-above-average-spend-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(C+O)
    space: O(C)
    friction_model: Totals are reduced to one value for every customer, including
      zero, before a strict comparison.
  setting: a records office with three customer receipt bundles and a brass average bar
  setting_line: a records office with three customer receipt bundles and a brass average bar
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does an empty pouch move the average marker before Ada is selected?
    domain_question: Should the comparison use order rows or one total per customer?
    physical_evidence: Cy has no receipt but still contributes a zero that sets the
      average threshold.
    reveal: Customers Above Average Spend — SQL · grouped totals and scalar average
  depth_layout:
    foreground: Ada’s receipts are 70 and 30, Ben’s is 20, and Cy has none.
    midground: The brass threshold marker reads 40 because (100 + 20 + 0) / 3 = 40.
    background: Only Ada’s 100 bundle clears the 40 bar; Ben and Cy remain below.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: WITH totals AS (SELECT c.id, c.name, COALESCE(SUM(o.amount), 0) AS
          total FROM Customer c LEFT JOIN Orders o ON o.customerId = c.id GROUP
          BY c.id, c.name)
        visible_proof: Ada’s receipts are 70 and 30, Ben’s is 20, and Cy has none.
        handoff: The full sample customer totals are 100, 20, and 0.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: SELECT AVG(total) FROM totals
        visible_proof: The brass threshold marker reads 40 because (100 + 20 + 0) / 3 = 40.
        handoff: Cy’s zero must remain in the denominator; averaging order rows would
          answer a different question.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT name AS Customer, total AS Total FROM totals WHERE total >
          (SELECT AVG(total) FROM totals)
        visible_proof: Only Ada’s 100 bundle clears the 40 bar; Ben and Cy remain below.
        handoff: Return [{Customer:"Ada",Total:100}]. A total equal to the average does
          not qualify.
  causal_inference:
    visual_paradox: Cy has no receipt but still contributes a zero that sets the
      average threshold.
    constraint_question: Why must Cy’s zero be included when computing the customer average?
    invariant_rule: Reduce orders to one total per customer including zero, average
      those totals, then keep only strictly larger totals.
    code_mapping: SELECT AVG(total) FROM totals
    counterfactual:
      scenario: What if Ness averaged the three receipt amounts instead of three
        customer totals?
      consequence: The threshold would be based on orders rather than customers and
        can select the wrong rows.
  anchor:
    technique: customer totals including zero, then strict average filter
    performer: ness
    action: Ness compares Ada’s total against the 40 marker after counting all three
      customers.
    apparatus: a records office with three customer receipt bundles and a brass
      average bar
    expression: Cy has no receipt but still contributes a zero that sets the average
      threshold.
  witness: null
  data:
    representation: a records office with three customer receipt bundles and a brass
      average bar
    input_sample: Ada receipts 70 and 30; Ben receipt 20; Cy no receipt
    solution_target: Ada total 100 only; average customer total 40
  visible_motion: Ness lifts Ada’s 100 receipt bundle across the 40 average bar
    while Cy’s zero pouch still weighs into the mean.
  sensory_tells:
    - The brass bar clicks at the 40 marker.
    - Cy’s empty pouch brushes the felt without a receipt.
  event_effects: []
  subordinate_texture_details:
    - Frayed ledger corners
    - Wax seal flakes
    - Tiny brass drawer pulls
    - Worn green felt
    - Thread-bound receipts
    - Lamplight dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
