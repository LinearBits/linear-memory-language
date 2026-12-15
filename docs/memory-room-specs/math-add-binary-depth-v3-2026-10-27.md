# Add Binary — a physical invariant in the Math wing

Leo repairs two binary light strips at an attic bench. Buffer steadies the input while Leo carries one amber bulb to the next column; a five-bulb result rail records the finished sum.

```yaml
room:
  problem: prep-math-add-binary
  id: math-add-binary-depth-v3-2026-10-27
  source_room_id: prep-math-add-binary
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-add-binary-leo-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(max(m,n))
    space: O(max(m,n))
    friction_model: At each right-aligned column, write sum%2 and carry sum/2 until
      both strips and carry are exhausted.
  setting: attic fairy-light repair bench
  setting_line: attic fairy-light repair bench with two input strips, one result rail, and a neutral floor rug
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What operation combines the two bulb strips into the five-bulb result?
    domain_question: How can a carry travel across unequal-length binary strings without parsing either whole string?
    physical_evidence: The upper strip reads 1101, the lower strip reads 0111,
      and Leo moves one amber carry bulb left while the result rail fills right to left.
    reveal: Add Binary — Carry in base two
  depth_layout:
    foreground: Two fixed input bulb strips read 1101 and 0111; Buffer holds the shorter strip in alignment.
    midground: Leo passes one amber carry bulb left after fixing the current result bulb.
    background: The five-bulb result rail reads 10100 above a neutral rug with one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: i,j,carry := len(a)-1,len(b)-1,0; out:=[]byte{}
      visible_proof: The upper and lower bulb strips show 1101 and 0111, with the shorter input right aligned.
      handoff: Start at each strip's rightmost bulb with carry zero and an empty output rail.
    - zone: midground
      code_mapping: >-
        sum:=carry; if i>=0 { sum+=int(a[i]-'0'); i-- }; if j>=0 {
        sum+=int(b[j]-'0'); j-- }; out=append(out,byte('0'+sum%2)); carry=sum/2
      visible_proof: Rightmost 1+1 writes 0 carry1; then 0+1+1 writes0 carry1; then
        1+1+1 writes1 carry1; then 1+carry1 writes0 carry1; final carry writes1.
      handoff: At each right-aligned column, write sum%2 and carry sum/2 until both
        strips and carry are exhausted.
    - zone: background
      code_mapping: >-
        for i>=0 || j>=0 || carry>0 { sum:=carry;
        if i>=0 { sum+=int(a[i]-'0'); i-- };
        if j>=0 { sum+=int(b[j]-'0'); j-- };
        out=append(out,byte('0'+sum%2)); carry=sum/2 };
        for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
        return string(out)
      visible_proof: The answer strip reads 10100; the extra leftmost bulb records the final carry.
      handoff: Rightmost 1+1 writes 0 carry1; then 0+1+1 writes0 carry1; then 1+1+1
        writes1 carry1; then 1+carry1 writes0 carry1; final carry writes1.
  causal_inference:
    visual_paradox: Four upper bulbs and three lower bulbs create five result bulbs because an amber carry survives past both inputs.
    constraint_question: How can Leo finish every right-aligned column and still place that final carry?
    invariant_rule: At each right-aligned column, write sum%2 and carry sum/2 until
      both strips and carry are exhausted.
    code_mapping: >-
      for i>=0 || j>=0 || carry>0 { sum:=carry;
      if i>=0 { sum+=int(a[i]-'0'); i-- };
      if j>=0 { sum+=int(b[j]-'0'); j-- };
      out=append(out,byte('0'+sum%2)); carry=sum/2 };
      for l,r:=0,len(out)-1; l<r; l,r=l+1,r-1 { out[l],out[r]=out[r],out[l] };
      return string(out)
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Dropping the final carry would produce 0100 instead of 10100.
  anchor:
    technique: Carry in base two
    performer: leo
    action: Leo passes one amber carry bead to the next pair of bulbs.
    apparatus: attic fairy-light repair bench
    expression: The extra result bulb glows after both input strips have ended.
  witness: null
  data:
    representation: Two binary bulb strips, an amber carry bulb, and a five-bulb output rail
    input_sample: a="1101", b="111"
    worked_trace: Rightmost 1+1 writes 0 carry1; then 0+1+1 writes0 carry1; then
      1+1+1 writes1 carry1; then 1+carry1 writes0 carry1; final carry writes1.
    solution_target: '"10100"'
  visible_motion: Only Leo passes the amber carry bulb left; the input strips, result rail, and rug stay still.
  sensory_tells:
    - A glass bulb chimes against its neighbor.
    - Copper wire hums as the carry lamp moves.
  texture_details:
    - copper wire kink
    - glass bulb seam
    - paper tag fiber
    - dust speck
    - wool cuff stitch
    - one complete dark stripe on the neutral woven floor rug
  event_effects:
    - event: Leo moves the amber carry bulb one column left after writing a zero.
      evidence: The rightmost 1+1 column now shows result 0 and a carry of 1 above the next input pair.
      effect: The next column must include that carry before choosing its output bulb.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, the exact 1101+111=10100 trace, one active motion, and one complete Easy rug stripe. It remains a local test preview.
