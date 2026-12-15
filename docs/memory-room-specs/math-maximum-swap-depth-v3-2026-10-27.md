# Maximum Swap — a physical invariant in the Math wing

Dex holds the 3 and the rightmost 8 above a five-tile lock. Buffer steadies the input strip while Destiny offers the smaller 6 from a guarded safe.

```yaml
room:
  problem: prep-math-maximum-swap
  id: math-maximum-swap-depth-v3-2026-10-27
  source_room_id: prep-math-maximum-swap
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-maximum-swap-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(d)
    space: O(d) digits
    friction_model: For each position from left, seek the largest digit with a later
      occurrence and swap once; use the rightmost occurrence for maximum suffix.
  setting: safe-lock table with five number tiles
  setting_line: safe-lock table where Buffer holds the five-digit working strip while Dex makes one swap
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What is the largest five-digit number Dex can make with one swap?
    domain_question: Which two tiles make the largest possible number after one swap?
    physical_evidence: The input tiles read 98368, the output tiles read 98863,
      Dex holds 3 and the rightmost 8, and Destiny holds the weaker 6.
    reveal: Maximum Swap — Swap earliest improvable digit with rightmost best
  depth_layout:
    foreground: Buffer holds the complete 98368 digit strip below the unchanged five input tiles.
    midground: Canonical young Dex grins and chooses the larger rightmost 8 over 3 using the brass jig.
    background: A neutral woven rug beneath the safe and lock shows two complete dark border stripes.
  code_stages:
    - zone: foreground
      code_mapping: 's:=[]byte(strconv.Itoa(num)); last:=[10]int{}'
      visible_proof: num=98368 → 98863. The complete sample remains visible.
      handoff: One swap can improve the leading part of the number, but choosing an
        earlier 8 may leave a smaller suffix.
    - zone: midground
      code_mapping: >-
        for i,c:=range s { last[c-'0']=i }; for i,c:=range s {
        for d:=9;d>int(c-'0');d-- { if last[d]>i {
        s[i],s[last[d]]=s[last[d]],s[i]; val,_:=strconv.Atoi(string(s)); return val } } }
      visible_proof: Young Dex delights in choosing the rightmost larger 8 over 3 at position 2; one swap gives 98863 and closes the latch.
      handoff: For each position from left, seek the largest digit with a later
        occurrence and swap once; use the rightmost occurrence for maximum
        suffix.
    - zone: background
      code_mapping: return num
      visible_proof: The new number is 98863.
      handoff: Record last occurrence of digit8 at position4. Scanning left, position2
        has digit3 and can swap with that rightmost 8, giving 98863.
  causal_inference:
    visual_paradox: The first improvable digit is 3; Destiny offers a later 6, but Dex chooses the farther 8 for a larger leading prefix.
    constraint_question: Which two tiles make the largest possible number after one swap?
    invariant_rule: For each position from left, seek the largest digit with a later
      occurrence and swap once; use the rightmost occurrence for maximum suffix.
    code_mapping: >-
      for i,c:=range s { last[c-'0']=i }; for i,c:=range s {
      for d:=9;d>int(c-'0');d-- { if last[d]>i {
      s[i],s[last[d]]=s[last[d]],s[i]; val,_:=strconv.Atoi(string(s)); return val } } };
      return num
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Taking Destiny's later 6 would produce 98638, smaller than 98863.
  anchor:
    technique: Swap earliest improvable digit with rightmost best
    performer: dex
    action: Dex exchanges the 3 tile with the larger rightmost 8 once and returns 98863.
    apparatus: safe-lock table with five number tiles
    expression: One swap can improve the leading part of the number, but choosing an
      earlier 8 may leave a smaller suffix.
  witness:
    performer: buffer
    reaction: Buffer steadies the original 98368 strip while Dex swaps the selected pair.
    target_of_gaze: The rightmost 8 under Dex's hand.
  data:
    representation: safe-lock table with five number tiles
    input_sample: num=98368
    worked_trace: Record last occurrence of digit8 at position4. Scanning left,
      position2 has digit3 and can swap with that rightmost 8, giving 98863.
    solution_target: "98863"
  visible_motion: Canonical young Dex smiles at the larger rightmost 8 while holding the smaller 3; Destiny is stopped before a second exchange.
  sensory_tells:
    - The two tiles clack across the jig.
    - Dex traces the new leading digits with a finger.
  texture_details:
    - tile glaze chip
    - brass jig scratch
    - felt pad lint
    - pencil position mark
    - inked score edge
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Dex exchanges the 3 tile with the rightmost 8.
      evidence: The original row reads 98368 and Dex holds 3 and 8 above the result row 98863.
      effect: The earliest improvable position becomes 8, giving the largest one-swap result.
  trap: A tiny recessed door in the left safe holds Destiny offering the later 6 as the first improvement; its 98638 result would be smaller than Dex's 98863.
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for 98368→98863, Destiny's rejected 6, and two complete Medium rug stripes. It remains a local test preview.
