# Managers with Two Reports — a physical invariant in a miniature company records office with named employee files and report trays

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-managers-with-two-reports
  id: database-managers-with-two-reports-depth-v3-2026-10-27
  source_room_id: prep-database-managers-with-two-reports
  source_problem_id: prep-database-managers-with-two-reports
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-managers-with-two-reports-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-managers-with-two-reports-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(E)
    space: O(E)
    friction_model: Self-join each report to its immediate manager, group by manager
      ID, and keep counts at least two.
  setting: a miniature company records office with named employee files and report trays
  setting_line: a miniature company records office with named employee files and report trays
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why can Dee not raise Ada’s direct-report count?
    domain_question: Which immediate manager edge should a self join count?
    physical_evidence: Dee belongs below Ada but cannot raise Ada’s direct-report count.
    reveal: Managers with Two Reports — SQL · self JOIN and HAVING
  depth_layout:
    foreground: Ada is root; Ben and Cy report to Ada; Dee reports to Ben.
    midground: Ada’s tray has Ben and Cy; Ben’s tray has Dee.
    background: Only Ada’s tray reaches ReportCount 2.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: FROM Employee AS manager JOIN Employee AS report ON
          report.managerId = manager.id
        visible_proof: Ada is root; Ben and Cy report to Ada; Dee reports to Ben.
        handoff: The sample manager IDs are Ada 0, Ben 1, Cy 1, Dee 2.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: GROUP BY manager.id, manager.name
        visible_proof: Ada’s tray has Ben and Cy; Ben’s tray has Dee.
        handoff: Dee is below Ada in the hierarchy but is not Ada’s direct report.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT manager.name AS Manager, COUNT(report.id) AS ReportCount
          ... HAVING COUNT(report.id) >= 2
        visible_proof: Only Ada’s tray reaches ReportCount 2.
        handoff: Return [{Manager:"Ada",ReportCount:2}].
  causal_inference:
    visual_paradox: Dee belongs below Ada but cannot raise Ada’s direct-report count.
    constraint_question: Why is Dee in Ben’s tray even though Ada is above Ben?
    invariant_rule: Self-join each report to its immediate manager, group by manager
      ID, and keep counts at least two.
    code_mapping: GROUP BY manager.id, manager.name
    counterfactual:
      scenario: What if Ness counted all descendants instead of direct manager links?
      consequence: Ada’s count would include Dee and report three rather than two.
  anchor:
    technique: direct-report self join and group
    performer: ness
    action: Ness places Cy beside Ben in Ada’s direct-report tray.
    apparatus: a miniature company records office with named employee files and
      report trays
    expression: Dee belongs below Ada but cannot raise Ada’s direct-report count.
  witness: null
  data:
    representation: a miniature company records office with named employee files and
      report trays
    input_sample: |-
      {
        "employees": [
          {"id": 1, "name": "Ada", "managerId": 0},
          {"id": 2, "name": "Ben", "managerId": 1},
          {"id": 3, "name": "Cy", "managerId": 1},
          {"id": 4, "name": "Dee", "managerId": 2}
        ]
      }
    solution_target: '[{"Manager":"Ada","ReportCount":2}]'
  visible_motion: Ness files Ben and Cy as Ada’s two direct reports and Dee only under Ben.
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
