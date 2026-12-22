# Duplicate Active Emails — a physical invariant in a miniature identity registry with status stamps and email cubbies

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the SQL mapping. The trace was checked against the local problem brief and sample.

```yaml
room:
  problem: prep-database-duplicate-active-emails
  id: database-duplicate-active-emails-depth-v3-2026-10-27
  source_room_id: prep-database-duplicate-active-emails
  source_problem_id: prep-database-duplicate-active-emails
  grammar: v3.1
  asset_version: v4
  draft_preview_asset: /assets/memory-scene-previews/prep-database-duplicate-active-emails-diorama-v1.png
  reviewed_preview_asset: /assets/memory-scene-previews/database-duplicate-active-emails-depth-v4-2026-10-28.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(U)
    space: O(U)
    friction_model: Filter to active rows with a non-empty email before grouping by
      exact email and applying HAVING COUNT >= 2.
  setting: a miniature identity registry with status stamps and email cubbies
  setting_line: a miniature identity registry with status stamps and email cubbies
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which shared email can Ness release after she rejects
      inactive and blank files?
    domain_question: Must the validity filter run before or after grouping emails?
    physical_evidence: Two empty email cards look duplicate yet never enter the duplicate result.
    reveal: Duplicate Active Emails — SQL · WHERE, GROUP BY, HAVING
  depth_layout:
    foreground: Two active users have a@example.com; active and inactive users each
      have b@example.com; two active emails are blank.
    midground: The inactive b@example.com card and both blank-email cards leave the
      counting tray.
    background: The a@example.com cubby releases Count 2; b@example.com holds at Count 1.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: FROM Users
        visible_proof: Two active users have a@example.com; active and inactive users
          each have b@example.com; two active emails are blank.
        handoff: The sample has IDs 1 through 6. Only the two active non-empty
          a@example.com cards form a valid duplicate.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: WHERE isActive = TRUE AND email <> ''
        visible_proof: The inactive b@example.com card and both blank-email cards leave
          the counting tray.
        handoff: WHERE happens before GROUP BY, so blanks cannot become a duplicate
          email group.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: SELECT email AS Email, COUNT(*) AS Count FROM Users WHERE isActive
          = TRUE AND email <> '' GROUP BY email HAVING COUNT(*) >= 2
        visible_proof: The a@example.com cubby releases Count 2; b@example.com holds at
          Count 1.
        handoff: Return [{Email:"a@example.com",Count:2}] and compare email strings
          exactly.
  causal_inference:
    visual_paradox: Two empty email cards look duplicate yet never enter the duplicate result.
    constraint_question: Why do the two blank cards never count as a duplicate email?
    invariant_rule: Filter to active rows with a non-empty email before grouping by
      exact email and applying HAVING COUNT >= 2.
    code_mapping: WHERE isActive = TRUE AND email <> ''
    counterfactual:
      scenario: What if Ness grouped all six cards before filtering inactive and blank
        ones?
      consequence: The blank group would qualify and the inactive b@example.com card
        could falsely raise its group to two.
  anchor:
    technique: filter before email frequency grouping
    performer: ness
    action: Ness places the third active but unique email in a held cubby.
    apparatus: a miniature identity registry with status stamps and email cubbies
    expression: Two empty email cards look duplicate yet never enter the duplicate result.
  witness: null
  data:
    representation: a miniature identity registry with status stamps and email cubbies
    input_sample: |-
      {
        "users": [
          {"id": 1, "email": "a@example.com", "isActive": true},
          {"id": 2, "email": "a@example.com", "isActive": true},
          {"id": 3, "email": "b@example.com", "isActive": true},
          {"id": 4, "email": "b@example.com", "isActive": false},
          {"id": 5, "email": "", "isActive": true},
          {"id": 6, "email": "", "isActive": true}
        ]
      }
    solution_target: '[{"Email":"a@example.com","Count":2}]'
  visible_motion: Ness discards the inactive and blank cards before releasing the
    two active a@example.com files.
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
