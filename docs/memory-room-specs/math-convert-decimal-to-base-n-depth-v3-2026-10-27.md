# Convert Decimal to Base N — a physical invariant in the Math wing

Leo turns a clockwork hexadecimal odometer while Buffer holds the E remainder tile. The negative input stays nonpositive throughout the conversion.

```yaml
room:
  problem: prep-math-convert-decimal-to-base-n
  id: math-convert-decimal-to-base-n-depth-v3-2026-10-27
  source_room_id: prep-math-convert-decimal-to-base-n
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-convert-decimal-to-base-n-leo-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(log_base |n|)
    space: O(log_base |n|)
    friction_model: Keep the magnitude nonpositive, repeatedly extract absolute
      remainder and divide; append the minus sign before reversing.
  setting: clockwork hexadecimal odometer
  setting_line: clockwork hexadecimal odometer
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What base-16 string represents the signed decimal input −2024?
    domain_question: How can Leo read a negative number without first negating it?
    physical_evidence: The odometer has n=−2024 and base=16; its remainder strips
      read 8, E, 7, while the output display reads −7E8.
    reveal: Convert Decimal to Base N — Repeated remainder without positive overflow
  depth_layout:
    foreground: n=-2024, base=16 → "-7E8"
    midground: Leo turns the base-sixteen wheel through 8, E, 7 and reverses the
      strip with the minus sign.
    background: A neutral woven rug beneath Leo, Buffer, and the machine shows one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: 'if n==0 { return "0" }; negative:=n<0; if n>0 { n=-n }; out:=make([]byte,0)'
      visible_proof: n=-2024, base=16 → "-7E8". The full physical input stays visible.
      handoff: Flipping the most negative integer positive can overflow even though
        division into base digits is safe.
    - zone: midground
      code_mapping: rem:=-(n%base); out=append(out,digits[rem]); n/=base
      visible_proof: "Keep n negative: -2024%16=-8→8, divide to -126; -126%16=-14→E,
        divide to -7; -7%16=-7→7; append minus and reverse 8E7-."
      handoff: Keep the magnitude nonpositive, repeatedly extract absolute remainder
        and divide; append the minus sign before reversing.
    - zone: background
      code_mapping: >-
        for n<0 { out=append(out,digits[-(n%base)]); n/=base };
        if negative { out=append(out,'-') };
        for left,right:=0,len(out)-1; left<right; left,right=left+1,right-1 {
        out[left],out[right]=out[right],out[left] }; return string(out)
      visible_proof: The display reads -7E8.
      handoff: "Keep n negative: -2024%16=-8→8, divide to -126; -126%16=-14→E, divide
        to -7; -7%16=-7→7; append minus and reverse 8E7-."
  causal_inference:
    visual_paradox: Flipping the most negative integer positive can overflow even
      though division into base digits is safe.
    constraint_question: How can Leo read a negative number without first negating it?
    invariant_rule: Keep the magnitude nonpositive, repeatedly extract absolute
      remainder and divide; append the minus sign before reversing.
    code_mapping: >-
      for n<0 { out=append(out,digits[-(n%base)]); n/=base };
      if negative { out=append(out,'-') };
      for left,right:=0,len(out)-1; left<right; left,right=left+1,right-1 {
      out[left],out[right]=out[right],out[left] }; return string(out)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Negating the minimum int before conversion can overflow.
  anchor:
    technique: Repeated remainder without positive overflow
    performer: leo
    action: Leo turns the base-sixteen wheel through 8, E, 7 and reverses the strip
      with the minus sign.
    apparatus: clockwork hexadecimal odometer
    expression: Flipping the most negative integer positive can overflow even though
      division into base digits is safe.
  witness:
    performer: buffer
    reaction: Buffer holds the E character tile after the remainder strip reverses into the output string.
    target_of_gaze: The -7E8 display preserves the minus sign for input -2024 in base 16.
  data:
    representation: clockwork hexadecimal odometer
    input_sample: n=-2024, base=16
    worked_trace: "Keep n negative: -2024%16=-8→8, divide to -126; -126%16=-14→E,
      divide to -7; -7%16=-7→7; append minus and reverse 8E7-."
    solution_target: '"-7E8"'
  visible_motion: Leo turns the base-sixteen wheel through 8, E, 7 and reverses
    the strip with the minus sign.
  sensory_tells:
    - The odometer gear ticks past E.
    - A paper tape edge rasps under the crank.
  texture_details:
    - oil spot
    - brass gear tooth
    - glass dial scratch
    - paper tape fray
    - wool cuff thread
    - one complete dark stripe on the neutral woven rug
  event_effects:
    - event: Leo turns the wheel to extract the first remainder 8 from −2024.
      evidence: The leftmost remainder strip shows 8 while the next two show E and 7, all before reversal.
      effect: Reversing 8E7 and prefixing the preserved minus sign produces the displayed −7E8.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for the exact −2024→−7E8 trace, one active crank turn, and one complete Easy rug stripe. It remains a local test preview.
