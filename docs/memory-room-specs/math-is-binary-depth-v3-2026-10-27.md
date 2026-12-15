# Is Binary (Power of Two) — a physical invariant in the Math wing

The learner watches bruno act in family piggy bank coin table, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-is-binary
  id: math-is-binary-depth-v3-2026-10-27
  source_room_id: prep-math-is-binary
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-is-binary-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: A positive integer is a power of two exactly when n&(n-1)==0.
  setting: family piggy bank coin table
  setting_line: family piggy bank coin table
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can Bruno make this pile by repeatedly doubling a single coin?
    domain_question: Can Bruno make this pile by repeatedly doubling a single coin?
    physical_evidence: One coin pile doubles cleanly to eight, while twelve has two
      set bits and cannot arise from doubling one.
    reveal: Is Binary (Power of Two) — One set bit is a power of two
  depth_layout:
    foreground: Doubling coin piles 1,2,4,8; a split 8+4 pile; and an empty 0 cup.
    midground: Bruno presses the AND switch for eight and its lone lit bit disappears.
    background: One coin pile doubles cleanly to eight, while twelve has two set
      bits and cannot arise from doubling one.
  code_stages:
    - zone: foreground
      code_mapping: n:=8
      visible_proof: n=8 → true; n=12 → false; n=0 → false. All three physical cases
        remain visible.
      handoff: One coin pile doubles cleanly to eight, while twelve has two set bits
        and cannot arise from doubling one.
    - zone: midground
      code_mapping: oneBit := (n & (n-1)) == 0
      visible_proof: 8 is 1000 and 7 is 0111, so 8&7=0; 12 is 1100 and 11 is 1011, so
        12&11=1000; zero fails n>0.
      handoff: A positive integer is a power of two exactly when n&(n-1)==0.
    - zone: background
      code_mapping: return n > 0 && (n&(n-1)) == 0
      visible_proof: Eight passes; twelve and zero fail.
      handoff: 8 is 1000 and 7 is 0111, so 8&7=0; 12 is 1100 and 11 is 1011, so
        12&11=1000; zero fails n>0.
  causal_inference:
    visual_paradox: One coin pile doubles cleanly to eight, while twelve has two set
      bits and cannot arise from doubling one.
    constraint_question: Can Bruno make this pile by repeatedly doubling a single coin?
    invariant_rule: A positive integer is a power of two exactly when n&(n-1)==0.
    code_mapping: return n > 0 && (n&(n-1)) == 0
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Without n>0, zero would incorrectly pass because 0&-1 is zero.
  anchor:
    technique: One set bit is a power of two
    performer: bruno
    action: Bruno presses the AND switch for eight and its lone lit bit disappears.
    apparatus: family piggy bank coin table
    expression: One coin pile doubles cleanly to eight, while twelve has two set
      bits and cannot arise from doubling one.
  witness: null
  data:
    representation: family piggy bank coin table
    input_sample: n=8 → true; n=12 → false; n=0 → false
    worked_trace: 8 is 1000 and 7 is 0111, so 8&7=0; 12 is 1100 and 11 is 1011, so
      12&11=1000; zero fails n>0.
    solution_target: true for 8
  visible_motion: Bruno presses the AND switch for eight and its lone lit bit disappears.
  sensory_tells:
    - Coins rattle inside the bank.
    - The brass switch clicks its one lamp dark.
  texture_details:
    - coin rim nick
    - piggy-bank glaze
    - felt mat lint
    - brass switch scratch
    - paper tag crease
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
