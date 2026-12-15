# Count Words in File — a physical invariant

Count Words in File uses Buffer as the scene owner. spaces, tabs, and newlines all separate words, while a trailing blank makes no new word

```yaml
room:
  problem: "prep-streams-io-count-words-in-file"
  id: "prep-streams-io-count-words-in-file-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-count-words-in-file"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-count-words-in-file-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Scan whitespace-delimited tokens and increment only when ScanWords yields an actual word."
  setting: "brass-clockwork-foundry-count-words-in-file"
  setting_line: "a brass typesetting workshop with a paper tape reading hi, tab, cat, newline, dog, trailing space, and a three-click word counter"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "typewriter ribbon smudges"
    - "paper tape perforations"
    - "brass counter scratches"
    - "felt tape roller fuzz"
    - "inked tab and newline glyphs"
  learner_inference:
    problem_name_question: "How can Buffer count words without assuming every separator is an ordinary space?"
    domain_question: "How can Buffer count words without assuming every separator is an ordinary space?"
    physical_evidence: "a brass typesetting workshop with a paper tape reading hi, tab, cat, newline, dog, trailing space, and a three-click word counter"
    reveal: "Count Words in File — streaming whitespace token scanner"
  depth_layout:
    foreground: "The tape visibly separates hi, cat, dog with a space, tab, and newline."
    midground: "The scanner emits hi, then cat, then dog; blank gaps do not click."
    background: "The trailing blank passes through and the counter remains 3; tiny Destiny holds a separate scanner-error exit card."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "f, err := os.Open(path); if err != nil { return 0, err }; defer f.Close(); scanner := bufio.NewScanner(f); scanner.Split(bufio.ScanWords)"
        visible_proof: "Buffer feeds the mixed-whitespace tape."
        handoff: "The 13-byte sample contains hi, tab, cat, newline, dog, trailing space."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "count := 0; for scanner.Scan() { count++ }"
        visible_proof: "Buffer clicks for each printed word tile."
        handoff: "Scanner yields hi, cat, dog: counts 1,2,3."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return count, scanner.Err()"
        visible_proof: "Buffer reads 3 after the trailing blank."
        handoff: "Return 3 with no scanner error."
  causal_inference:
    visual_paradox: "spaces, tabs, and newlines all separate words, while a trailing blank makes no new word"
    constraint_question: "How can Buffer count words without assuming every separator is an ordinary space?"
    invariant_rule: "Scan whitespace-delimited tokens and increment only when ScanWords yields an actual word."
    code_mapping: "f, err := os.Open(path); if err != nil { return 0, err }; defer f.Close(); scanner := bufio.NewScanner(f); scanner.Split(bufio.ScanWords); count := 0; for scanner.Scan() { count++ }; return count, scanner.Err()"
    counterfactual:
      scenario: "What if Buffer counted blanks and added one?"
      consequence: "Mixed whitespace and trailing spaces would overcount."
  anchor:
    technique: "streaming whitespace token scanner"
    performer: "buffer"
    action: "Buffer advances a paper tape through a word scanner and clicks once for each emitted token."
    apparatus: "a brass typesetting workshop with a paper tape reading hi, tab, cat, newline, dog, trailing space, and a three-click word counter"
    expression: "spaces, tabs, and newlines all separate words, while a trailing blank makes no new word"
  witness: null
  data:
    representation: "a brass typesetting workshop with a paper tape reading hi, tab, cat, newline, dog, trailing space, and a three-click word counter"
    input_sample: "words.txt=\"hi \\tcat\\n dog \""
    solution_target: "3"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer advances a paper tape through a word scanner and clicks once for each emitted token. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The counter clicks once when each word clears the scanner."
    - "The trailing blank slips through silently."
  event_effects:
    - event: "Ignore trailing separators"
      evidence: "Buffer reads 3 after the trailing blank."
      effect: "Scan whitespace-delimited tokens and increment only when ScanWords yields an actual word."
  trap: "A tiny brass hatch holds Destiny with scan error → 0,err for the real scan.Err() early return; the clean hi/cat/dog sample still returns 3,nil."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
