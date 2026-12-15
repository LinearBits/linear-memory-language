# Is Palindromic Number — a physical invariant in the Math wing

The learner watches leo act in old hotel door with brass room-number plate, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-is-palindromic-number
  id: math-is-palindromic-number-depth-v3-2026-10-27
  source_room_id: prep-math-is-palindromic-number
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-is-palindromic-number-leo-v6-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(log10 n)
    space: O(1)
    friction_model: Reverse digits from the right until reversed half meets or
      exceeds the remaining half; compare halves, dropping the center digit when
      length is odd.
  setting: old hotel door with brass room-number plate
  setting_line: old hotel door with brass room-number plate
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Where do the two halves meet without reversing the whole number?
    domain_question: Where do the two halves meet without reversing the whole number?
    physical_evidence: The middle 3 has no partner, yet both sides of 12321 still
      mirror each other.
    reveal: Is Palindromic Number — Reverse only half the digits
  depth_layout:
    foreground: n=12321 → true
    midground: Leo peels the center 3 into the mirror’s hinge and compares 12 to 12.
    background: The middle 3 has no partner, yet both sides of 12321 still mirror
      each other.
  code_stages:
    - zone: foreground
      code_mapping: if n<0 || (n%10==0 && n!=0) { return false }; rev:=0
      visible_proof: n=12321 → true. The complete sample remains visible.
      handoff: The middle 3 has no partner, yet both sides of 12321 still mirror each
        other.
    - zone: midground
      code_mapping: for n>rev { rev=rev*10+n%10; n/=10 }
      visible_proof: "Peel right digits: rev1,n1232; rev12,n123; rev123,n12. The
        halves match after dropping middle digit: 12==123/10."
      handoff: Reverse digits from the right until reversed half meets or exceeds the
        remaining half; compare halves, dropping the center digit when length is
        odd.
    - zone: background
      code_mapping: return n==rev || n==rev/10
      visible_proof: The door number 12321 is palindromic.
      handoff: "Peel right digits: rev1,n1232; rev12,n123; rev123,n12. The halves
        match after dropping middle digit: 12==123/10."
  causal_inference:
    visual_paradox: The middle 3 has no partner, yet both sides of 12321 still
      mirror each other.
    constraint_question: Where do the two halves meet without reversing the whole number?
    invariant_rule: Reverse digits from the right until reversed half meets or
      exceeds the remaining half; compare halves, dropping the center digit when
      length is odd.
    code_mapping: for n>rev { rev=rev*10+n%10; n/=10 }; return n==rev || n==rev/10
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Without the trailing-zero guard, 10 could falsely match after
        dropping its zero.
  anchor:
    technique: Reverse only half the digits
    performer: leo
    action: Leo peels the center 3 into the mirror’s hinge and compares 12 to 12.
    apparatus: old hotel door with brass room-number plate
    expression: The middle 3 has no partner, yet both sides of 12321 still mirror
      each other.
  witness: null
  data:
    representation: old hotel door with brass room-number plate
    input_sample: n=12321
    worked_trace: "Peel right digits: rev1,n1232; rev12,n123; rev123,n12. The halves
      match after dropping middle digit: 12==123/10."
    solution_target: "true"
  visible_motion: Leo peels the center 3 into the mirror’s hinge and compares 12 to 12.
  sensory_tells:
    - A brass digit clicks free from the plate.
    - The narrow mirror squeaks at its hinge.
  texture_details:
    - brass plate tarnish
    - peeling enamel edge
    - door wood grain
    - mirror scratch
    - sleeve lint
  event_effects: []
  trap: "Destiny peeks from a small separate door marked n=-121 → false. A negative input exits at the initial guard before Leo's valid 12321 half-reversal trace."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
