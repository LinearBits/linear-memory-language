# Shortest Way to Form String — a physical invariant in a Tile Weaver Gallery letterpress station with one reusable A B C stencil and two print ribbons

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-shortest-way-to-form-string
  id: strings-shortest-way-form-string-depth-v3-2026-10-27
  source_room_id: prep-strings-shortest-way-to-form-string
  source_problem_id: prep-strings-shortest-way-to-form-string
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-shortest-way-form-string-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(|source|×answer)
    space: O(1)
    friction_model: Buffer pulls two left-to-right passes from one reusable A B C stencil.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery letterpress station with one reusable A B C
    stencil and two print ribbons
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many source passes make the target ABCBC from ABC?
    domain_question: Which next target letters can one ordered source sweep consume?
    physical_evidence: A B C B C is longer than the A B C stencil, yet two ordered
      passes can print it.
    reveal: Shortest Way to Form String — Repeated greedy source sweeps
  depth_layout:
    foreground: The reusable source stencil is A B C; the target strip is A B C B C.
    midground: Buffer smiles and chooses the longer A B C first-pass match over the smaller A-only strip; after a restart the second pass skips A and prints B C.
    background: The joined pass ribbons A B C and B C cover A B C B C exactly.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: passes, j := 0, 0
        visible_proof: The reusable source stencil is A B C; the target strip is A B C B C.
        handoff: 'Full verified input: source="abc", target="abcbc". The target answer
          is 2 subsequences.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for i := 0; i < len(source); i++ { if j < len(target) && source[i]
          == target[j] { j++ } }
        visible_proof: Buffer smiles and chooses the longer A B C first-pass match over the smaller A-only strip; after a restart the second pass skips A and prints B C.
        handoff: Within each sweep, source advances left to right and the target pointer
          advances only on matching letters.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if j == before { return -1 }; passes++; if j == len(target) {
          return passes }
        visible_proof: The joined pass ribbons A B C and B C cover A B C B C exactly.
        handoff: For source="abc", target="abcbc", two productive sweeps return 2; a
          sweep with no progress returns -1.
  causal_inference:
    visual_paradox: A B C B C is longer than the A B C stencil, yet two ordered
      passes can print it.
    constraint_question: Why must Buffer restart the stencil before printing the second B C?
    invariant_rule: Consume the longest remaining target prefix in each source
      sweep; every productive restart costs one subsequence.
    code_mapping: for i := 0; i < len(source); i++ { if j < len(target) && source[i]
      == target[j] { j++ } }
    counterfactual:
      scenario: What if Buffer counted an empty pass as progress?
      consequence: An impossible target character would cause a loop instead of
        returning -1.
  anchor:
    technique: Repeated greedy source sweeps
    performer: buffer
    action: Buffer restarts the reusable source press for the second subsequence.
    apparatus: a Tile Weaver Gallery letterpress station with one reusable A B C
      stencil and two print ribbons
    expression: A B C B C is longer than the A B C stencil, yet two ordered passes
      can print it.
  witness: null
  data:
    representation: a Tile Weaver Gallery letterpress station with one reusable A B
      C stencil and two print ribbons
    input_sample: source="abc", target="abcbc"
    solution_target: "2 subsequences: ABC then BC"
  visible_motion: Buffer smiles and raises the longer A B C strip above a rejected A-only strip; the second B C ribbon remains on the press.
  sensory_tells:
    - Fresh ink catches the second B impression.
    - The press handle rattles at the restart stop.
  event_effects: []
  subordinate_texture_details:
    - Ink smudges
    - Paper fibers
    - Brass screws
    - Wood grain
    - Felt roller nap
    - Twine fibers
  trap: A small left-wall door holds Destiny with an impossible Z tile and a blank no-progress ribbon, making the return -1 guard visible as a counterfactual to the productive ABCBC trace.
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
