# Next Greater Element III — a physical invariant in the Math wing

The learner watches leo act in safe-lock table with six digit tiles, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-next-greater-element-iii
  id: math-next-greater-element-iii-depth-v3-2026-10-27
  source_room_id: prep-math-next-greater-element-iii
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: /assets/memory-scene-previews/math-next-greater-element-iii-leo-v7-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(d)
    space: O(d) digits
    friction_model: Find the rightmost ascending pivot, swap with the rightmost
      larger suffix digit, reverse descending suffix, then reject results above
      32-bit signed maximum.
  setting: safe-lock table with six digit tiles
  setting_line: safe-lock table where Buffer holds the six-digit working strip and Leo swaps the rightmost valid pivot
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which smallest suffix change makes the whole number just larger?
    domain_question: Which smallest suffix change makes the whole number just larger?
    physical_evidence: The six tiles can make many larger numbers, but only one is
      the immediate next arrangement.
    reveal: Next Greater Element III — Next lexicographic digit permutation
  depth_layout:
    foreground: Buffer holds the complete 534976 digit strip below the unchanged input tiles.
    midground: Leo swaps pivot tile 4 with tile 6 and reverses the remaining suffix.
    background: The six tiles can make many larger numbers, but only one is the
      immediate next arrangement.
  code_stages:
    - zone: foreground
      code_mapping: "s:=[]byte(strconv.Itoa(n)); k:=len(s); i:=k-2"
      visible_proof: n=534976 → 536479. The complete sample remains visible.
      handoff: The six tiles can make many larger numbers, but only one is the
        immediate next arrangement.
    - zone: midground
      code_mapping: "for i>=0 && s[i]>=s[i+1] { i-- }; if i<0 { return -1 }"
      visible_proof: "Scan from right: pivot digit4 at index2 is smaller than9; swap
        with rightmost greater digit6, getting536974; reverse suffix 974 to479,
        yielding536479."
      handoff: Find the rightmost ascending pivot, swap with the rightmost larger
        suffix digit, reverse descending suffix, then reject results above
        32-bit signed maximum.
    - zone: background
      code_mapping: "j:=k-1; for s[j]<=s[i] { j-- }; s[i],s[j]=s[j],s[i]; for l,r:=i+1,k-1;l<r;l,r=l+1,r-1 { s[l],s[r]=s[r],s[l] }; val,_:=strconv.Atoi(string(s)); if val>math.MaxInt32 { return -1 }; return val"
      visible_proof: The next greater valid number is 536479.
      handoff: "Scan from right: pivot digit4 at index2 is smaller than9; swap with
        rightmost greater digit6, getting536974; reverse suffix 974 to479,
        yielding536479."
  causal_inference:
    visual_paradox: The six tiles can make many larger numbers, but only one is the
      immediate next arrangement.
    constraint_question: Which smallest suffix change makes the whole number just larger?
    invariant_rule: Find the rightmost ascending pivot, swap with the rightmost
      larger suffix digit, reverse descending suffix, then reject results above
      32-bit signed maximum.
    code_mapping: "s:=[]byte(strconv.Itoa(n)); k:=len(s); i:=k-2; for i>=0 && s[i]>=s[i+1] { i-- }; if i<0 { return -1 }; j:=k-1; for s[j]<=s[i] { j-- }; s[i],s[j]=s[j],s[i]; for l,r:=i+1,k-1;l<r;l,r=l+1,r-1 { s[l],s[r]=s[r],s[l] }; val,_:=strconv.Atoi(string(s)); if val>math.MaxInt32 { return -1 }; return val"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Sorting the full digits descending would make a larger number but
        not the next larger one.
  anchor:
    technique: Next lexicographic digit permutation
    performer: leo
    action: Leo swaps pivot tile 4 with tile 6 and reverses the remaining suffix.
    apparatus: safe-lock table with six digit tiles
    expression: The six tiles can make many larger numbers, but only one is the
      immediate next arrangement.
  witness: null
  data:
    representation: safe-lock table with six digit tiles
    input_sample: n=534976
    worked_trace: "Scan from right: pivot digit4 at index2 is smaller than9; swap
      with rightmost greater digit6, getting536974; reverse suffix 974 to479,
      yielding536479."
    solution_target: "536479"
  visible_motion: Leo swaps pivot tile 4 with tile 6 and reverses the remaining suffix.
  sensory_tells:
    - Two ceramic tiles click in Leo’s hands.
    - The suffix slides over worn felt.
  texture_details:
    - tile glaze chip
    - brass lock scratch
    - felt mat lint
    - pencil pivot mark
    - paper limit edge
  event_effects: []
  trap: "Destiny peeks from a separate shelf hatch marked 54321 → -1. A fully descending input has no ascending pivot, so the algorithm returns -1 before Leo's valid 534976 rearrangement."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
