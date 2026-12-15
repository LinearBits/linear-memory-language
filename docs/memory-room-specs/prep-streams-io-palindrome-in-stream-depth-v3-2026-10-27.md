# Palindrome in a Stream — a physical invariant

Palindrome in a Stream uses Buffer as the scene owner. letters arrive only from one end, but the final test must compare both ends of the complete seven-letter word

```yaml
room:
  problem: "prep-streams-io-check-palindrome-in-stream"
  id: "prep-streams-io-palindrome-in-stream-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-check-palindrome-in-stream"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-palindrome-in-stream-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Buffer the arriving letters, then compare mirrored positions from both ends, moving inward until they meet or differ."
  setting: "tile-weavers-gallery-palindrome-in-stream"
  setting_line: "a tile-weaver gallery with seven letter tiles arriving on a narrow belt, a felt buffer rack, and two brass fingertips that meet at the center e"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "felt rack lint"
    - "letter tile edge chips"
    - "brass pointer fingerprints"
    - "belt canvas weave"
    - "chalk mirror ticks"
  learner_inference:
    problem_name_question: "What must Buffer retain from a one-way stream to verify a palindrome after arrival ends?"
    domain_question: "What must Buffer retain from a one-way stream to verify a palindrome after arrival ends?"
    physical_evidence: "a tile-weaver gallery with seven letter tiles arriving on a narrow belt, a felt buffer rack, and two brass fingertips that meet at the center e"
    reveal: "Palindrome in a Stream — buffer stream then two-pointer mirror check"
  depth_layout:
    foreground: "Seven tiles arrive one at a time and form racecar on the rack."
    midground: "The outer r and r, a and a, c and c pair off."
    background: "Both pointers meet at center e without mismatch; tiny Destiny opens a side hatch for the distinct c/x mismatch exit."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "ps.characters = append(ps.characters, ch)"
        visible_proof: "Buffer fills seven felt slots in arrival order."
        handoff: "Seven calls buffer r,a,c,e,c,a,r."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for left, right := 0, len(ps.characters)-1; left < right; left, right = left+1, right-1 { if ps.characters[left] != ps.characters[right] { return false } }"
        visible_proof: "Buffer moves the paired pointers inward."
        handoff: "Check indices 0/6 r=r, 1/5 a=a, 2/4 c=c."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return true"
        visible_proof: "Buffer holds both pointers at the center tile."
        handoff: "Pointers meet at e; return true."
  causal_inference:
    visual_paradox: "letters arrive only from one end, but the final test must compare both ends of the complete seven-letter word"
    constraint_question: "What must Buffer retain from a one-way stream to verify a palindrome after arrival ends?"
    invariant_rule: "Buffer the arriving letters, then compare mirrored positions from both ends, moving inward until they meet or differ."
    code_mapping: "ps.characters = append(ps.characters, ch); for left, right := 0, len(ps.characters)-1; left < right; left, right = left+1, right-1 { if ps.characters[left] != ps.characters[right] { return false } }; return true"
    counterfactual:
      scenario: "What if Buffer checked the word before the final letters arrived?"
      consequence: "An incomplete prefix could be non-palindromic even when the full stream is racecar."
  anchor:
    technique: "buffer stream then two-pointer mirror check"
    performer: "buffer"
    action: "Buffer catches letters on the rack and walks two pointers inward after the stream ends."
    apparatus: "a tile-weaver gallery with seven letter tiles arriving on a narrow belt, a felt buffer rack, and two brass fingertips that meet at the center e"
    expression: "letters arrive only from one end, but the final test must compare both ends of the complete seven-letter word"
  witness: null
  data:
    representation: "a tile-weaver gallery with seven letter tiles arriving on a narrow belt, a felt buffer rack, and two brass fingertips that meet at the center e"
    input_sample: "stream=r,a,c,e,c,a,r"
    solution_target: "true"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer catches letters on the rack and walks two pointers inward after the stream ends. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Each arriving letter taps into its slot."
    - "The two brass pointers click together at the middle tile."
  event_effects:
    - event: "Return after meeting"
      evidence: "Buffer holds both pointers at the center tile."
      effect: "Buffer the arriving letters, then compare mirrored positions from both ends, moving inward until they meet or differ."
  trap: "If any mirrored letters differ, Buffer returns false immediately; Destiny's small side hatch shows c ≠ x → false without changing the racecar → true sample."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
