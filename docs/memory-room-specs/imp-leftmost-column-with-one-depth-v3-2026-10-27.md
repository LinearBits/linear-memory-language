# Leftmost Column with at Least a One — a physical invariant

Leftmost Column with at Least a One uses Tya as the scene owner. Tya starts at the far upper-right light and finds the earliest lit column by walking only left on light and down on dark.

```yaml
room:
  problem: "imp-55-leftmost-column-with-at-least-a-one"
  id: "imp-leftmost-column-with-one-depth-v3-2026-10-27"
  source_room_id: "imp-55-leftmost-column-with-at-least-a-one"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-leftmost-column-with-one-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(rows+cols)"
    space: "O(1)"
    friction_model: "From the top-right, a 1 may improve the leftmost answer and moves left; a 0 proves every lamp to its left in that row is 0, so move down."
  setting: "sunlit-pantry-binary-light-panel-staircase"
  setting_line: "a sunlit pantry wall with a 3×4 binary lamp panel, each row's dark lamps before lit lamps, and a top-right staircase caliper"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frosted lamp glass specks"
    - "brass grid screws"
    - "chalk row and column marks"
    - "pine panel frame grain"
    - "sunlit dust on the staircase rail"
  learner_inference:
    problem_name_question: "Why can Tya ignore an entire row or column after inspecting one lamp?"
    domain_question: "Why can Tya ignore an entire row or column after inspecting one lamp?"
    physical_evidence: "a sunlit pantry wall with a 3×4 binary lamp panel, each row's dark lamps before lit lamps, and a top-right staircase caliper"
    reveal: "Leftmost Column with at Least a One — Matrix Search"
  depth_layout:
    foreground: "Tya starts at the upper-right lamp of a row-sorted 3×4 panel."
    midground: "She walks left on 1 and down on 0 without opening discarded cells."
    background: "The final leftmost lit column is one."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "rows,cols:=binaryMatrix.Dimensions(); r,c:=0,cols-1; answer:=-1"
        visible_proof: "Tya places the marker on the upper-right lamp."
        handoff: "The sample rows are 0001, 0011, 0111."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for r<rows&&c>=0 { if binaryMatrix.Get(r,c)==1 { answer=c; c-- } else { r++ } }"
        visible_proof: "Tya traces a left-and-down path over the lamp panel."
        handoff: "The staircase reaches column one in the third row."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return answer"
        visible_proof: "Tya points to the earliest column containing a lit lamp."
        handoff: "The sample returns column one; an all-zero panel returns -1."
  causal_inference:
    visual_paradox: "Tya starts at the far upper-right light and finds the earliest lit column by walking only left on light and down on dark"
    constraint_question: "Why can Tya ignore an entire row or column after inspecting one lamp?"
    invariant_rule: "From the top-right, a 1 may improve the leftmost answer and moves left; a 0 proves every lamp to its left in that row is 0, so move down."
    code_mapping: "if Get(r,c)==1 { answer=c; c-- } else { r++ }"
    counterfactual:
      scenario: "What if Tya moved left after seeing a zero?"
      consequence: "She would waste checks on cells guaranteed to be zero in that sorted row."
  anchor:
    technique: "top-right staircase elimination"
    performer: "tya"
    action: "Tya steps left from a lit lamp and down from a dark lamp."
    apparatus: "a sunlit pantry wall with a 3×4 binary lamp panel, each row's dark lamps before lit lamps, and a top-right staircase caliper"
    expression: "Tya starts at the far upper-right light and finds the earliest lit column by walking only left on light and down on dark"
  witness: null
  data:
    representation: "a sunlit pantry wall with a 3×4 binary lamp panel, each row's dark lamps before lit lamps, and a top-right staircase caliper"
    input_sample: "matrix=[[0,0,0,1],[0,0,1,1],[0,1,1,1]]"
    solution_target: "1"
  visible_motion: "Only the middle Tya echo performs the active step: Tya steps left from a lit lamp and down from a dark lamp. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A lit lamp makes the caliper tick left."
    - "A dark lamp sends a soft footstep down the next row."
  event_effects:
    - event: "Return earliest lit column"
      evidence: "Tya points to the earliest column containing a lit lamp."
      effect: "If no 1 was encountered, answer remains -1."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
