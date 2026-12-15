# Find Files Larger Than 5 MiB — a physical invariant

Find Files Larger Than 5 MiB uses Buffer as the scene owner. the note file weighing exactly 5 MiB sits on the threshold but must stay out; only strictly heavier files pass

```yaml
room:
  problem: "prep-streams-io-find-files-size-larger-than-5m"
  id: "prep-streams-io-files-larger-than-5m-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-find-files-size-larger-than-5m"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-files-larger-than-5m-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(n)"
    friction_model: "Visit every file under the root, keep regular files with byte size strictly greater than 5*1024*1024, then sort their full paths."
  setting: "brass-clockwork-foundry-files-larger-than-5m"
  setting_line: "a brass foundry archive with root /r and paper file boxes cat.jpg 3 MiB, music/song.wav 7 MiB, music.zip 9 MiB, notes.txt 5 MiB, video.mp4 12 MiB, plus a strict five-MiB balance scale"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "archive box paper fibers"
    - "brass scale scratches"
    - "inked folder tabs"
    - "dust in shelf corners"
    - "worn threshold marker"
  learner_inference:
    problem_name_question: "Which paths should Buffer retain when recursively walking a directory and sorting the matches?"
    domain_question: "Which paths should Buffer retain when recursively walking a directory and sorting the matches?"
    physical_evidence: "a brass foundry archive with root /r and paper file boxes cat.jpg 3 MiB, music/song.wav 7 MiB, music.zip 9 MiB, notes.txt 5 MiB, video.mp4 12 MiB, plus a strict five-MiB balance scale"
    reveal: "Find Files Larger Than 5 MiB — recursive file walk, strict size filter, sorted output"
  depth_layout:
    foreground: "The root and music folder display all five file boxes with printed sizes."
    midground: "The scale rejects 3 and exactly 5 MiB, while 7,9,12 pass."
    background: "Three path cards read /r/music.zip, /r/music/song.wav, /r/video.mp4."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "const limit = 5 * 1024 * 1024; matches := []string{}"
        visible_proof: "Buffer opens the music folder to reach song.wav."
        handoff: "The root has cat.jpg, music/, music.zip, notes.txt, video.mp4."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "err := filepath.Walk(root, func(path string, info os.FileInfo, err error) error { if err != nil { return err }; if info.IsDir() { return nil }; if info.Size() > limit { matches = append(matches, path) }; return nil })"
        visible_proof: "Buffer lets notes.txt balance at the line without retaining it."
        handoff: "Keep 7,9,12; reject 3 and 5."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "sort.Strings(matches); return matches, err"
        visible_proof: "Buffer files the three surviving paths."
        handoff: "The order is music.zip, music/song.wav, video.mp4."
  causal_inference:
    visual_paradox: "the note file weighing exactly 5 MiB sits on the threshold but must stay out; only strictly heavier files pass"
    constraint_question: "Which paths should Buffer retain when recursively walking a directory and sorting the matches?"
    invariant_rule: "Visit every file under the root, keep regular files with byte size strictly greater than 5*1024*1024, then sort their full paths."
    code_mapping: "const limit = 5 * 1024 * 1024; matches := []string{}; err := filepath.Walk(root, func(path string, info os.FileInfo, err error) error { if err != nil { return err }; if info.IsDir() { return nil }; if info.Size() > limit { matches = append(matches, path) }; return nil }); sort.Strings(matches); return matches, err"
    counterfactual:
      scenario: "What if Buffer used >= instead of > at the threshold?"
      consequence: "notes.txt at exactly 5 MiB would incorrectly appear."
  anchor:
    technique: "recursive file walk, strict size filter, sorted output"
    performer: "buffer"
    action: "Buffer weighs each file against a strict five-MiB limit and files passing paths alphabetically."
    apparatus: "a brass foundry archive with root /r and paper file boxes cat.jpg 3 MiB, music/song.wav 7 MiB, music.zip 9 MiB, notes.txt 5 MiB, video.mp4 12 MiB, plus a strict five-MiB balance scale"
    expression: "the note file weighing exactly 5 MiB sits on the threshold but must stay out; only strictly heavier files pass"
  witness: null
  data:
    representation: "a brass foundry archive with root /r and paper file boxes cat.jpg 3 MiB, music/song.wav 7 MiB, music.zip 9 MiB, notes.txt 5 MiB, video.mp4 12 MiB, plus a strict five-MiB balance scale"
    input_sample: "/r: cat.jpg=3MiB, music/song.wav=7MiB, music.zip=9MiB, notes.txt=5MiB, video.mp4=12MiB"
    solution_target: "[/r/music.zip,/r/music/song.wav,/r/video.mp4]"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer weighs each file against a strict five-MiB limit and files passing paths alphabetically. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A heavy file box tips the balance scale with a muted clunk."
    - "Three retained path cards rustle into sorted order."
  event_effects:
    - event: "Sort full paths"
      evidence: "Buffer files the three surviving paths."
      effect: "Visit every file under the root, keep regular files with byte size strictly greater than 5*1024*1024, then sort their full paths."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
