# Customer Order Counts — a physical invariant in a records office with three named customer slots and three count cubbies

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-database-customer-order-counts
  id: database-customer-order-counts-depth-v3-2026-10-27
  source_room_id: prep-database-customer-order-counts
  source_problem_id: prep-database-customer-order-counts
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-customer-order-counts-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-customer-order-counts-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(C+O)
    space: O(C)
    friction_model: Each customer remains on the left while only matched order IDs
      increment its count.
  setting: a records office with three named customer slots and three count cubbies
  setting_line: a records office with three named customer slots and three count cubbies
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does Cy keep an output cubby when she owns no order receipt?
    domain_question: Which side of a table match must preserve its rows?
    physical_evidence: Cy’s empty order pouch still has a customer card and a zero output cubby.
    reveal: Customer Order Counts — SQL · LEFT JOIN and COUNT
  depth_layout:
    foreground: Ada, Ben, and Cy each have a named slot before any orders are matched.
    midground: Ada has two receipts, Ben has one, and Cy keeps an empty pouch.
    background: The output cubbies read Ada 2, Ben 1, Cy 0.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: SELECT c.name AS Customer FROM Customer AS c
        visible_proof: Ada, Ben, and Cy each have a named slot before any orders are matched.
        handoff: Customer IDs 1, 2, 3 are the left table; order IDs 10 and 11 belong to
          Ada, 12 to Ben.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: LEFT JOIN Orders AS o ON o.customerId = c.id
        visible_proof: Ada has two receipts, Ben has one, and Cy keeps an empty pouch.
        handoff: A LEFT JOIN preserves Cy even though no Orders row has customerId 3.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT c.name AS Customer, COUNT(o.id) AS OrderCount ... GROUP BY
          c.id, c.name
        visible_proof: The output cubbies read Ada 2, Ben 1, Cy 0.
        handoff: COUNT(o.id) ignores Cy’s null right side; COUNT(*) would incorrectly
          give Cy one joined row.
  causal_inference:
    visual_paradox: Cy’s empty order pouch still has a customer card and a zero output cubby.
    constraint_question: How can the empty pouch contribute zero without deleting Cy?
    invariant_rule: LEFT JOIN keeps every customer; group by customer key and COUNT
      only the non-null order ID.
    code_mapping: LEFT JOIN Orders AS o ON o.customerId = c.id
    counterfactual:
      scenario: What if Ness counted the empty joined row with COUNT(*)?
      consequence: Cy would incorrectly receive a count of one.
  anchor:
    technique: preserve left rows and count non-null right IDs
    performer: ness
    action: Ness points to Cy’s empty order pouch without removing Cy’s customer card.
    apparatus: a records office with three named customer slots and three count cubbies
    expression: Cy’s empty order pouch still has a customer card and a zero output cubby.
  witness: null
  data:
    representation: a records office with three named customer slots and three count cubbies
    input_sample: Customer Ada, Ben, Cy; Orders 10 and 11 for Ada, 12 for Ben
    solution_target: Ada 2, Ben 1, Cy 0
  visible_motion: Ness keeps Cy’s empty customer slot beside Ada’s two receipts and Ben’s one.
  sensory_tells:
    - A paper receipt slides into Ada’s wood slot.
    - Cy’s empty felt pouch makes no paper rustle.
  event_effects: []
  subordinate_texture_details:
    - Frayed ledger corners
    - Tiny brass drawer pulls
    - Wax seal crumbs
    - Worn wood grain
    - Stitched green felt
    - Thread binding on card stack
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
