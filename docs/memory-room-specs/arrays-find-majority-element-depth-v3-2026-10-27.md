# Find Majority Element — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-find-majority-element"
  id: "arrays-find-majority-element-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-majority-element"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-majority-element-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Boyer–Moore voting"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family ballot table with a straight token row, one pair-discard bowl, and a surviving candidate bowl"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family ballot table with a straight token row, one pair-discard bowl, and a surviving candidate bowl"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which ballot color survives after every opposing pair is removed?"
    domain_question: "What array voting domain needs one candidate and balance rather than a count table?"
    physical_evidence: "opposing ballots disappear in pairs, yet one candidate still survives without a full frequency table"
    reveal: "Find Majority Element — Arrays · Boyer–Moore voting"
  depth_layout:
    foreground: "The seven-token before-echo row reads 2,2,1,1,1,2,2."
    midground: "Tya drops exactly one opposing 2 and 1 into the discard bowl."
    background: "One pink 2 remains in the far after-echo survivor bowl after three cancellations."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Take a new candidate when the balance is empty"
        code_mapping: "count,cand:=0,0; for _,v:=range nums { if count==0 { cand=v }"
        visible_proof: "Ballots arrive one at a time from the straight row."
        handoff: "Initialize count and candidate to zero; when count is zero, set candidate to the current value."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Pair opposite votes away"
        code_mapping: "if v==cand { count++ } else { count-- }"
        visible_proof: "The pink and blue felt ballots leave together."
        handoff: "Cancellation never changes which value occurs more than half when such a value is guaranteed."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Return the surviving candidate"
        code_mapping: "return cand"
        visible_proof: "The same-colored felt tokens remain in the far brass bowl after pair cancellation."
        handoff: "[2,2,1,1,1,2,2] returns 2; the reference contract guarantees a majority."
  causal_inference:
    visual_paradox: "opposing ballots disappear in pairs, yet one candidate still survives without a full frequency table"
    constraint_question: "Which ballot color survives after every opposing pair is removed?"
    invariant_rule: "Removing unequal pairs preserves a guaranteed strict majority; zero balance permits a new candidate, and the final candidate is that majority."
    code_mapping: "if v==cand { count++ } else { count-- }"
    counterfactual:
      scenario: "Tya keeps a stale candidate even after the balance reaches zero."
      consequence: "A new group cannot then be represented correctly."
  anchor:
    technique: "Boyer–Moore candidate and cancellation count"
    performer: "tya"
    action: "Tya drops exactly one opposing-color pair into the discard bowl."
    apparatus: "the family ballot table with a straight token row, one pair-discard bowl, and a surviving candidate bowl"
    expression: "Tya removes one pink ballot and one blue ballot together; a pink candidate pile survives the cancellations."
  data:
    representation: "A straight row of ballot tokens and bowls for discarded pairs and the survivor"
    input_sample: "nums=[2,2,1,1,1,2,2]"
    solution_target: "2"
  visible_motion: "Tya drops exactly one opposing-color pair into the discard bowl."
  sensory_tells:
    - "The pair bowl gives a soft brass chime."
    - "Felt fibers float from the canceled ballots."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
