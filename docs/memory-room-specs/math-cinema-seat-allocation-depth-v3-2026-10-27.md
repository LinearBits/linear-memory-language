# Cinema Seat Allocation — a physical invariant in the Math wing

Bruno places one family card on a three-row cinema board while the reserved seats stay fixed. The surviving four-seat windows determine how many families fit.

```yaml
room:
  problem: prep-math-cinema-seat-allocation
  id: math-cinema-seat-allocation-depth-v3-2026-10-27
  source_room_id: prep-math-cinema-seat-allocation
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-cinema-seat-allocation-depth-v4-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(r)
    space: O(r)
    friction_model: For each row, test the three four-seat windows 2–5, 4–7, 6–9; a
      clear left and right give two families, otherwise a clear middle can give
      one.
  setting: miniature three-row cinema booking board
  setting_line: miniature three-row cinema booking board
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many families of four can still sit in this three-row cinema?
    domain_question: Which contiguous four-seat windows are still open in each row?
    physical_evidence: Six reservations do not simply remove six family places
      because their overlap changes which four-seat blocks survive.
    reveal: Cinema Seat Allocation — Three possible four-seat windows
  depth_layout:
    foreground: n=3, reservedSeats=[[1,2],[1,3],[1,8],[2,6],[3,1],[3,10]] → 4 families
    midground: Bruno seats one tiny family in row1 middle and two in row3 side windows.
    background: A neutral woven rug below the seat board shows two complete dark border stripes.
  code_stages:
    - zone: foreground
      code_mapping: 'rows:=map[int]int{}; for _,r:=range reservedSeats { rows[r[0]] |= 1<<r[1] }; res:=2*n'
      visible_proof: n=3, reservedSeats=[[1,2],[1,3],[1,8],[2,6],[3,1],[3,10]] → 4
        families. The full physical input stays visible.
      handoff: Six reservations do not simply remove six family places because their
        overlap changes which four-seat blocks survive.
    - zone: midground
      code_mapping: 'left:=mask&0b0000111100==0; mid:=mask&0b0011110000==0; right:=mask&0b1111000000==0'
      visible_proof: Row1 blocks left and right but middle seats4–7 remain; row2
        blocks middle and right but left seats2–5 remain; row3 has side
        reservations only, so two families fit. Total1+1+2=4.
      handoff: For each row, test the three four-seat windows 2–5, 4–7, 6–9; a clear
        left and right give two families, otherwise a clear middle can give one.
    - zone: background
      code_mapping: >-
        for _,mask:=range rows { left:=mask&0b0000111100==0;
        mid:=mask&0b0011110000==0; right:=mask&0b1111000000==0;
        if left&&right {} else if left||mid||right { res-- } else { res-=2 } };
        return res
      visible_proof: The booking board holds four families.
      handoff: Row1 blocks left and right but middle seats4–7 remain; row2 blocks
        middle and right but left seats2–5 remain; row3 has side reservations
        only, so two families fit. Total1+1+2=4.
  causal_inference:
    visual_paradox: Six reservations do not simply remove six family places because
      their overlap changes which four-seat blocks survive.
    constraint_question: Which contiguous four-seat windows are still open in each row?
    invariant_rule: For each row, test the three four-seat windows 2–5, 4–7, 6–9; a
      clear left and right give two families, otherwise a clear middle can give
      one.
    code_mapping: >-
      for _,mask:=range rows { left:=mask&0b0000111100==0;
      mid:=mask&0b0011110000==0; right:=mask&0b1111000000==0;
      if left&&right {} else if left||mid||right { res-- } else { res-=2 } };
      return res
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting each open seat separately would allow families across
        reserved seats or aisles.
  anchor:
    technique: Three possible four-seat windows
    performer: bruno
    action: Bruno seats one tiny family in row1 middle and two in row3 side windows.
    apparatus: miniature three-row cinema booking board
    expression: Six reservations do not simply remove six family places because
      their overlap changes which four-seat blocks survive.
  witness: null
  data:
    representation: miniature three-row cinema booking board
    input_sample: n=3, reservedSeats=[[1,2],[1,3],[1,8],[2,6],[3,1],[3,10]]
    worked_trace: Row1 blocks left and right but middle seats4–7 remain; row2 blocks
      middle and right but left seats2–5 remain; row3 has side reservations
      only, so two families fit. Total1+1+2=4.
    solution_target: 4 families
  visible_motion: Bruno seats one tiny family in row1 middle and two in row3 side windows.
  sensory_tells:
    - Seat hinges thump as four miniatures sit together.
    - A ticket stub rustles at Bruno’s elbow.
  texture_details:
    - velvet seat fuzz
    - ticket stub tear
    - brass row number
    - popcorn crumb
    - aisle carpet seam
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Bruno places a family card across row 1 seats 4–7.
      evidence: Seats 2, 3, and 8 are reserved, so neither side window survives but the middle four remain clear.
      effect: Row 1 contributes one family; rows 2 and 3 contribute one and two, totaling four.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for all three exact seat rows, four surviving families, one active motion, and two complete Medium rug stripes. It remains a local test preview.
