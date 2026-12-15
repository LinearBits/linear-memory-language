# 3Sum — the one-copy balance tray

Canonical black-haired child Leo's sequential echoes use one Sunlit Linear Workshop budget rail. Six signed envelopes are visibly sorted as -4,-1,-1,0,1,2; the pinned -1 and partners -1,2 balance zero, and the one-copy tray explains duplicate skipping.
On the rear-right shelf, Bruno and Tya stand on the same ground line as a small, distinct-person height lineup; Bruno is taller at screen-left and Tya shorter at screen-right.

```yaml
room:
  problem: "three-sum-core"
  id: "free-three-sum-depth-v3-2026-10-27"
  source_room_id: "prep-sorting-3sum"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-three-sum-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n^2)"
    space: "O(1) auxiliary beyond sorting and output"
    friction_model: "For each pinned envelope Leo traverses one continuous partner rail from both ends, making a two-dimensional family of pair checks."
  setting: "sunlit-linear-workshop-budget-balancing-rail"
  setting_line: "a household budget workshop with signed envelopes, two brass sliders, a balance, and a one-copy tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "pencil scuffs on the budget rail"
    - "felt fibers on Leo’s olive cuffs"
    - "tiny brass screws under the balance beam"
    - "creased corners on the signed envelopes"
    - "chalk dust inside the one-copy tray"
  learner_inference:
    problem_name_question: "Why can three envelopes balance the scale while identical bundles cannot enter the final tray twice?"
    domain_question: "What sorted-array search uses one fixed value and two inward partner pointers?"
    physical_evidence: "Increasing debt-to-credit envelope rail, fixed envelope clamp, two sliding partners, and a duplicate stop gate."
    reveal: "3Sum — Sorting and Two Pointers"
  depth_layout:
    foreground: "The first Leo echo arranges signed budget envelopes on a sorted cedar rail."
    midground: "The middle echo pins one debt envelope while a brass partner slider moves inward against a fixed opposite slider."
    background: "The final echo files one balancing triplet in a finished tray while a duplicate is stopped."
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "sort.Ints(nums); ans:=[][]int{}"
        visible_proof: "Debit envelopes lead toward credit envelopes on the left sorted rail."
        handoff: "Each fixed value now has an ordered range of partner candidates."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "l,r:=i+1,len(nums)-1; for l<r { sum:=nums[i]+nums[l]+nums[r]; if sum<0 { l++ } else if sum>0 { r-- } else { ans=append(ans,[]int{nums[i],nums[l],nums[r]}); l++; r-- } }"
        visible_proof: "One fixed envelope and two end sliders meet at the balance."
        handoff: "Advance only the low slider for a low sum or only the high slider for a high sum."
      - zone: "background"
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: "if i>0&&nums[i]==nums[i-1] { continue }; for l<r&&nums[l]==nums[l-1] { l++ }; for l<r&&nums[r]==nums[r+1] { r-- }"
        visible_proof: "The final tray holds one copy of a balanced three-envelope bundle."
        handoff: "[-1,0,1,2,-1,-4] yields [[-1,-1,2],[-1,0,1]]; [0,0,0,0] yields one zero triplet."
  causal_inference:
    visual_paradox: "a balance reaches zero with three envelopes, but a visually identical second bundle is barred from the tray"
    constraint_question: "How can Leo find all different zero-sum triples without checking every triple or recording duplicates?"
    invariant_rule: "After sorting, a fixed index and inward low/high pointers exhaust its partner pairs; equal fixed or partner values are skipped after a solution."
    code_mapping: "sort.Ints(nums); for i:=0;i<len(nums)-2;i++ { l,r:=i+1,len(nums)-1; for l<r { /* compare sum, move one pointer, skip duplicates */ } }"
    counterfactual:
      scenario: "What if Leo filed a balanced bundle and moved both sliders without skipping matching neighboring envelopes?"
      consequence: "Repeated values would produce the same triplet more than once."
  anchor:
    technique: "sorted fixed index with inward two pointers and duplicate skipping"
    performer: "leo"
    action: "Leo advances one partner slider to change the sum while holding the fixed debt envelope."
    apparatus: "signed household envelopes, two brass sliders, balance, and unique-result tray"
    expression: "The balance can settle at zero while the duplicate gate refuses a second identical bundle."
  witness: null
  data:
    representation: "Each envelope is a signed household debit or credit amount."
    input_sample: "[-1,0,1,2,-1,-4]"
    solution_target: "[[-1,-1,2],[-1,0,1]]"
  visible_motion: "Only the low brass slider moves inward in the frozen instant; the high slider and pinned envelope stay still."
  sensory_tells:
    - "The settling scale beam carries a faint vibration blur."
    - "Chalk dust puffs where an identical bundle strikes the duplicate stop gate."
  event_effects:
    - event: "The current three envelopes balance to zero."
      evidence: "The scale beam lies level while an identical later bundle waits at the gate."
      effect: "Record this triplet once, then step past equal partner values."
  trap: null
```

The generated 1536×1024 plate was checked at full and card size as a local test candidate. Its physical envelopes carry signed values through the interactive stages rather than tiny painted numerals.
