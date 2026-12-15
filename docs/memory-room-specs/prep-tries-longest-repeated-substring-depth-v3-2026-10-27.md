# Longest Repeated Substring — a physical invariant

Longest Repeated Substring uses Buffer as the scene owner. the same ana ribbon overlaps itself inside banana, yet two neighboring sorted suffixes expose that repetition without comparing every pair

```yaml
room:
  problem: "prep-tries-longest-repeated-substring"
  id: "prep-tries-longest-repeated-substring-depth-v3-2026-10-27"
  source_room_id: "prep-tries-longest-repeated-substring"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-tries-longest-repeated-substring-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n² log n)"
    space: "O(n)"
    friction_model: "Sort all suffixes, compare each adjacent pair's common prefix, and keep the longest; any repeated substring begins two suffixes that become neighbors within its shared-prefix group."
  setting: "tile-weavers-gallery-longest-repeated-substring"
  setting_line: "a tile-weaver gallery with six banana suffix ribbons hanging in alphabetical order and adjacent brass overlap calipers that find the shared three-letter prefix ana"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "banana-yellow thread fibers"
    - "brass overlap caliper scuffs"
    - "paper suffix-tag curls"
    - "felt rack lint"
    - "polished hardwood rail grain"
  learner_inference:
    problem_name_question: "Why do adjacent alphabetically sorted suffix ribbons reveal the longest repeated substring?"
    domain_question: "Why do adjacent alphabetically sorted suffix ribbons reveal the longest repeated substring?"
    physical_evidence: "a tile-weaver gallery with six banana suffix ribbons hanging in alphabetical order and adjacent brass overlap calipers that find the shared three-letter prefix ana"
    reveal: "Longest Repeated Substring — sorted suffixes and adjacent LCP"
  depth_layout:
    foreground: "Six suffix ribbons begin at positions 0 through 5: banana, anana, nana, ana, na, a."
    midground: "The sorted neighboring ana and anana ribbons align for a three-letter overlap."
    background: "The longest overlap ana appears at starts 1 and 3 and fills the target tray."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "n := len(str); suffixes := make([]string, n); for i := 0; i < n; i++ { suffixes[i] = str[i:] }"
        visible_proof: "Buffer cuts a ribbon at each starting position."
        handoff: "banana gives banana, anana, nana, ana, na, a."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "sort.Strings(suffixes); longest := \"\"; for i := 1; i < n; i++ { common := lcp(suffixes[i-1], suffixes[i]); if len(common) > len(longest) { longest = common } }"
        visible_proof: "Buffer aligns ana against anana."
        handoff: "Sorted order: a, ana, anana, banana, na, nana; ana/anana share ana."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return longest"
        visible_proof: "Buffer places ana in the final tray."
        handoff: "Return ana; it occurs starting at indices 1 and 3."
  causal_inference:
    visual_paradox: "the same ana ribbon overlaps itself inside banana, yet two neighboring sorted suffixes expose that repetition without comparing every pair"
    constraint_question: "Why do adjacent alphabetically sorted suffix ribbons reveal the longest repeated substring?"
    invariant_rule: "Sort all suffixes, compare each adjacent pair's common prefix, and keep the longest; any repeated substring begins two suffixes that become neighbors within its shared-prefix group."
    code_mapping: "common := lcp(suffixes[i-1], suffixes[i]); if len(common) > len(longest) { longest = common }"
    counterfactual:
      scenario: "What if Buffer compared only suffixes in original position order?"
      consequence: "The longest shared prefix might be between distant starts and be missed."
  anchor:
    technique: "sorted suffixes and adjacent LCP"
    performer: "buffer"
    action: "Buffer sorts suffix ribbons and measures overlap only between neighboring ribbons."
    apparatus: "a tile-weaver gallery with six banana suffix ribbons hanging in alphabetical order and adjacent brass overlap calipers that find the shared three-letter prefix ana"
    expression: "the same ana ribbon overlaps itself inside banana, yet two neighboring sorted suffixes expose that repetition without comparing every pair"
  witness: null
  data:
    representation: "a tile-weaver gallery with six banana suffix ribbons hanging in alphabetical order and adjacent brass overlap calipers that find the shared three-letter prefix ana"
    input_sample: "str=\"banana\""
    solution_target: "\"ana\""
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer sorts suffix ribbons and measures overlap only between neighboring ribbons. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Sorted ribbons swish into adjacent slots."
    - "The overlap caliper clicks at the third matching letter."
  event_effects:
    - event: "Retain the longest overlap"
      evidence: "Buffer places ana in the final tray."
      effect: "Sort all suffixes, compare each adjacent pair's common prefix, and keep the longest; any repeated substring begins two suffixes that become neighbors within its shared-prefix group."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
