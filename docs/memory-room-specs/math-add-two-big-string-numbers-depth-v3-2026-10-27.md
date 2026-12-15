# Add Two Big String Numbers — a physical invariant in the Math wing

Bruno lifts a brass carry token over two long receipt strips while Buffer steadies the decimal digits. The final receipt records one more digit than either input.

```yaml
room:
  problem: prep-math-add-two-big-string-numbers
  id: math-add-two-big-string-numbers-depth-v3-2026-10-27
  source_room_id: prep-math-add-two-big-string-numbers
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-add-two-big-string-numbers-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(max(m,n))
    space: O(max(m,n))
    friction_model: Add digits from the right, write sum%10, carry sum/10, then
      reverse the collected digits.
  setting: shop counter with long paper receipts
  setting_line: shop counter with long paper receipts; small Buffer steadies a digit tile beside Bruno's carry machine
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What operation turns the two numbered receipts into the longer result receipt?
    domain_question: How can a carry cross unequal-length decimal strings without parsing either whole string?
    physical_evidence: The strips read 987 and 45, aligned at their right edges;
      Bruno holds a carry token above the next column and the result receipt reads 1032.
    reveal: Add Two Big String Numbers — Carry in base ten
  depth_layout:
    foreground: Input receipts read 987 and 45 beside an output receipt that reads 1032.
    midground: Bruno slides a brass carry token one column left above the receipts.
    background: A neutral woven rug lies under Buffer and the carry machine with one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: i,j,carry:=len(a)-1,len(b)-1,0; out:=[]byte{}
      visible_proof: The right-aligned 987 and 45 receipt strips remain visible beside the final 1032 receipt.
      handoff: Start from the rightmost digits with carry zero and an empty output strip.
    - zone: midground
      code_mapping: >-
        sum:=carry; if i>=0 { sum+=int(a[i]-'0'); i-- }; if j>=0 {
        sum+=int(b[j]-'0'); j-- }; out=append(out,byte('0'+sum%10)); carry=sum/10
      visible_proof: Rightmost 7+5 writes2 carry1; 8+4+1 writes3 carry1; 9+1 writes0
        carry1; final carry writes1.
      handoff: Add digits from the right, write sum%10, carry sum/10, then reverse the
        collected digits.
    - zone: background
      code_mapping: >-
        for i>=0 || j>=0 || carry>0 { sum:=carry;
        if i>=0 { sum+=int(a[i]-'0'); i-- };
        if j>=0 { sum+=int(b[j]-'0'); j-- };
        out=append(out,byte('0'+sum%10)); carry=sum/10 };
        for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
        return string(out)
      visible_proof: The final receipt reads 1032.
      handoff: Rightmost 7+5 writes2 carry1; 8+4+1 writes3 carry1; 9+1 writes0 carry1;
        final carry writes1.
  causal_inference:
    visual_paradox: The two input receipts end after three and two digits, but the result receipt needs a fourth digit.
    constraint_question: How does the extra ten reach the next column and survive after both inputs end?
    invariant_rule: Add digits from the right, write sum%10, carry sum/10, then
      reverse the collected digits.
    code_mapping: >-
      for i>=0 || j>=0 || carry>0 { sum:=carry;
      if i>=0 { sum+=int(a[i]-'0'); i-- };
      if j>=0 { sum+=int(b[j]-'0'); j-- };
      out=append(out,byte('0'+sum%10)); carry=sum/10 };
      for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
      return string(out)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Forgetting a carry would change 1032 to 932.
  anchor:
    technique: Carry in base ten
    performer: bruno
    action: Bruno slides a brass carry token one column left above the receipts.
    apparatus: shop counter with long paper receipts
    expression: The result receipt grows one extra leftmost digit when the final carry survives.
  witness: null
  data:
    representation: shop counter with long paper receipts
    input_sample: a="987", b="45"
    worked_trace: Rightmost 7+5 writes2 carry1; 8+4+1 writes3 carry1; 9+1 writes0
      carry1; final carry writes1.
    solution_target: '"1032"'
  visible_motion: Bruno slides a brass carry token one column left above the receipts.
  sensory_tells:
    - The receipt paper rasp follows Bruno’s finger.
    - A brass token taps into its next column.
  texture_details:
    - torn receipt edge
    - brass axle scratch
    - ink bleed
    - coin scuff
    - wood grain
    - one complete dark stripe on the neutral woven rug
  event_effects:
    - event: Bruno lifts the brass carry token one column left after adding 7 and 5.
      evidence: The rightmost result digit is 2 while the raised token reads 1.
      effect: The next column adds 8, 4, and the carried 1 to write 3 and carry 1 again.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, exact 987+45=1032 trace, one active motion, and one complete Easy rug stripe. It remains a local test preview.
