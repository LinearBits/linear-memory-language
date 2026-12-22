# Employee Department Roster — a physical invariant in a miniature personnel registry with employee key tabs and department locks

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-employee-department-roster
  id: database-employee-department-roster-depth-v3-2026-10-27
  source_room_id: prep-database-employee-department-roster
  source_problem_id: prep-database-employee-department-roster
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-employee-department-roster-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-employee-department-roster-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(E+D)
    space: O(D)
    friction_model: INNER JOIN admits only employee rows whose departmentId equals
      an existing Department ID.
  setting: a miniature personnel registry with employee key tabs and department locks
  setting_line: a miniature personnel registry with employee key tabs and department locks
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does Cy’s real employee file disappear from the roster?
    domain_question: Which foreign key must match a department primary key?
    physical_evidence: Cy is a real employee but vanishes from a roster because
      department 9 is absent.
    reveal: Employee Department Roster — SQL · INNER JOIN
  depth_layout:
    foreground: Ava points to 10, Ben to 20, and Cy to 9.
    midground: Keys 10 and 20 open department locks; key 9 has no matching lock.
    background: The output has Ava / Engineering and Ben / Sales, with no Cy row.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: FROM Employee AS e
        visible_proof: Ava points to 10, Ben to 20, and Cy to 9.
        handoff: The Department table contains only Engineering 10 and Sales 20.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: INNER JOIN Department AS d ON e.departmentId = d.id
        visible_proof: Keys 10 and 20 open department locks; key 9 has no matching lock.
        handoff: An INNER JOIN omits Cy rather than attaching a null department.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT e.name AS Employee, d.name AS Department FROM Employee AS e
          INNER JOIN Department AS d ON e.departmentId = d.id
        visible_proof: The output has Ava / Engineering and Ben / Sales, with no Cy row.
        handoff: Return exactly the two matched employee-department pairs.
  causal_inference:
    visual_paradox: Cy is a real employee but vanishes from a roster because
      department 9 is absent.
    constraint_question: Why can key 9 not produce a department name?
    invariant_rule: INNER JOIN admits only employee rows whose departmentId equals
      an existing Department ID.
    code_mapping: INNER JOIN Department AS d ON e.departmentId = d.id
    counterfactual:
      scenario: What if Ness left Cy in the matched roster without a real department 9
        lock?
      consequence: An unmatched employee would appear with an invented department row.
  anchor:
    technique: foreign-key inner join
    performer: ness
    action: Ness matches Ben’s department 20 key to the Sales lock.
    apparatus: a miniature personnel registry with employee key tabs and department locks
    expression: Cy is a real employee but vanishes from a roster because department
      9 is absent.
  witness: null
  data:
    representation: a miniature personnel registry with employee key tabs and department locks
    input_sample: |-
      {
        "employees": [
          {"id": 1, "name": "Ava", "departmentId": 10},
          {"id": 2, "name": "Ben", "departmentId": 20},
          {"id": 3, "name": "Cy", "departmentId": 9}
        ],
        "departments": [
          {"id": 10, "name": "Engineering"},
          {"id": 20, "name": "Sales"}
        ]
      }
    solution_target: '[{"Employee":"Ava","Department":"Engineering"},{"Employee":"Ben","Department":"Sales"}]'
  visible_motion: Ness fits Ava and Ben into real department locks while Cy’s
    missing key 9 stays outside.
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
