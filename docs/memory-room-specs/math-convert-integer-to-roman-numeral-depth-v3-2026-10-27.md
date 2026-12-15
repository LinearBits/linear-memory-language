# Convert Integer to Roman Numeral — a physical invariant in the Math wing

Ness chooses an XL stamp when 49 remains after carving MMMDCC. Buffer holds IX for the final nine.

```yaml
room:
  problem: prep-math-convert-integer-to-roman-numeral
  id: math-convert-integer-to-roman-numeral-depth-v3-2026-10-27
  source_room_id: prep-math-convert-integer-to-roman-numeral
  grammar: v3.1
  asset_version: v8
  reviewed_preview_asset: /assets/memory-scene-previews/math-convert-integer-to-roman-numeral-depth-v8-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Choose the largest remaining Roman value, including subtractive
      pairs such as XL and IX, until no value remains.
  setting: stone mason workbench with numeral stamps
  setting_line: stone mason workbench with numeral stamps
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which Roman numeral inscription represents 3749?
    domain_question: Which stamp can Ness place next without overshooting the remaining number?
    physical_evidence: The stone already reads MMMDCC, the card says 49 remains,
      Ness presses XL for 40, and Buffer holds IX for the last 9.
    reveal: Convert Integer to Roman Numeral — Greedy subtractive numeral carving
  depth_layout:
    foreground: num=3749 → "MMMDCCXLIX"
    midground: Ness smiles and presses the larger valid XL=40 stamp beside the smaller X=10 stamp after carving MMMDCC; IX=9 waits nearby.
    background: A neutral woven rug beneath the stone and Buffer shows two complete dark border stripes.
  code_stages:
    - zone: foreground
      code_mapping: >-
        values:=[]int{1000,900,500,400,100,90,50,40,10,9,5,4,1};
        symbols:=[]string{"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
        var out strings.Builder
      visible_proof: num=3749 → "MMMDCCXLIX". The full physical input stays visible.
      handoff: Nine is IX rather than VIIII because one smaller stamp before a larger
        stamp subtracts.
    - zone: midground
      code_mapping: 'for num>=v { out.WriteString(symbols[i]); num-=v }'
      visible_proof: After MMMDCC leaves 49, Ness smiles at the larger valid
        XL=40 stamp beside X=10; XL leaves 9 for the waiting IX stamp.
      handoff: Choose the largest remaining Roman value, including subtractive pairs
        such as XL and IX, until no value remains.
    - zone: background
      code_mapping: 'for i,v:=range values { for num>=v { out.WriteString(symbols[i]); num-=v } }; return out.String()'
      visible_proof: The tablet reads MMMDCCXLIX.
      handoff: Stamp M three times leaving749; D once leaves249; C twice leaves49; XL
        leaves9; IX leaves0.
  causal_inference:
    visual_paradox: Nine is IX rather than VIIII because one smaller stamp before a
      larger stamp subtracts.
    constraint_question: Which stamp can Ness place next without overshooting the remaining number?
    invariant_rule: Choose the largest remaining Roman value, including subtractive
      pairs such as XL and IX, until no value remains.
    code_mapping: 'for i,v:=range values { for num>=v { out.WriteString(symbols[i]); num-=v } }; return out.String()'
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Ignoring subtractive pairs would carve 49 with a noncanonical string.
  anchor:
    technique: Greedy subtractive numeral carving
    performer: ness
    action: Ness chooses the larger valid XL=40 stamp over X=10 and presses it after carving MMMDCC.
    apparatus: stone mason workbench with numeral stamps
    expression: Nine is IX rather than VIIII because one smaller stamp before a
      larger stamp subtracts.
  witness:
    performer: buffer
    reaction: Buffer holds the final IX character pair as Ness presses the XL stamp into the stone.
    target_of_gaze: The completed MMMDCCXLIX inscription represents 3749.
  data:
    representation: stone mason workbench with numeral stamps
    input_sample: num=3749
    worked_trace: Stamp M three times leaving749; D once leaves249; C twice
      leaves49; XL leaves9; IX leaves0.
    solution_target: '"MMMDCCXLIX"'
  visible_motion: Ness smiles and presses the larger XL=40 stamp beside X=10 after carving MMMDCC.
  sensory_tells:
    - The chisel makes a dry stone tap.
    - White dust gathers beside the XL stamp.
  texture_details:
    - stone dust
    - chipped chisel handle
    - inked stamp groove
    - linen rag fold
    - brass ruler edge
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Ness presses the XL stamp after MMMDCC is carved.
      evidence: The remaining-value card shows 49 and the XL block is marked 40, while Buffer holds IX.
      effect: The 40 stamp leaves 9 for IX, completing MMMDCCXLIX for 3749.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for 3749→MMMDCCXLIX, the XL action, and two complete Medium rug stripes. It remains a local test preview.
