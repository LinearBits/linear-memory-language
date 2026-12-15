# prep-strings-longest-substring-with-unique — 2nd solution (Duplicate-shrinking set)

This published room uses the [1st solution room](strings-longest-substring-unique-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: longest-substring
  id: arrays-longest-substring-solution-2-v3-2026-10-28
  source_room_id: strings-longest-substring-unique-depth-v3-2026-10-27
  source_problem_id: prep-strings-longest-substring-with-unique
  source_solution_approach_id: duplicate-shrinking-set
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-longest-substring-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n)"
    space: "O(min(n, alphabet size))"
    friction_model: "Each letter enters the framed rail once and leaves at most once; the set holds only distinct active letters."
  palace_wing: The Tile Weaver’s Gallery
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How wide can the active segment remain without repeating a letter?
    domain_question: "Which variable-window method ejects old letters until a repeated letter can enter?"
    physical_evidence: A repeated letter blocks the front gate until older tiles leave from the far end.
    reveal: prep-strings-longest-substring-with-unique — Duplicate-shrinking set
  depth_layout:
    foreground: Every tile under the frame owns one matching cubby in a set.
    midground: The repeated tile stays outside while the left gate ejects old tiles.
    background: The new tile enters only after uniqueness returns.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Keep a unique window
        code_mapping: window:=make(map[byte]bool); left,best:=0,0; for right:=0; right<len(s); right++ {
        visible_proof: Every tile under the frame owns one matching cubby in a set.
        handoff: "The set contains exactly the current duplicate-free frame, so an arriving repeat is blocked."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Shrink on a repeat
        code_mapping: for window[s[right]] { delete(window,s[left]); left++ }
        visible_proof: The repeated tile stays outside while the left gate ejects old tiles.
        handoff: "On the second a in abcabcbb, removing the old a advances left to 1 and restores uniqueness."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Admit and measure
        code_mapping: window[s[right]]=true; length:=right-left+1; if length>best { best=length } }; return best
        visible_proof: The new tile enters only after uniqueness returns.
        handoff: "Admit the new a; the bca frame has length three, so best remains 3."
  causal_inference:
    visual_paradox: A repeated letter blocks the front gate until older tiles leave from the far end.
    constraint_question: "Why must the repeated letter wait outside while the left bumper retires old tiles?"
    invariant_rule: Keep only unique symbols in a set; on a repeat, remove from the left until that symbol is absent, then extend right.
    code_mapping: for window[s[right]] { delete(window,s[left]); left++ }
    counterfactual:
      scenario: Admit the repeated letter before removing its old copy.
      consequence: The measured window contains a duplicate and can overstate the valid length.
  anchor:
    technique: Duplicate-shrinking set
    performer: buffer
    action: The performer removes leftmost letter tiles until the repeated tile can enter a unique window.
    apparatus: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
    expression: A repeated letter blocks the front gate until older tiles leave from the far end.
  witness: null
  data:
    representation: the tile weaver’s gallery with a cedar letter rail and two brass window bumpers
    input_sample: s="abcabcbb"
    solution_target: 3; BCA is one longest unique window
  worked_trace:
    input: s="abcabcbb"
    three_stages:
      - "Before right=3, frame abc and set {a,b,c} have best=3."
      - "The arriving a waits; the old a leaves and left advances to 1."
      - "The frame bca is valid at length 3; the final answer remains 3."
    expected_result: 3; BCA is one longest unique window
  visible_motion: Buffer slides the left brass bumper one slot past the old A while the arriving A waits outside the frame.
  sensory_tells:
    - The left brass bumper slides with one rail scrape.
    - Its felt pad taps the retired A position.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
