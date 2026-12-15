# Random Pick Index — a family-sized physical invariant

Canonical ben acts alone in the family raffle corridor with flat target tickets, one chair, and a brass spinner. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-random-pick-index"
  id: "design-random-pick-index-depth-v3-2026-10-27"
  source_room_id: "prep-design-random-pick-index"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-random-pick-index-depth-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(n) per pick"
    space: "O(1) extra"
    friction_model: "One full conveyor scan is visible, but only one chair and one counter are carried through the walk."
  setting: "sunlit-linear-pantry-family-raffle-hall"
  setting_line: "the family raffle corridor with flat target tickets, one chair, and a brass spinner"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What raffle returns the original position of one matching target ticket?"
    domain_question: "What selection method keeps one fair candidate while the procession grows?"
    physical_evidence: "A procession of flat tickets, nonmatching symbols bypassing the chair, one retained seat, and a fair spinner for eligible arrivals."
    reveal: "Random Pick Index — Reservoir Sample"
  depth_layout:
    foreground: "Different-symbol tickets pass the chair untouched; matching tickets are eligible."
    midground: "Ben holds the later matching ticket at the single replacement seat."
    background: "The brass spinner has three equal wedges for the three matching tickets; its one heart wedge admits the new match."
  implementation_sequence:
    performer: "ben"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "res,cnt:=-1,0; for i,v:=range s.nums { if v==target {"
        visible_proof: "Different-symbol tickets pass the chair untouched; matching tickets are eligible."
        handoff: "Each pick scans the array and skips values unequal to target."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "cnt++; if rand.Intn(cnt)==0 { res=i } } }"
        visible_proof: "Ben holds the later matching ticket at the single replacement seat."
        handoff: "On the k-th match, replace the answer with probability 1/k."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "The brass spinner has three equal wedges; one heart wedge admits the third match."
        handoff: "For [5,7,5,5], pick(5) may return 0, 2 or 3, each with probability one third."
  causal_inference:
    visual_paradox: "only one ticket is retained while each matching ticket seen so far remains equally likely to finish in the chair"
    constraint_question: "How can one held index remain fair as more matching tickets appear without storing them all?"
    invariant_rule: "After k matches, the retained index is uniformly distributed over those k matches; the k-th match replaces it with probability 1/k."
    code_mapping: "cnt++; if rand.Intn(cnt)==0 { res=i } } }"
    counterfactual:
      scenario: "What if Ben replaced the seated ticket with a coin flip on every later match?"
      consequence: "The latest matching index would be selected too often, rather than each match having probability 1/k."
  anchor:
    technique: "one-pass reservoir sampling across matching indices"
    performer: "ben"
    action: "Ben holds one matching ticket over the only guest chair after the equal-sector spinner lands."
    apparatus: "the family raffle corridor with flat target tickets, one chair, and a brass spinner"
    expression: "Ben gives one later matching raffle ticket a fair chance to take the single chair, even though earlier tickets have already gone."
  witness: null
  data:
    representation: "A procession of flat tickets, nonmatching symbols bypassing the chair, one retained seat, and a fair spinner for eligible arrivals."
    input_sample: "nums=[5,7,5,5]; pick(5)"
    solution_target: "one of indices [0,2,3], each with probability 1/3"
  visible_motion: "Ben holds one matching ticket over the only guest chair after the equal-sector spinner lands."
  sensory_tells:
    - "A brass spinner trembles just after its fair draw."
    - "A chair foot has scraped the rug beneath the one retained ticket."
  event_effects:
    - event: "A later matching ticket reaches the single chair."
      evidence: "Ben offers it at the seat after the spinner stops."
      effect: "It replaces the held index only on its one-in-count winning outcome."
  trap: null
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
