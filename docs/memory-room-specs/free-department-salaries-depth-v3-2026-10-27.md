# Department Top Three Salaries — a physical invariant in the Grouped distinct ranking wing

The learner sees ness act in records office with IT and Ops pay ladders, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "department-salaries-core"
  id: "free-department-salaries-depth-v3-2026-10-27"
  source_room_id: "department-salaries-core"
  grammar: "v3.1"
  asset_version: "v5"
  draft_preview_asset: /assets/memory-scene-previews/prep-database-department-top-three-salaries-diorama-v1.png
  reviewed_preview_asset: "/assets/memory-scene-previews/free-department-salaries-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "Each department sorts only its distinct salary rungs before checking employees."
  setting: "records office with IT and Ops pay ladders"
  setting_line: "records office with IT and Ops pay ladders"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Who stands on one of the three highest different pay rungs in each team?"
    domain_question: "How do ties share one rank while departments stay separate?"
    physical_evidence: "Four IT people fit above a bar labeled for only three salary rungs."
    reveal: "Department Top Three Salaries — Grouped distinct ranking"
  depth_layout:
    foreground: "Seven named salary envelopes are divided between IT and Ops panels."
    midground: "Ness slides a brass cutoff under the IT 70k rung, while Joe and Ray share the 85k rung."
    background: "Four IT and two Ops envelopes remain above their department cutoffs; Jen stays below."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "if _, exists := deptNames[emp.DepartmentID]; exists { groupedEmployees[emp.DepartmentID] = append(groupedEmployees[emp.DepartmentID], emp) }"
      visible_proof: "Each employee envelope belongs to exactly one department panel."
      handoff: "Keep department rankings separate."
    -
      zone: "midground"
      code_mapping: "uniqueSalariesMap := make(map[int]bool); for _, emp := range deptEmployees { uniqueSalariesMap[emp.Salary] = true }; uniqueSalaries := make([]int, 0, len(uniqueSalariesMap)); for sal := range uniqueSalariesMap { uniqueSalaries = append(uniqueSalaries, sal) }; sort.Slice(uniqueSalaries, func(i, j int) bool { return uniqueSalaries[i] > uniqueSalaries[j] })"
      visible_proof: "Joe and Ray occupy one shared 85k rung."
      handoff: "Sort distinct salary amounts high to low."
    -
      zone: "background"
      code_mapping: "for i := 0; i < limit; i++ { topSalariesSet[uniqueSalaries[i]] = true }; if topSalariesSet[emp.Salary] { deptHighEarners = append(deptHighEarners, Result{Department: deptName, Employee: emp.Name, Salary: emp.Salary}) }"
      visible_proof: "The bar falls under IT’s 70k rung; Jen’s 69k remains below."
      handoff: "Retain every employee on the top three rungs of their team."
  causal_inference:
    visual_paradox: "Four IT people fit above a bar labeled for only three salary rungs."
    constraint_question: "Why does the bar admit four people when only three ranks qualify?"
    invariant_rule: "The rank counts distinct salaries inside each department; equal salaries share a dense rank and all tied employees qualify."
    code_mapping: "uniqueSalariesMap := make(map[int]bool); for _, emp := range deptEmployees { uniqueSalariesMap[emp.Salary] = true }; uniqueSalaries := make([]int, 0, len(uniqueSalariesMap)); for sal := range uniqueSalariesMap { uniqueSalaries = append(uniqueSalaries, sal) }; sort.Slice(uniqueSalaries, func(i, j int) bool { return uniqueSalaries[i] > uniqueSalaries[j] })"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If Joe and Ray consumed separate ranks, Will would be excluded even though 70k is IT’s third distinct salary."
  anchor:
    technique: "Grouped distinct ranking"
    performer: "ness"
    action: "Ness slides the cutoff below IT’s third distinct salary rung."
    apparatus: "records office with IT and Ops pay ladders"
    expression: "Four IT people fit above a bar labeled for only three salary rungs."
  witness: null
  data:
    representation: "records office with IT and Ops pay ladders"
    input_sample: "IT: Max 90k, Joe 85k, Ray 85k, Will 70k, Jen 69k; Ops: Hal 80k, Sam 60k"
    worked_trace: "IT distinct rungs 90k rank1, 85k rank2 with Joe and Ray, 70k rank3, 69k rank4. Ops rungs 80k rank1, 60k rank2."
    solution_target: "IT Max, Joe, Ray, Will; Ops Hal, Sam (six rows)"
  visible_motion: "Ness slides the cutoff below IT’s third distinct salary rung."
  sensory_tells:
    - "The brass cutoff gives a brief metallic chime."
    - "Paper dust rises from the envelope rails."
  texture_details:
    - "paper fibers at envelope flaps"
    - "scuffed brass wage tags"
    - "dark felt pinboard texture"
    - "worn carpet weave"
    - "tiny file-card corners"
  event_effects: []
  trap: null
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.
