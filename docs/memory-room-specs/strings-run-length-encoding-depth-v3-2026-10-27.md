# Run-Length Encoding — a physical invariant in a Tile Weaver Gallery packaging bench with grouped alphabet beads and stamping tags

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-run-length-encoding
  id: strings-run-length-encoding-depth-v3-2026-10-27
  source_room_id: prep-strings-run-length-encoding
  source_problem_id: prep-strings-run-length-encoding
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/strings-run-length-encoding-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Buffer advances over six beads, writes a tag at each boundary,
      and stamps the final run.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery packaging bench with grouped alphabet beads
    and stamping tags
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What tags encode the adjacent beads AAABBC?
    domain_question: When does a maximal equal-character run end?
    physical_evidence: The last bead has no following change to trigger a tag, yet
      it must be encoded.
    reveal: Run-Length Encoding — Maximal run scan with final flush
  depth_layout:
    foreground: The source conveyor carries A A A B B C in one fixed order.
    midground: Three A beads get A3; two B beads get B2; the last C still waits.
    background: Buffer stamps C1, making the tag line A3 B2 C1; a separate empty-input side conveyor opens Destiny's tiny hatch.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if len(s) == 0 { return "" }; var b []byte; run, c := 1, s[0]
        visible_proof: The source conveyor carries A A A B B C in one fixed order.
        handoff: 'Full verified input: s="aaabbc". The target encoded string is
          "a3b2c1".'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          if s[i] == c { run++ } else { b = append(b, c); b = strconv.AppendInt(b,
          int64(run), 10); c = s[i]; run = 1 }
        visible_proof: Three A beads get A3; two B beads get B2; the last C still waits.
        handoff: On a boundary, write the previous character and its decimal run length,
          then reset the run to one.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: b = append(b, c); b = strconv.AppendInt(b, int64(run), 10); return string(b)
        visible_proof: Buffer stamps C1, making the tag line A3 B2 C1.
        handoff: For s="aaabbc", append the last run after the loop and return "a3b2c1";
          empty s returns "".
  causal_inference:
    visual_paradox: The last bead has no following change to trigger a tag, yet it
      must be encoded.
    constraint_question: Why must Buffer stamp C1 after the conveyor stops?
    invariant_rule: Flush each maximal run at a change and flush once more after the scan.
    code_mapping: >-
      if s[i] == c { run++ } else { b = append(b, c); b = strconv.AppendInt(b,
      int64(run), 10); c = s[i]; run = 1 }
    counterfactual:
      scenario: What if Buffer only stamped a run when the next bead differed?
      consequence: The final C would never be encoded, giving a truncated answer.
  anchor:
    technique: Maximal run scan with final flush
    performer: buffer
    action: Buffer stamps the last run tag instead of leaving C unreported.
    apparatus: a Tile Weaver Gallery packaging bench with grouped alphabet beads and
      stamping tags
    expression: The last bead has no following change to trigger a tag, yet it must
      be encoded.
  witness: null
  data:
    representation: a Tile Weaver Gallery packaging bench with grouped alphabet
      beads and stamping tags
    input_sample: s="aaabbc"
    solution_target: '"a3b2c1"'
  visible_motion: Buffer stamps the pending final C1 tag after all six source
    beads have passed.
  sensory_tells:
    - The stamp gives the final C1 tag a blunt thud.
    - A brass hoop jingles around a finished bead run.
  event_effects: []
  subordinate_texture_details:
    - Brass screw heads
    - Leather conveyor grain
    - Wool lint
    - Ink pad stain
    - Cedar fibers
    - Tiny twine knots
  trap: 'Destiny opens the separate empty-input conveyor hatch when len(s)==0 and returns an empty string before run scanning.'
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
