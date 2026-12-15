# Add Spaces Around Parentheses — a physical invariant

Add Spaces Around Parentheses uses Buffer as the scene owner. the raw ribbon has a leading space and two adjacent inner spaces, yet the output has exactly one space around each bracket and between words

```yaml
room:
  problem: "prep-streams-io-add-spaces-around-parentheses-in"
  id: "prep-streams-io-spaces-around-parentheses-depth-v3-2026-10-27"
  source_room_id: "prep-streams-io-add-spaces-around-parentheses-in"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-streams-io-spaces-around-parentheses-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Write one space only when the previous output character is not a space, add bracket tokens with separators, then trim leading and trailing whitespace."
  setting: "tile-weavers-gallery-spaces-around-parentheses"
  setting_line: "a tile-weaver gallery with a letter ribbon x(a  b), a parenthesis separator press, and one-space felt spacers on an output rail"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "loose cotton ribbon fibers"
    - "brass die scuffs"
    - "chalk space ticks"
    - "felt spacer lint"
    - "tiny ink blots on letters"
  learner_inference:
    problem_name_question: "How can Buffer place bracket spaces without preserving duplicate ordinary spaces?"
    domain_question: "How can Buffer place bracket spaces without preserving duplicate ordinary spaces?"
    physical_evidence: "a tile-weaver gallery with a letter ribbon x(a  b), a parenthesis separator press, and one-space felt spacers on an output rail"
    reveal: "Add Spaces Around Parentheses — single-pass builder with previous-space state"
  depth_layout:
    foreground: "The source ribbon begins with a leading blank and has a double blank between a and b."
    midground: "The press adds one spacer around each parenthesis and collapses adjacent blanks."
    background: "The finished rail reads x ( a b )."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var out strings.Builder; prevSpace := true"
        visible_proof: "Buffer starts with no output spacer."
        handoff: "The exact input is a leading space followed by x(a  b)."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if ch == '(' || ch == ')' { if !prevSpace { out.WriteByte(' ') }; out.WriteByte(ch); out.WriteByte(' '); prevSpace = true } else if ch == ' ' { if !prevSpace { out.WriteByte(' ') }; prevSpace = true } else { out.WriteByte(ch); prevSpace = false }"
        visible_proof: "Buffer presses exactly one spacer by each bracket."
        handoff: "The second inner space is dropped; ')' adds one separator."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return strings.TrimSpace(out.String())"
        visible_proof: "Buffer cuts the trailing felt spacer."
        handoff: "Return x ( a b ) with nine characters."
  causal_inference:
    visual_paradox: "the raw ribbon has a leading space and two adjacent inner spaces, yet the output has exactly one space around each bracket and between words"
    constraint_question: "How can Buffer place bracket spaces without preserving duplicate ordinary spaces?"
    invariant_rule: "Write one ordinary space only when the previous output character is not an ordinary space, add bracket tokens with separators, then trim leading and trailing ordinary spaces while preserving other whitespace."
    code_mapping: "var out strings.Builder; prevSpace := true; if ch == '(' || ch == ')' { if !prevSpace { out.WriteByte(' ') }; out.WriteByte(ch); out.WriteByte(' '); prevSpace = true } else if ch == ' ' { if !prevSpace { out.WriteByte(' ') }; prevSpace = true } else { out.WriteByte(ch); prevSpace = false }; return strings.TrimSpace(out.String())"
    counterfactual:
      scenario: "What if Buffer replaced parentheses with padded strings without collapsing blanks?"
      consequence: "The original double space and leading space would remain."
  anchor:
    technique: "single-pass builder with previous-space state"
    performer: "buffer"
    action: "Buffer adds one felt spacer only when the output does not already end in one."
    apparatus: "a tile-weaver gallery with a letter ribbon x(a  b), a parenthesis separator press, and one-space felt spacers on an output rail"
    expression: "the raw ribbon has a leading space and two adjacent inner spaces, yet the output has exactly one space around each bracket and between words"
  witness: null
  data:
    representation: "a tile-weaver gallery with a letter ribbon x(a  b), a parenthesis separator press, and one-space felt spacers on an output rail"
    input_sample: "s=\" x(a  b)\""
    solution_target: "\"x ( a b )\""
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer adds one felt spacer only when the output does not already end in one. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The spacer die clicks once per needed gap."
    - "The trimmed ribbon rasps across the output rail."
  event_effects:
    - event: "Trim the ends"
      evidence: "Buffer cuts the trailing felt spacer."
      effect: "Write one ordinary space only when the previous output character is not an ordinary space, add bracket tokens with separators, then trim leading and trailing ordinary spaces while preserving other whitespace."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
