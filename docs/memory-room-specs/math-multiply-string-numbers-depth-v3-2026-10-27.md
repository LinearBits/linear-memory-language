# Multiply String Numbers — a physical invariant in the Math wing

The learner watches ness act in marble-order packing table with four result slots, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-multiply-string-numbers
  id: math-multiply-string-numbers-depth-v3-2026-10-27
  source_room_id: prep-math-multiply-string-numbers
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-multiply-string-numbers-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(m+n)
    friction_model: For digits at i and j, add their product into result positions
      i+j+1 and carry into i+j; skip leading zeros but return "0" for an
      all-zero result.
  setting: marble-order packing table with four result slots
  setting_line: marble-order packing table with four result slots; small Buffer carries a digit tile beside the result tray
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two slots receive a digit-pair product and its carry?
    domain_question: Which two slots receive a digit-pair product and its carry?
    physical_evidence: The product is larger than either string, but each local
      digit pair fits into two adjacent place-value slots.
    reveal: Multiply String Numbers — Digit-pair place-value slots
  depth_layout:
    foreground: num1="25", num2="34" → "850"
    midground: Ness drops the 5×4 marble bundle into the rightmost slot and lifts
      its carry bead left.
    background: The product is larger than either string, but each local digit pair
      fits into two adjacent place-value slots.
  code_stages:
    - zone: foreground
      code_mapping: "if num1==\"0\" || num2==\"0\" { return \"0\" }; m,n:=len(num1),len(num2); result:=make([]int,m+n)"
      visible_proof: num1="25", num2="34" → "850". The complete sample remains visible.
      handoff: The product is larger than either string, but each local digit pair
        fits into two adjacent place-value slots.
    - zone: midground
      code_mapping: "for i:=m-1;i>=0;i-- { for j:=n-1;j>=0;j-- { mul:=int(num1[i]-'0')*int(num2[j]-'0'); sum:=mul+result[i+j+1]; result[i+j+1]=sum%10; result[i+j]+=sum/10 } }"
      visible_proof: "Digit pairs fill four slots: 5×4=20→0020; 5×3 adds15→0170; 2×4
        adds8→0250; 2×3 adds6→0850. Trim leading zero."
      handoff: For digits at i and j, add their product into result positions i+j+1
        and carry into i+j; skip leading zeros but return "0" for an all-zero
        result.
    - zone: background
      code_mapping: "start:=0; for start<len(result)-1 && result[start]==0 { start++ }; var out strings.Builder; for ;start<len(result);start++ { out.WriteByte(byte('0'+result[start])) }; return out.String()"
      visible_proof: The result strip reads 850.
      handoff: "Digit pairs fill four slots: 5×4=20→0020; 5×3 adds15→0170; 2×4
        adds8→0250; 2×3 adds6→0850. Trim leading zero."
  causal_inference:
    visual_paradox: The product is larger than either string, but each local digit
      pair fits into two adjacent place-value slots.
    constraint_question: Which two slots receive a digit-pair product and its carry?
    invariant_rule: For digits at i and j, add their product into result positions
      i+j+1 and carry into i+j; skip leading zeros but return "0" for an
      all-zero result.
    code_mapping: "if num1==\"0\" || num2==\"0\" { return \"0\" }; m,n:=len(num1),len(num2); result:=make([]int,m+n); for i:=m-1;i>=0;i-- { for j:=n-1;j>=0;j-- { mul:=int(num1[i]-'0')*int(num2[j]-'0'); sum:=mul+result[i+j+1]; result[i+j+1]=sum%10; result[i+j]+=sum/10 } }; start:=0; for start<len(result)-1 && result[start]==0 { start++ }; var out strings.Builder; for ;start<len(result);start++ { out.WriteByte(byte('0'+result[start])) }; return out.String()"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Converting the entire strings to machine integers would overflow
        for long inputs.
  anchor:
    technique: Digit-pair place-value slots
    performer: ness
    action: Ness drops the 5×4 marble bundle into the rightmost slot and lifts its
      carry bead left.
    apparatus: marble-order packing table with four result slots
    expression: The product is larger than either string, but each local digit pair
      fits into two adjacent place-value slots.
  witness: null
  data:
    representation: marble-order packing table with four result slots
    input_sample: num1="25", num2="34"
    worked_trace: "Digit pairs fill four slots: 5×4=20→0020; 5×3 adds15→0170; 2×4
      adds8→0250; 2×3 adds6→0850. Trim leading zero."
    solution_target: '"850"'
  visible_motion: Ness drops the 5×4 marble bundle into the rightmost slot and
    lifts its carry bead left.
  sensory_tells:
    - Marbles rattle into a brass result slot.
    - The receipt tears neatly after the leading zero.
  texture_details:
    - marble glass seam
    - paper receipt tear
    - crate wood grain
    - brass slot rim
    - apron stitch
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
