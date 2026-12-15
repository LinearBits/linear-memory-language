# Clean Directories Recursively — a physical invariant

Clean Directories Recursively uses Buffer as the scene owner. a is initially nonempty because it contains b, but becomes empty only after its child b is removed

```yaml
room:
  problem: "prep-streams-io-clean-directories-recursively"
  id: "prep-streams-io-clean-directories-recursively-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-clean-directories-recursively"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-clean-directories-recursively-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(h)"
    friction_model: "Traverse directories in postorder, remove empty child directories, then re-read the parent and remove it only if now empty."
  setting: "brass-clockwork-foundry-clean-directories-recursively"
  setting_line: "a brass foundry filing cabinet shaped as a directory tree: r holds a/b empty, c/note.txt nonempty, and d empty, with removable empty drawer shells"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "paper file-tab frays"
    - "drawer brass latch wear"
    - "wood cabinet grain"
    - "dust in empty drawers"
    - "ink on note.txt label"
  learner_inference:
    problem_name_question: "Why must Buffer clean children before deciding whether to remove a parent drawer?"
    domain_question: "Why must Buffer clean children before deciding whether to remove a parent drawer?"
    physical_evidence: "a brass foundry filing cabinet shaped as a directory tree: r holds a/b empty, c/note.txt nonempty, and d empty, with removable empty drawer shells"
    reveal: "Clean Directories Recursively — postorder recursive empty-directory cleanup"
  depth_layout:
    foreground: "The filing tree shows empty b and d, while c holds note.txt."
    midground: "Buffer removes b; a now has no contents and can be removed."
    background: "The cabinet retains r and c with note.txt; d is gone."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "entries, err := os.ReadDir(root); if err != nil { return err }; for _, e := range entries { if e.IsDir() { sub := filepath.Join(root, e.Name()); if err := cleanDirectoriesRecursively(sub); err != nil { return err } } }"
        visible_proof: "Buffer opens b before deciding about a."
        handoff: "r has child folders a,c,d; a has b; c has note.txt."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "remaining, err := os.ReadDir(root); if err != nil { return err }; if len(remaining) == 0 { return os.Remove(root) }"
        visible_proof: "Buffer removes b and then slides out a."
        handoff: "Remove b; re-read a as empty; remove a; remove d."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return nil"
        visible_proof: "Buffer leaves c and r intact beside the note."
        handoff: "Remaining paths are r/, r/c/, r/c/note.txt."
  causal_inference:
    visual_paradox: "a is initially nonempty because it contains b, but becomes empty only after its child b is removed"
    constraint_question: "Why must Buffer clean children before deciding whether to remove a parent drawer?"
    invariant_rule: "Traverse directories in postorder, remove empty child directories, then re-read the parent and remove it only if now empty."
    code_mapping: "entries, err := os.ReadDir(root); if err != nil { return err }; for _, e := range entries { if e.IsDir() { sub := filepath.Join(root, e.Name()); if err := cleanDirectoriesRecursively(sub); err != nil { return err } } }; remaining, err := os.ReadDir(root); if err != nil { return err }; if len(remaining) == 0 { return os.Remove(root) }; return nil"
    counterfactual:
      scenario: "What if Buffer tested a before cleaning b?"
      consequence: "a would look nonempty and remain behind even after b was removed."
  anchor:
    technique: "postorder recursive empty-directory cleanup"
    performer: "buffer"
    action: "Buffer empties a child drawer before testing its parent drawer again."
    apparatus: "a brass foundry filing cabinet shaped as a directory tree: r holds a/b empty, c/note.txt nonempty, and d empty, with removable empty drawer shells"
    expression: "a is initially nonempty because it contains b, but becomes empty only after its child b is removed"
  witness: null
  data:
    representation: "a brass foundry filing cabinet shaped as a directory tree: r holds a/b empty, c/note.txt nonempty, and d empty, with removable empty drawer shells"
    input_sample: "r/{a/{b/},c/{note.txt},d/}"
    solution_target: "remaining r/, r/c/, r/c/note.txt"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer empties a child drawer before testing its parent drawer again. The earlier and final echoes remain frozen."
  sensory_tells:
    - "An empty drawer slides out with a dry wooden scrape."
    - "The retained note.txt rattles softly in its surviving drawer."
  event_effects:
    - event: "Keep nonempty ancestors"
      evidence: "Buffer leaves c and r intact beside the note."
      effect: "Traverse directories in postorder, remove empty child directories, then re-read the parent and remove it only if now empty."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
