# Decode String — a physical invariant

Decode String uses Buffer as the scene owner. the inner 2[c] must expand before the outer 3[...] can repeat the combined 'acc' ribbon

```yaml
room:
  problem: "prep-stacks-queues-decode-string"
  id: "prep-stacks-queues-decode-string-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-decode-string"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-decode-string-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n+output)"
    space: "O(n+output)"
    friction_model: "At '[', stack the count and prefix; at ']', pop them and form prefix + repeated current substring, working from inner brackets outward."
  setting: "brass-clockwork-foundry-decode-string"
  setting_line: "a brass foundry print workshop with nested folding letter cylinders labeled 3[a2[c]], count and prefix shelves, and a paper ribbon press"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "folded paper creases"
    - "ink smears on c stamps"
    - "worn brass cylinder rims"
    - "lint on felt ribbon"
    - "tiny sprocket grease"
  learner_inference:
    problem_name_question: "What context must Buffer save when entering each nested bracket?"
    domain_question: "What context must Buffer save when entering each nested bracket?"
    physical_evidence: "a brass foundry print workshop with nested folding letter cylinders labeled 3[a2[c]], count and prefix shelves, and a paper ribbon press"
    reveal: "Decode String — paired count and prefix stacks"
  depth_layout:
    foreground: "The compressed ribbon 3[a2[c]] enters two nested brass cylinders."
    midground: "The inner c expands to cc; the surrounding a makes acc."
    background: "The outer cylinder prints accaccacc."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "num = num*10 + int(c-'0')"
        visible_proof: "Buffer turns the wheel to 3 before the first bracket."
        handoff: "The sample starts with outer count 3, then inner count 2."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "cntStack = append(cntStack, num); strStack = append(strStack, cur); num, cur = 0, \"\""
        visible_proof: "Buffer parks a on the prefix shelf while decoding c."
        handoff: "Before the inner '[', save count 2 and prefix a."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "k := cntStack[len(cntStack)-1]; prev := strStack[len(strStack)-1]; cur = prev + strings.Repeat(cur, k)"
        visible_proof: "Buffer pulls out accaccacc."
        handoff: "c→cc, a+cc→acc, three copies→accaccacc."
  causal_inference:
    visual_paradox: "the inner 2[c] must expand before the outer 3[...] can repeat the combined 'acc' ribbon"
    constraint_question: "What context must Buffer save when entering each nested bracket?"
    invariant_rule: "At '[', stack the count and prefix; at ']', pop them and form prefix + repeated current substring, working from inner brackets outward."
    code_mapping: "num = num*10 + int(c-'0'); cntStack = append(cntStack, num); strStack = append(strStack, cur); num, cur = 0, \"\"; k := cntStack[len(cntStack)-1]; prev := strStack[len(strStack)-1]; cur = prev + strings.Repeat(cur, k)"
    counterfactual:
      scenario: "What if Buffer repeated the outer bracket before decoding the inner one?"
      consequence: "The inner 2[c] would remain unresolved in each copy."
  anchor:
    technique: "paired count and prefix stacks"
    performer: "buffer"
    action: "Buffer saves a count and already-written prefix before opening each nested cylinder."
    apparatus: "a brass foundry print workshop with nested folding letter cylinders labeled 3[a2[c]], count and prefix shelves, and a paper ribbon press"
    expression: "the inner 2[c] must expand before the outer 3[...] can repeat the combined 'acc' ribbon"
  witness: null
  data:
    representation: "a brass foundry print workshop with nested folding letter cylinders labeled 3[a2[c]], count and prefix shelves, and a paper ribbon press"
    input_sample: "s=\"3[a2[c]]\""
    solution_target: "\"accaccacc\""
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer saves a count and already-written prefix before opening each nested cylinder. The earlier and final echoes remain frozen."
  sensory_tells:
    - "An inner cylinder snaps open with a paper crackle."
    - "The long final ribbon zips out of the press."
  event_effects:
    - event: "Expand inside-out"
      evidence: "Buffer pulls out accaccacc."
      effect: "At '[', stack the count and prefix; at ']', pop them and form prefix + repeated current substring, working from inner brackets outward."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
