# Read N Characters Given Read4 II — Call Multiple Times — the leftover library shuttle

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-read-n-characters-given-read4-ii-call-multiple-times
  id: read4-ii-depth-v3-2026-10-27
  source_room_id: prep-design-read-n-characters-given-read4-ii-call-multiple-times
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-read4-ii-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: "O(n) per call plus at most one extra read4"
    space: "O(1) persistent four-character buffer"
    friction_model: "one straight transfer per requested tile; the source gate opens only when the shuttle empties"
  setting: tile-weavers-gallery-library-checkout
  setting_line: "A family library checkout counter has a gated source shelf, one four-cubby shuttle, a previous basket and a new reader basket."
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What repeated-read problem lets the next reader receive tiles while the source shelf never opens again?"
    domain: "Which buffered-I/O state must survive across calls so unused read4 characters are not lost?"
    visible_evidence: "The same four-cubby shuttle holds unread tiles; Buffer transfers one leftover into the new cup while the source gate stays closed."
  depth_layout:
    foreground: "The previous basket already holds two tiles from a four-cubby shuttle; the library source gate is closed."
    midground: "One unread tile stays in that same shuttle as another leftover is in Buffer's hand."
    background: "Canonical Buffer hands the leftover to the next basket before opening the source gate again."
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "type Solution struct { buf4 [4]byte; i4, n4 int }"
        visible_proof: "The previous basket already holds two tiles from a four-cubby shuttle; the library source gate is closed."
        handoff: "Position and fill count persist after a call returns."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if s.i4 == s.n4 { s.n4 = read4(s.buf4[:]); s.i4 = 0; if s.n4 == 0 { break } }"
        visible_proof: "One unread tile stays in that same shuttle as another leftover is in Buffer's hand."
        handoff: "Only an emptied shuttle may consume the next source batch."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "buf[total] = s.buf4[s.i4]; s.i4++; total++"
        visible_proof: "Canonical Buffer hands the leftover to the next basket before opening the source gate again."
        handoff: "Each handoff advances the cursor and stops at the requested count or EOF."
  causal_inference:
    visual_paradox: "A new read produces tiles while the original shelf's locked gate never opened again."
    constraint_question: "Where did the next reader's first tile stay between the two requests?"
    invariant_rule: "Unused read4 characters persist in a four-character buffer with cursor i4 and filled count n4 across Read calls."
    code_mapping: "buf[total] = s.buf4[s.i4]; s.i4++; total++"
    counterfactual:
      scenario: "What if Buffer discarded the shuttle when the first reader stopped early?"
      consequence: "The next reader would skip leftover source characters and return the wrong sequence."
  anchor:
    technique: "persistent read4 carryover buffer"
    performer: buffer
    action: "Only one unread tile moves from the existing shuttle to the next basket."
    apparatus: "gated source shelf, one four-cubby shuttle with cursor pegs, previous and next reader baskets"
    expression: "quiet relief that no letter is lost"
  witness: null
  data:
    representation: "plain wooden tiles represent consecutive characters; the shuttle is the persistent four-byte buffer"
    input_sample: "file abcdefg; requests read(2), read(3), read(4)"
    solution_target: "ab, cde, fg"
  visible_motion: "Only one unread tile moves from the existing shuttle to the next basket."
  sensory_tells:
    - "brass source-gate latch holds a faint vibration ring"
    - "the tile edge scrapes a woven reader basket"
  event_effects:
    - event: "the first read stops before the shuttle is empty"
      evidence: "two of the first four tiles remain in its cubbies"
      effect: "the next call serves those leftovers before calling read4 again"
  trap: "At EOF after g in file abcdefg, read4 returns zero and Buffer returns only fg for the final request; Destiny offers nonexistent extra source tiles instead."
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
