# Base 26 Encoding — a physical invariant in the Math wing

Dex turns a brass letter wheel at the old office filing cabinet while Buffer holds the final Z tile. The notebook shows consecutive drawers 726–729, making the Z-to-A boundary physical.

```yaml
room:
  problem: prep-math-base-26-encoding
  id: math-base-26-encoding-depth-v3-2026-10-27
  source_room_id: prep-math-base-26-encoding
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-base-26-encoding-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(log26 n)
    space: O(log26 n)
    friction_model: Subtract one before each modulo because A represents one and
      there is no zero letter.
  setting: old office filing cabinet with letter wheel
  setting_line: old office filing cabinet with letter wheel
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What maps drawer 728 to the three-letter label AAZ?
    domain_question: Why does Dex shift one notch before taking each base-26 remainder?
    physical_evidence: The notebook pairs 726→AAX, 727→AAY, 728→AAZ,
      and 729→ABA; the machine displays AAZ while Buffer holds Z.
    reveal: Base 26 Encoding — One-indexed alphabet remainder
  depth_layout:
    foreground: Drawer tag 728 hangs beside the notebook's correct consecutive codes AAX, AAY, AAZ, ABA.
    midground: Dex turns the brass letter wheel one notch back and stamps the last Z.
    background: A neutral woven rug lies under Buffer with one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: n:=728; out:=[]byte{}
      visible_proof: The hanging tag reads 728; the machine output and highlighted notebook row read AAZ.
      handoff: The alphabet has A through Z without a zero letter, so each digit position must shift first.
    - zone: midground
      code_mapping: n--; out=append(out,byte('A'+n%26)); n/=26
      visible_proof: "Subtract one: 727%26=25→Z, n=27; subtract one: 26%26=0→A, n=1;
        subtract one: 0%26=0→A; reverse ZAA."
      handoff: Subtract one before each modulo because A represents one and there is
        no zero letter.
    - zone: background
      code_mapping: >-
        if n<=0 { return "" }; for n>0 { n--;
        out=append(out,byte('A'+n%26)); n/=26 };
        for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
        return string(out)
      visible_proof: The drawer tag reads AAZ for column 728.
      handoff: "Subtract one: 727%26=25→Z, n=27; subtract one: 26%26=0→A, n=1;
        subtract one: 0%26=0→A; reverse ZAA."
  causal_inference:
    visual_paradox: The label after Z is AA, so ordinary zero-based remainders put
      the letter wheel one notch off.
    constraint_question: Why must Dex shift the wheel before taking each remainder?
    invariant_rule: Subtract one before each modulo because A represents one and
      there is no zero letter.
    code_mapping: >-
      for n>0 { n--; out=append(out,byte('A'+n%26)); n/=26 };
      for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
      return string(out)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Skipping the minus one would label 26 as AZ rather than Z.
  anchor:
    technique: One-indexed alphabet remainder
    performer: dex
    action: Dex turns the brass letter wheel one notch back and stamps the last Z.
    apparatus: old office filing cabinet with letter wheel
    expression: The label after Z is AA, so ordinary zero-based remainders put the
      letter wheel one notch off.
  witness:
    performer: buffer
    reaction: Buffer holds the final Z tile as Dex assembles the one-indexed alphabet label.
    target_of_gaze: The wheel stamps AAZ for input 728.
  data:
    representation: old office filing cabinet with letter wheel
    input_sample: n=728
    worked_trace: "Subtract one: 727%26=25→Z, n=27; subtract one: 26%26=0→A, n=1;
      subtract one: 0%26=0→A; reverse ZAA."
    solution_target: '"AAZ"'
  visible_motion: Dex turns the brass letter wheel one notch back and stamps the last Z.
  sensory_tells:
    - A letter slug clicks into the wheel.
    - Dry ink grits against the drawer tag.
  texture_details:
    - chipped enamel
    - brass wheel patina
    - paper label fibers
    - ink fleck
    - screw wear
    - one complete dark stripe on the neutral woven rug
  event_effects:
    - event: Dex shifts the letter wheel one notch before taking the next remainder.
      evidence: The highlighted drawer 728 produces AAZ and the following drawer 729 produces ABA.
      effect: The final Z rolls to the next position without inventing a zero letter.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, the corrected 726–729 labels, one active motion, and one complete Easy rug stripe. It remains a local test preview.
