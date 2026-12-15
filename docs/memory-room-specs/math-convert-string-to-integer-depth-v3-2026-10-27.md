# Convert String to Integer — a physical invariant in the Math wing

Dex stops a brass pointer at the first letter after a signed number on a damaged shop tag. Buffer holds the rejected a tile while Destiny waits in the side hatch.

```yaml
room:
  problem: prep-math-convert-string-to-integer
  id: math-convert-string-to-integer-depth-v3-2026-10-27
  source_room_id: prep-math-convert-string-to-integer
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-convert-string-to-integer-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Read leading spaces, one optional sign, then consecutive digits;
      stop at first nondigit and clamp before overflow.
  setting: shop counter with smudged price tag
  setting_line: shop counter with smudged price tag; small Buffer lays a letter tile beside two empty slots marking the leading spaces
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What integer can be read from the damaged price tag?
    domain_question: Where should Dex stop reading the damaged tag?
    physical_evidence: Two leading-space slots, a minus sign, 42, and the following
      ab are visible; Dex's pointer stops at a while the clean tag reads −42.
    reveal: Convert String to Integer — Space-sign-digit parse with clamp
  depth_layout:
    foreground: s="  -42ab" → -42
    midground: Dex stops the pointer at a after copying -42 to the clean tag.
    background: Destiny peers from the right-side desk hatch while a neutral woven rug shows two complete dark border stripes below the counter.
  code_stages:
    - zone: foreground
      code_mapping: 'i,n:=0,len(s); for i<n && s[i]=='' '' { i++ }; if i==n { return 0 }; sign:=1'
      visible_proof: s="  -42ab" → -42. The full physical input stays visible.
      handoff: The trailing letters must not turn the already-read price into zero or
        more digits.
    - zone: midground
      code_mapping: >-
        if s[i]=='-' { sign=-1; i++ } else if s[i]=='+' { i++ };
        for i<n && s[i]>='0' && s[i]<='9' { digit:=int(s[i]-'0');
        if result>(maxInt-digit)/10 { if sign==1 { return maxInt }; return minInt };
        result=result*10+digit; i++ }
      visible_proof: Skip two leading spaces, read minus sign, accumulate digits 4
        then2, stop at a, apply sign to get -42.
      handoff: Read leading spaces, one optional sign, then consecutive digits; stop
        at first nondigit and clamp before overflow.
    - zone: background
      code_mapping: 'const maxInt=1<<31-1; const minInt=-1<<31; return sign*result'
      visible_proof: The cleaned price is -42.
      handoff: Skip two leading spaces, read minus sign, accumulate digits 4 then2,
        stop at a, apply sign to get -42.
  causal_inference:
    visual_paradox: The trailing letters must not turn the already-read price into
      zero or more digits.
    constraint_question: Where should Dex stop reading the damaged tag?
    invariant_rule: Read leading spaces, one optional sign, then consecutive digits;
      stop at first nondigit and clamp before overflow.
    code_mapping: >-
      if s[i]=='-' { sign=-1; i++ } else if s[i]=='+' { i++ };
      for i<n && s[i]>='0' && s[i]<='9' { digit:=int(s[i]-'0');
      if result>(maxInt-digit)/10 { if sign==1 { return maxInt }; return minInt };
      result=result*10+digit; i++ }; return sign*result
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Continuing through a would incorrectly treat the tag as a valid
        longer number.
  anchor:
    technique: Space-sign-digit parse with clamp
    performer: dex
    action: Dex stops the pointer at a after copying -42 to the clean tag.
    apparatus: shop counter with smudged price tag
    expression: The trailing letters must not turn the already-read price into zero
      or more digits.
  witness: null
  data:
    representation: shop counter with smudged price tag
    input_sample: s="  -42ab"
    worked_trace: Skip two leading spaces, read minus sign, accumulate digits 4
      then2, stop at a, apply sign to get -42.
    solution_target: "-42"
  visible_motion: Dex stops the pointer at a after copying -42 to the clean tag.
  sensory_tells:
    - Paper fibers drag under Dex’s pointer.
    - The brass pointer stops with a short click.
  texture_details:
    - smudged ink
    - price-tag paper fuzz
    - brass pointer scratch
    - counter wood nick
    - pencil shaving
    - two complete dark stripes on the neutral woven rug
  event_effects:
    - event: Dex stops the pointer when the next input tile is a.
      evidence: The dirty tag still shows −42ab and Buffer holds the rejected a while the clean tag reads −42.
      effect: Parsing ends at the first nondigit, preserving the signed 42 already accumulated.
  trap: A small right-side desk hatch holds horned Destiny reaching for the
    rejected ab on the worn input tag. Dex's pointer stops at the first a;
    reading through the letters would create an invalid longer number.
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for the two leading spaces, −42ab→−42 stop, recognizable Destiny, and two complete Medium rug stripes. It remains a local test preview.
