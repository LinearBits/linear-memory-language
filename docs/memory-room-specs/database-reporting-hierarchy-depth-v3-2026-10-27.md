# Reporting Hierarchy Depth — a physical invariant in a miniature records office with employee file steps and an unattached file shelf

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-reporting-hierarchy-depth
  id: database-reporting-hierarchy-depth-v3-2026-10-27
  source_room_id: prep-database-reporting-hierarchy-depth
  source_problem_id: prep-database-reporting-hierarchy-depth
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-reporting-hierarchy-depth-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-reporting-hierarchy-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(E)
    space: O(E)
    friction_model: Seed managerId 0 roots at depth zero, recursively join their
      children and increment depth; only reached rows emerge.
  setting: a miniature records office with employee file steps and an unattached
    file shelf
  setting_line: a miniature records office with employee file steps and an
    unattached file shelf
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why is Eve absent from the depth board even though her
      employee file exists?
    domain_question: Which manager links can be reached by a root-seeded recursive expansion?
    physical_evidence: Eve exists in the employee table but cannot enter the depth
      ledger without a path from a root.
    reveal: Reporting Hierarchy Depth — SQL · recursive CTE
  depth_layout:
    foreground: Ada has managerId 0 and starts at depth 0; Eve points to absent manager 99.
    midground: Ben and Cy attach to Ada at depth 1; Dee attaches to Ben at depth 2.
    background: The board shows Ada 0, Ben 1, Cy 1, Dee 2; Eve is absent.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: WITH RECURSIVE hierarchy AS (SELECT id, name, 0 AS depth FROM
          Employee WHERE managerId = 0
        visible_proof: Ada has managerId 0 and starts at depth 0; Eve points to absent
          manager 99.
        handoff: Only root-reachable employees belong in the result.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: UNION ALL SELECT child.id, child.name, parent.depth + 1 FROM
          Employee child JOIN hierarchy parent ON child.managerId = parent.id)
        visible_proof: Ben and Cy attach to Ada at depth 1; Dee attaches to Ben at depth 2.
        handoff: Each recursive join follows report.managerId = parent.id.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT name AS Employee, depth AS Depth FROM hierarchy
        visible_proof: The board shows Ada 0, Ben 1, Cy 1, Dee 2; Eve is absent.
        handoff: The sample has one disconnected employee, so a whole-table depth guess
          would be wrong.
  causal_inference:
    visual_paradox: Eve exists in the employee table but cannot enter the depth
      ledger without a path from a root.
    constraint_question: Why must the walk begin only with managerId zero roots?
    invariant_rule: Seed managerId 0 roots at depth zero, recursively join their
      children and increment depth; only reached rows emerge.
    code_mapping: UNION ALL SELECT child.id, child.name, parent.depth + 1 FROM
      Employee child JOIN hierarchy parent ON child.managerId = parent.id)
    counterfactual:
      scenario: What if Ness assigned depth to every employee without tracing from a
        root?
      consequence: Eve could receive a fabricated depth despite pointing to missing
        manager 99.
  anchor:
    technique: root-seeded recursive expansion
    performer: ness
    action: Ness clips Dee’s file above Ben’s depth-one card.
    apparatus: a miniature records office with employee file steps and an unattached
      file shelf
    expression: Eve exists in the employee table but cannot enter the depth ledger
      without a path from a root.
  witness: null
  data:
    representation: a miniature records office with employee file steps and an
      unattached file shelf
    input_sample: |-
      {
        "employees": [
          {"id": 1, "name": "Ada", "managerId": 0},
          {"id": 2, "name": "Ben", "managerId": 1},
          {"id": 3, "name": "Cy", "managerId": 1},
          {"id": 4, "name": "Dee", "managerId": 2},
          {"id": 5, "name": "Eve", "managerId": 99}
        ]
      }
    solution_target: '[{"Employee":"Ada","Depth":0},{"Employee":"Ben","Depth":1},{"Employee":"Cy","Depth":1},{"Employee":"Dee","Depth":2}]'
  visible_motion: Ness moves Dee to depth two while Eve’s missing-manager file
    stays unattached.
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
