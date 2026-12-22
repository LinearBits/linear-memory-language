# Second Highest Distinct Salary — a physical invariant in a miniature payroll archive with shared salary rungs and one answer window

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-second-highest-distinct-salary
  id: database-second-highest-distinct-salary-depth-v3-2026-10-27
  source_room_id: prep-database-second-highest-distinct-salary
  source_problem_id: prep-database-second-highest-distinct-salary
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-second-highest-distinct-salary-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-second-highest-distinct-salary-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(E)
    space: O(1)
    friction_model: Find the global maximum, then find the maximum salary strictly
      below it; ties at the top are one value.
  setting: a miniature payroll archive with shared salary rungs and one answer window
  setting_line: a miniature payroll archive with shared salary rungs and one answer window
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why is 80 second when the second envelope also shows 100?
    domain_question: How does a strict inequality collapse ties at the maximum salary?
    physical_evidence: The second physical envelope is 100, yet the second distinct
      salary answer is 80.
    reveal: Second Highest Distinct Salary — SQL · scalar subquery below MAX
  depth_layout:
    foreground: The four salary envelopes read 100, 100, 80, and 50.
    midground: Both 100 envelopes stay on one top rung; 80 is the highest rung
      strictly below them.
    background: The answer window shows 80 only.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: SELECT MAX(salary) FROM Employee
        visible_proof: The four salary envelopes read 100, 100, 80, and 50.
        handoff: Two employees earn 100, but that is only one distinct salary.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: WHERE salary < (SELECT MAX(salary) FROM Employee)
        visible_proof: Both 100 envelopes stay on one top rung; 80 is the highest rung
          strictly below them.
        handoff: A second row after sorting would wrongly return 100.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT MAX(salary) AS Salary FROM Employee WHERE salary < (SELECT
          MAX(salary) FROM Employee) HAVING COUNT(*) > 0
        visible_proof: The answer window shows 80 only.
        handoff: Return [{Salary:80}]. If fewer than two distinct salaries exist, return
          no rows.
  causal_inference:
    visual_paradox: The second physical envelope is 100, yet the second distinct
      salary answer is 80.
    constraint_question: Why must the candidate be strictly below the highest value?
    invariant_rule: Find the global maximum, then find the maximum salary strictly
      below it; ties at the top are one value.
    code_mapping: WHERE salary < (SELECT MAX(salary) FROM Employee)
    counterfactual:
      scenario: What if Ness selected the second row after sorting without
        deduplicating salaries?
      consequence: The answer would incorrectly be 100, counting a tied top value twice.
  anchor:
    technique: maximum value strictly below the maximum
    performer: ness
    action: Ness selects the 80 pay envelope after treating both 100 envelopes as
      one distinct rung.
    apparatus: a miniature payroll archive with shared salary rungs and one answer window
    expression: The second physical envelope is 100, yet the second distinct salary
      answer is 80.
  witness: null
  data:
    representation: a miniature payroll archive with shared salary rungs and one answer window
    input_sample: |-
      {
        "employees": [
          {"id": 1, "salary": 100},
          {"id": 2, "salary": 100},
          {"id": 3, "salary": 80},
          {"id": 4, "salary": 50}
        ]
      }
    solution_target: '[{"Salary":80}]'
  visible_motion: Ness points to the 80 rung beneath two envelopes sharing the 100 rung.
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
