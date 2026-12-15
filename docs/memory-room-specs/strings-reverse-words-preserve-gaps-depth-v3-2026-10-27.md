# Reverse Words — a physical invariant in a Tile Weaver Gallery tailoring bench with reversible stitched word ribbon

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-reverse-words
  id: strings-reverse-words-preserve-gaps-depth-v3-2026-10-27
  source_room_id: prep-strings-reverse-words
  source_problem_id: prep-strings-reverse-words
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-reverse-words-preserve-gaps-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Buffer flips one trimmed cloth ribbon and rights each word patch
      while keeping every internal fold.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery tailoring bench with reversible stitched word ribbon
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Buffer reverse A GOOD DAY while preserving
      unequal interior gap widths?
    domain_question: Which gaps remain part of the ribbon when only outside
      whitespace is trimmed?
    physical_evidence: The words reverse order while unequal internal spacer folds
      keep their lengths.
    reveal: Reverse Words — Reverse all bytes then each word span
  depth_layout:
    foreground: The source ribbon reads A, two spacer folds, GOOD, three spacer folds, DAY.
    midground: DAY moves before GOOD and A; the three-fold gap now comes before the
      two-fold gap.
    background: The upper ribbon reads DAY, three folds, GOOD, two folds, A.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: >-
          b := []byte(s); start, end := 0, len(b)-1;
          for start <= end && b[start] == ' ' { start++ };
          for end >= start && b[end] == ' ' { end-- };
          b = b[start:end+1]
        visible_proof: The source ribbon reads A, two spacer folds, GOOD, three spacer
          folds, DAY.
        handoff: 'Full verified input: s="a  good   day". The target is "day   good  a";
          both interior gap widths survive.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          rev := func(l, r int) { for l < r { b[l], b[r] = b[r], b[l]; l++; r-- } };
          rev(0, len(b)-1)
        visible_proof: DAY moves before GOOD and A; the three-fold gap now comes before
          the two-fold gap.
        handoff: Reversing every byte first reverses word order and moves whole runs of
          spaces without collapsing them.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          for i := 0; i < len(b); { j := i;
          for j < len(b) && b[j] != ' ' { j++ };
          rev(i, j-1); i = j+1 }; return string(b)
        visible_proof: The upper ribbon reads DAY, three folds, GOOD, two folds, A.
        handoff: For s="a  good   day", reverse each non-space span and return
          "day   good  a".
  causal_inference:
    visual_paradox: The words reverse order while unequal internal spacer folds keep
      their lengths.
    constraint_question: Why do three spacer folds move ahead of the two-fold gap
      without being removed?
    invariant_rule: Reverse the whole trimmed string, then each word span; interior
      space runs are never thrown away.
    code_mapping: rev(0, len(b)-1)
    counterfactual:
      scenario: What if Buffer treated the folded gaps as disposable empty tokens?
      consequence: The output would collapse or lose the source gap widths, violating
        this room’s contract.
  anchor:
    technique: Reverse all bytes then each word span
    performer: buffer
    action: Buffer rights one stitched word without unpicking the neighboring spacer
      folds.
    apparatus: a Tile Weaver Gallery tailoring bench with reversible stitched word ribbon
    expression: The words reverse order while unequal internal spacer folds keep
      their lengths.
  witness: null
  data:
    representation: a Tile Weaver Gallery tailoring bench with reversible stitched word ribbon
    input_sample: s="a  good   day"
    solution_target: '"day   good  a"; three spaces then two spaces'
  visible_motion: Buffer rights the GOOD cloth patch after flipping the whole
    spacer-bearing ribbon.
  sensory_tells:
    - The reversible ribbon scrapes softly over the cedar table.
    - Each intact spacer fold holds a crisp sewn crease.
  event_effects: []
  subordinate_texture_details:
    - Frayed red thread
    - Brass thimble dents
    - Tailor chalk dust
    - Cedar table grain
    - Wool nap
    - Needle eye glint
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
