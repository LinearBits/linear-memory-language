# Customers Without Orders — a physical invariant in a records office with separate customer files, a brass key, and an order rack

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-database-customers-without-orders
  id: database-customers-without-orders-depth-v3-2026-10-27
  source_room_id: prep-database-customers-without-orders
  source_problem_id: prep-database-customers-without-orders
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-customers-without-orders-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-customers-without-orders-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(C+O)
    space: O(C)
    friction_model: For each customer key, the order rack is queried for existence
      and only absence survives.
  setting: a records office with separate customer files, a brass key, and an order rack
  setting_line: a records office with separate customer files, a brass key, and an order rack
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do Ben and Cy pass the search because the order rack
      has nothing for them?
    domain_question: Which customer key has no matching order row?
    physical_evidence: An absent receipt is the very evidence that lets Ben and Cy
      remain in the output.
    reveal: Customers Without Orders — SQL · correlated NOT EXISTS
  depth_layout:
    foreground: Ada, Ben, and Cy have separate customer IDs even if names could repeat.
    midground: Ada’s key finds a receipt; Ben and Cy’s keys find no matching order.
    background: Ben and Cy remain in the output slots; Ada does not.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: SELECT c.name AS Customer FROM Customer AS c
        visible_proof: Ada, Ben, and Cy have separate customer IDs even if names could repeat.
        handoff: The example has customer IDs 1, 2, 3 and one order for ID 1.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: WHERE NOT EXISTS (SELECT 1 FROM Orders AS o WHERE o.customerId = c.id)
        visible_proof: Ada’s key finds a receipt; Ben and Cy’s keys find no matching order.
        handoff: NOT EXISTS tests for absence per customer key rather than filtering by
          name.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT c.name AS Customer FROM Customer AS c WHERE NOT EXISTS
          (SELECT 1 FROM Orders AS o WHERE o.customerId = c.id)
        visible_proof: Ben and Cy remain in the output slots; Ada does not.
        handoff: Return [{Customer:"Ben"},{Customer:"Cy"}]. Distinct customer rows
          survive even if their names repeat.
  causal_inference:
    visual_paradox: An absent receipt is the very evidence that lets Ben and Cy
      remain in the output.
    constraint_question: What proves that an individual customer has no matching order?
    invariant_rule: For each customer ID, keep the row only when no order exists
      with that customer key.
    code_mapping: WHERE NOT EXISTS (SELECT 1 FROM Orders AS o WHERE o.customerId = c.id)
    counterfactual:
      scenario: What if Ness removed files by comparing names or joined only matching
        orders?
      consequence: Customers sharing a name could be conflated, or the unmatched files
        could disappear.
  anchor:
    technique: anti join on customer key
    performer: ness
    action: Ness tries a brass key against Ben’s file and finds no matching order
      receipt.
    apparatus: a records office with separate customer files, a brass key, and an
      order rack
    expression: An absent receipt is the very evidence that lets Ben and Cy remain
      in the output.
  witness: null
  data:
    representation: a records office with separate customer files, a brass key, and
      an order rack
    input_sample: Customer Ada, Ben, Cy; one order receipt linked to Ada’s ID
    solution_target: Ben and Cy remain; Ada is excluded
  visible_motion: Ness sets Ada aside after finding her order receipt, then keeps
    Ben and Cy’s unmatched files.
  sensory_tells:
    - The brass key taps Ben’s file lock without finding a receipt.
    - An unmatched folder slides into the output rack.
  event_effects: []
  subordinate_texture_details:
    - Frayed folder corners
    - Wax seal crumbs
    - Scratched brass key
    - Ink blotter
    - Stitched green felt
    - Worn wood grain
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
