# Find Single Number — a physical invariant in the Math wing

The learner watches dex act in lost-and-found counter with numbered coat tokens, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-find-single-number
  id: math-find-single-number-depth-v3-2026-10-27
  source_room_id: prep-math-find-single-number
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-find-single-number-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: XOR every value; equal tokens cancel because v^v=0, leaving the
      one unpaired value.
  setting: lost-and-found counter with numbered coat tokens
  setting_line: lost-and-found counter with numbered coat tokens
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which token survives after identical pairs disappear?
    domain_question: Which token survives after identical pairs disappear?
    physical_evidence: Five tokens contain two perfect pairs but one token stays in Dex’s palm.
    reveal: Find Single Number — XOR duplicate cancellation
  depth_layout:
    foreground: nums=[4,1,2,1,2] → 4
    midground: Dex loops twine around matching tokens and holds the unpaired 4.
    background: Five tokens contain two perfect pairs but one token stays in Dex’s palm.
  code_stages:
    - zone: foreground
      code_mapping: acc:=0
      visible_proof: nums=[4,1,2,1,2] → 4. The complete sample remains visible.
      handoff: Five tokens contain two perfect pairs but one token stays in Dex’s palm.
    - zone: midground
      code_mapping: for _,v:=range nums { acc ^= v }
      visible_proof: Pair the two 1 tokens and the two 2 tokens. XOR trace
        0^4=4,^1=5,^2=7,^1=6,^2=4.
      handoff: XOR every value; equal tokens cancel because v^v=0, leaving the one
        unpaired value.
    - zone: background
      code_mapping: return acc
      visible_proof: Only token 4 remains.
      handoff: Pair the two 1 tokens and the two 2 tokens. XOR trace
        0^4=4,^1=5,^2=7,^1=6,^2=4.
  causal_inference:
    visual_paradox: Five tokens contain two perfect pairs but one token stays in Dex’s palm.
    constraint_question: Which token survives after identical pairs disappear?
    invariant_rule: XOR every value; equal tokens cancel because v^v=0, leaving the
      one unpaired value.
    code_mapping: for _,v:=range nums { acc ^= v }; return acc
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting just the distinct labels would miss which label occurs once.
  anchor:
    technique: XOR duplicate cancellation
    performer: dex
    action: Dex loops twine around matching tokens and holds the unpaired 4.
    apparatus: lost-and-found counter with numbered coat tokens
    expression: Five tokens contain two perfect pairs but one token stays in Dex’s palm.
  witness: null
  data:
    representation: lost-and-found counter with numbered coat tokens
    input_sample: nums=[4,1,2,1,2]
    worked_trace: Pair the two 1 tokens and the two 2 tokens. XOR trace
      0^4=4,^1=5,^2=7,^1=6,^2=4.
    solution_target: "4"
  visible_motion: Dex loops twine around matching tokens and holds the unpaired 4.
  sensory_tells:
    - Twine rasps around a token pair.
    - The lone wooden token taps Dex’s palm.
  texture_details:
    - twine fiber
    - varnish chip
    - brass hook scuff
    - wool coat lint
    - paper claim slip edge
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
