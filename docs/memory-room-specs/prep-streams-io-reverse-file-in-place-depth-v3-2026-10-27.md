# Reverse Content of File in Place — a physical invariant

Reverse Content of File in Place uses Buffer as the scene owner. copying the far letter over the near one would destroy data, but exchanging both end letters preserves all eight while the word reverses

```yaml
room:
  problem: "prep-streams-io-reverse-content-of-file-in-place"
  id: "prep-streams-io-reverse-file-in-place-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-reverse-content-of-file-in-place"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-reverse-file-in-place-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(n) with whole-file buffer"
    friction_model: "Swap symmetric byte positions i and j while i<j, moving both inward, then write the reversed byte buffer back to the same file."
  setting: "brass-clockwork-foundry-reverse-file-in-place"
  setting_line: "a brass typesetting workshop with an eight-letter paper strip stressed pinned at both ends, two movable brass clips, and a writable file sleeve"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "paper strip perforations"
    - "brass clip scratches"
    - "ink transfer smudges"
    - "felt sleeve seams"
    - "pencil pointer ticks"
  learner_inference:
    problem_name_question: "How can Buffer reverse the file's bytes without losing the originals?"
    domain_question: "How can Buffer reverse the file's bytes without losing the originals?"
    physical_evidence: "a brass typesetting workshop with an eight-letter paper strip stressed pinned at both ends, two movable brass clips, and a writable file sleeve"
    reveal: "Reverse Content of File in Place — two-pointer symmetric byte swaps"
  depth_layout:
    foreground: "The eight pinned letters read s t r e s s e d."
    midground: "Buffer swaps outer s/d, then t/e, then r/s, then e/s."
    background: "The same paper strip and file sleeve read d e s s e r t s."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "data, err := os.ReadFile(path); if err != nil { return err }"
        visible_proof: "Buffer sets clips at s and d."
        handoff: "stressed has 8 bytes; left=0 and right=7."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for i, j := 0, len(data)-1; i < j; i, j = i+1, j-1 { data[i], data[j] = data[j], data[i] }"
        visible_proof: "Buffer moves both clips inward after each exchange."
        handoff: "After four swaps, stressed becomes desserts."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return os.WriteFile(path, data, 0644)"
        visible_proof: "Buffer returns the reversed strip to its sleeve."
        handoff: "The same file now reads desserts."
  causal_inference:
    visual_paradox: "copying the far letter over the near one would destroy data, but exchanging both end letters preserves all eight while the word reverses"
    constraint_question: "How can Buffer reverse the file's bytes without losing the originals?"
    invariant_rule: "Swap symmetric byte positions i and j while i<j, moving both inward, then write the reversed byte buffer back to the same file."
    code_mapping: "data, err := os.ReadFile(path); if err != nil { return err }; for i, j := 0, len(data)-1; i < j; i, j = i+1, j-1 { data[i], data[j] = data[j], data[i] }; return os.WriteFile(path, data, 0644)"
    counterfactual:
      scenario: "What if Buffer overwrote the left byte with the right byte before saving the left byte?"
      consequence: "The original left value would be lost before the right position could receive it."
  anchor:
    technique: "two-pointer symmetric byte swaps"
    performer: "buffer"
    action: "Buffer clips opposite letters, exchanges them, and advances the clips inward."
    apparatus: "a brass typesetting workshop with an eight-letter paper strip stressed pinned at both ends, two movable brass clips, and a writable file sleeve"
    expression: "copying the far letter over the near one would destroy data, but exchanging both end letters preserves all eight while the word reverses"
  witness: null
  data:
    representation: "a brass typesetting workshop with an eight-letter paper strip stressed pinned at both ends, two movable brass clips, and a writable file sleeve"
    input_sample: "file=\"stressed\""
    solution_target: "same file=\"desserts\""
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer clips opposite letters, exchanges them, and advances the clips inward. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Each pair of brass clips snaps onto opposite letters."
    - "The finished strip slides back into the same file sleeve."
  event_effects:
    - event: "Write back to the same file"
      evidence: "Buffer returns the reversed strip to its sleeve."
      effect: "Swap symmetric byte positions i and j while i<j, moving both inward, then write the reversed byte buffer back to the same file."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
