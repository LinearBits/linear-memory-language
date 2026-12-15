# Object as Key — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-object-as-key
  id: hash-maps-object-as-key-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-object-as-key
  source_problem_id: prep-hash-maps-object-as-key
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-object-as-key-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n + m)
    space: O(m)
    friction_model: Build a comparable two-field grade key map, then test each student once.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry records counter with two-cutout student
    keys and grade drawers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry records counter with two-cutout student keys and grade drawers?
    domain_question: Why does 1/Ben fail to open the 1/Ana drawer despite sharing the same ID?
    physical_evidence: The key labeled 1/Ben cannot open the 1/Ana drawer even
      though both begin with 1.
    reveal: Object as Key — look up a comparable two-field key
  depth_layout:
    foreground: Student keys are 1/Ana, 2/Ben, 3/Cleo, and 1/Ben; grade drawers are
      1/Ana:95, 2/Ben:80, 4/Dan:70.
    midground: The 1/Ana and 2/Ben cutouts fit; 1/Ben does not fit 1/Ana despite
      sharing its number.
    background: The output mat shows 1/Ana→95 followed by 2/Ben→80.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "gradeOf := make(map[Student]int, len(grades)); for _, row := range grades { gradeOf[row.Student] = row.Grade }"
        visible_proof: Student keys are 1/Ana, 2/Ben, 3/Cleo, and 1/Ben; grade drawers
          are 1/Ana:95, 2/Ben:80, 4/Dan:70.
        handoff: "Full verified input: students=[(1,Ana),(2,Ben),(3,Cleo),(1,Ben)],
          grades={(1,Ana):95,(2,Ben):80,(4,Dan):70}. Target matches: (1,Ana):95
          and (2,Ben):80."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "result := make([]Graded, 0, len(students)); for _, s := range students { if grade, ok := gradeOf[s]; ok { result = append(result, Graded{Student: s, Grade: grade}) } }"
        visible_proof: The 1/Ana and 2/Ben cutouts fit; 1/Ben does not fit 1/Ana despite
          sharing its number.
        handoff: Composite equality prevents an ID-only collision and a name-only
          collision; unmatched students are skipped.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return result"
        visible_proof: The output mat shows 1/Ana→95 followed by 2/Ben→80.
        handoff: For the full student list, return exactly the two matched grade records
          in student order.
  causal_inference:
    visual_paradox: The key labeled 1/Ben cannot open the 1/Ana drawer even though
      both begin with 1.
    constraint_question: Why does 1/Ben fail to open the 1/Ana drawer despite sharing the same ID?
    invariant_rule: The key is the pair (ID, name); both fields must match for a grade lookup.
    code_mapping: "gradeOf := make(map[Student]int, len(grades)); for _, row := range grades { gradeOf[row.Student] = row.Grade }; result := make([]Graded, 0, len(students)); for _, s := range students { if grade, ok := gradeOf[s]; ok { result = append(result, Graded{Student: s, Grade: grade}) } }; return result"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness hashes only the ID, 1/Ben falsely inherits Ana’s grade.
  anchor:
    technique: look up a comparable two-field key
    performer: ness
    action: Ness aligns the 1/Ana key with its matching grade drawer while holding the unmatched 1/Ben key aside.
    apparatus: the Sunlit Linear Pantry records counter with two-cutout student keys
      and grade drawers
    expression: The key labeled 1/Ben cannot open the 1/Ana drawer even though both
      begin with 1.
  witness: null
  data:
    representation: the Sunlit Linear Pantry records counter with two-cutout student
      keys and grade drawers
    input_sample: "Full verified input: students=[(1,Ana),(2,Ben),(3,Cleo),(1,Ben)],
      grades={(1,Ana):95,(2,Ben):80,(4,Dan):70}. Target matches: (1,Ana):95 and
      (2,Ben):80."
    solution_target: For the full student list, return exactly the two matched grade
      records in student order.
  visible_motion: Ness aligns the 1/Ana key with its matching grade drawer while holding the unmatched 1/Ben key aside.
  sensory_tells:
    - The matching paper key slides through its brass cutout.
    - A grade drawer opens with a short wooden creak.
  event_effects:
    - event: Ness aligns the two-field 1/Ana key with the 1/Ana drawer opening.
      evidence: The 1/Ben key remains in her other hand and cannot fit the 1/Ana opening despite its shared ID.
      effect: The output mat shows only the exact 1/Ana→95 and 2/Ben→80 matches in input order.
  difficulty_rug: One neutral jute rug beneath the output mat has one countable dark border stripe for Easy.
  subordinate_texture_details:
    - Punched paper key slots
    - Brass drawer labels
    - Creased grade cards
    - Cedar cabinet grain
    - Ink smudges
    - Tiny hinge screws
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
