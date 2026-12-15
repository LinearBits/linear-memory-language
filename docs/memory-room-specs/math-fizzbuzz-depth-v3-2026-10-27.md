# FizzBuzz — a physical invariant in the Math wing

The learner watches bruno act in children’s counting-stone circle, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-fizzbuzz
  id: math-fizzbuzz-depth-v3-2026-10-27
  source_room_id: prep-math-fizzbuzz
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-fizzbuzz-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Test divisibility by 15 before 3 or 5, then use the single
      factors, then print the number.
  setting: children’s counting-stone circle
  setting_line: children’s counting-stone circle
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which stamp must Bruno place on the stone with both ribbons?
    domain_question: Which stamp must Bruno place on the stone with both ribbons?
    physical_evidence: Stone 15 wears both Fizz and Buzz ribbons but receives one
      combined FizzBuzz tag.
    reveal: FizzBuzz — Check combined divisibility first
  depth_layout:
    foreground: Fifteen numbered stones; yellow ribbons mark 3,6,9,12, pink ribbons
      mark 5,10, and both ribbons mark 15.
    midground: Bruno stamps FizzBuzz on stone 15 where both ribbons meet.
    background: The children see one combined tag where two single rules would
      otherwise compete.
  code_stages:
    - zone: foreground
      code_mapping: out := make([]string, n)
      visible_proof: n=15 →
        ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"].
        The complete sample remains visible.
      handoff: Stone 15 carries both ribbons, so the combined rule must win before
        either single rule.
    - zone: midground
      code_mapping: >-
        for i := 1; i <= n; i++ { switch { case i%15 == 0:
        out[i-1] = "FizzBuzz"; case i%3 == 0: out[i-1] = "Fizz";
        case i%5 == 0: out[i-1] = "Buzz"; default:
        out[i-1] = strconv.Itoa(i) } }
      visible_proof: Stones 3,6,9,12 say Fizz; 5,10 say Buzz; 15 is divisible by both
        and says FizzBuzz.
      handoff: Test divisibility by 15 before 3 or 5, then use the single factors,
        then print the number.
    - zone: background
      code_mapping: return out
      visible_proof: Stone 15 receives one FizzBuzz tag over both colored ribbons.
      handoff: Stones 3,6,9,12 say Fizz; 5,10 say Buzz; 15 is divisible by both and
        says FizzBuzz.
  causal_inference:
    visual_paradox: Stone 15 wears both Fizz and Buzz ribbons but receives one
      combined FizzBuzz tag.
    constraint_question: Which stamp rule must Bruno apply before either single rule?
    invariant_rule: Test divisibility by 15 before 3 or 5, then use the single
      factors, then print the number.
    code_mapping: >-
      for i := 1; i <= n; i++ { switch { case i%15 == 0:
      out[i-1] = "FizzBuzz"; case i%3 == 0: out[i-1] = "Fizz";
      case i%5 == 0: out[i-1] = "Buzz"; default:
      out[i-1] = strconv.Itoa(i) } }; return out
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Testing %3 first would call 15 only Fizz.
  anchor:
    technique: Check combined divisibility first
    performer: bruno
    action: Bruno stamps FizzBuzz on stone 15 where both ribbons meet.
    apparatus: children’s counting-stone circle
    expression: Bruno sees both colored ribbons and commits to one combined tag.
  witness: null
  data:
    representation: children’s counting-stone circle
    input_sample: n=15
    worked_trace: Stones 3,6,9,12 say Fizz; 5,10 say Buzz; 15 is divisible by both
      and says FizzBuzz.
    solution_target: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]'
  visible_motion: Bruno presses the combined cloth tag onto stone 15.
  sensory_tells:
    - The rubber stamp thuds against the final stone.
    - Children clap when both ribbons receive one tag.
  texture_details:
    - cloth ribbon fibers
    - worn shoe sole
    - stamp-pad edge
    - painted stone nick
    - sleeve seam
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
