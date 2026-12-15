# Basic Calculator II — a physical invariant in the Math wing

Ness sorts a café order into brass dishes. She replaces a pending term after multiplication and division before she sums the order.

```yaml
room:
  problem: prep-math-basic-calculator-ii
  id: math-basic-calculator-ii-depth-v3-2026-10-27
  source_room_id: prep-math-basic-calculator-ii
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-basic-calculator-ii-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: Apply the previous operator when the next operator arrives; push
      signed addition terms and immediately collapse multiplication or division
      with the latest term.
  setting: cafe order ledger with operator dishes
  setting_line: cafe order ledger with operator dishes
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What value does the café order expression produce?
    domain_question: Which pending dish must change before the signed terms are summed?
    physical_evidence: The order reads 14−3×2+8÷4; Ness has dishes marked −6 and
      8÷4=2, and the final receipt reads 14−6+2=10.
    reveal: Basic Calculator II — Immediate high-precedence collapse
  depth_layout:
    foreground: s="14-3*2+8/4" → 10
    midground: Ness replaces the -3 dish with -6 while leaving the 14 dish intact.
    background: A neutral woven rug beneath the receipt has two complete dark border stripes.
  code_stages:
    - zone: foreground
      code_mapping: num:=0; op:=byte('+'); stack:=[]int{}
      visible_proof: s="14-3*2+8/4" → 10. The full physical input stays visible.
      handoff: Reading strictly left to right gives 7, but the ledger must honor
        multiplication and division first.
    - zone: midground
      code_mapping: switch op { case '+':stack=append(stack,num); case
        '-':stack=append(stack,-num); case '*':stack[len(stack)-1]*=num; case
        '/':stack[len(stack)-1]/=num }
      visible_proof: Commit +14 and -3; at multiplication replace -3 with -6; commit
        +8; at division replace +8 with +2; sum 14-6+2=10.
      handoff: Apply the previous operator when the next operator arrives; push signed
        addition terms and immediately collapse multiplication or division with
        the latest term.
    - zone: background
      code_mapping: >-
        for i:=0;i<=len(s);i++ { if i<len(s) && s[i]==' ' { continue };
        if i<len(s) && s[i]>='0' && s[i]<='9' { num=num*10+int(s[i]-'0'); continue };
        switch op { case '+': stack=append(stack,num); case '-': stack=append(stack,-num);
        case '*': stack[len(stack)-1]*=num; case '/': stack[len(stack)-1]/=num };
        num=0; if i<len(s) { op=s[i] } };
        res:=0; for _,v:=range stack { res+=v }; return res
      visible_proof: The ledger total is 10.
      handoff: Commit +14 and -3; at multiplication replace -3 with -6; commit +8; at
        division replace +8 with +2; sum 14-6+2=10.
  causal_inference:
    visual_paradox: Reading strictly left to right gives 7, but the ledger must
      honor multiplication and division first.
    constraint_question: Which pending dish must be changed before the final sum?
    invariant_rule: Apply the previous operator when the next operator arrives; push
      signed addition terms and immediately collapse multiplication or division
      with the latest term.
    code_mapping: >-
      for i:=0;i<=len(s);i++ { if i<len(s) && s[i]==' ' { continue };
      if i<len(s) && s[i]>='0' && s[i]<='9' { num=num*10+int(s[i]-'0'); continue };
      switch op { case '+': stack=append(stack,num); case '-': stack=append(stack,-num);
      case '*': stack[len(stack)-1]*=num; case '/': stack[len(stack)-1]/=num };
      num=0; if i<len(s) { op=s[i] } };
      res:=0; for _,v:=range stack { res+=v }; return res
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Adding 3 before multiplying would give a wrong total of 7.
  anchor:
    technique: Immediate high-precedence collapse
    performer: ness
    action: Ness replaces the -3 dish with -6 while leaving the 14 dish intact.
    apparatus: cafe order ledger with operator dishes
    expression: Reading strictly left to right gives 7, but the ledger must honor
      multiplication and division first.
  witness: null
  data:
    representation: cafe order ledger with operator dishes
    input_sample: s="14-3*2+8/4"
    worked_trace: Commit +14 and -3; at multiplication replace -3 with -6; commit
      +8; at division replace +8 with +2; sum 14-6+2=10.
    solution_target: "10"
  visible_motion: Ness replaces the -3 dish with -6 while leaving the 14 dish intact.
  sensory_tells:
    - A brass dish rings as Ness swaps the term.
    - Pencil dust sticks to the ledger fold.
  texture_details:
    - coffee ring
    - torn ledger edge
    - pencil graphite
    - brass dish scratches
    - apron seam
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Ness replaces the pending −3 dish with −6 when the multiplication operator is committed.
      evidence: The −6 dish sits beside the intact 14 term while the 8÷4=2 dish waits to be summed.
      effect: The final signed terms become 14, −6, and 2, totaling 10.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, the exact 14−3×2+8÷4=10 trace, one active motion, and two complete Medium rug stripes. It remains a local test preview.
