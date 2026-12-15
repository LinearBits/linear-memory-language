# Letter Combinations of a Phone Number — a physical invariant

Letter Combinations of a Phone Number uses Badger as the scene owner. The 2 and 3 dials produce nine two-letter cards by contributing one mapped letter each.

```yaml
room:
  problem: "imp-36-letter-combinations-of-a-phone-number"
  id: "backtracking-phone-letter-combinations-depth-v3-2026-10-27"
  source_room_id: "imp-36-letter-combinations-of-a-phone-number"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-phone-letter-combinations-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(4^d·d)"
    space: "O(d) auxiliary, excluding output"
    friction_model: "At digit index i, branch over every letter mapped from digits[i]; emit a card only after all digits are consumed, and return no cards for empty input."
  setting: "catacomb-maze-telephone-letter-switchboard"
  setting_line: "a catacomb telephone switchboard with a 2 dial marked abc, a 3 dial marked def, nine two-letter message cards, and branching brass contact wires"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "worn enamel on the 2 dial"
    - "tiny brass contact screws"
    - "frayed cloth wire sheaths"
    - "limestone grit in the switchboard seam"
    - "ink bleed on message cards"
  learner_inference:
    problem_name_question: "What task makes the 2 and 3 dials yield nine distinct two-letter cards?"
    domain_question: "Which recursive digit-index traversal chooses one mapped letter per dial?"
    physical_evidence: "The 2 dial has a,b,c sockets, the 3 dial has d,e,f sockets, and every one of their nine pairs occupies the result rack."
    reveal: "Letter Combinations of a Phone Number — DFS and Backtracking"
  depth_layout:
    foreground: "Badger stands by the 2 and 3 dials; Buffer holds an a tile, and Destiny offers a third digit only in the flank trap."
    midground: "The active Badger plugs one chosen letter wire into the next dial socket."
    background: "Exactly nine two-letter cards fill the far three-by-three rack."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: 'if len(digits) == 0 { return []string{} }; res := make([]string, 0); btLetters(digits, 0, "", &res)'
        visible_proof: "Badger sets dials 2 and 3 in the contact board."
        handoff: "Empty digits return an empty list."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "letters := phonePad[digits[idx]-'0']; for i := 0; i < len(letters); i++ { btLetters(digits, idx+1, path+string(letters[i]), res) }"
        visible_proof: "Badger connects one letter socket and leaves other branches available."
        handoff: "There are 3 choices at 2 and 3 at 3, so 3×3=9 cards."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if idx == len(digits) { *res = append(*res, path); return }; return res"
        visible_proof: "Nine distinct two-letter cards stand in the far rack, while an extra digit stays in Destiny's side door."
        handoff: "For 23, save ad, ae, af, bd, be, bf, cd, ce, cf and stop at two letters."
  causal_inference:
    visual_paradox: "two small telephone dials produce nine different two-letter cards while no dial is used twice within one card"
    constraint_question: "How does one mapped letter choice at each digit produce every phone spelling?"
    invariant_rule: "At digit index i, branch over every letter mapped from digits[i]; emit a card only after all digits are consumed, and return no cards for empty input."
    code_mapping: "letters := phonePad[digits[idx]-'0']; for i := 0; i < len(letters); i++ { btLetters(digits, idx+1, path+string(letters[i]), res) }"
    counterfactual:
      scenario: "What if Badger picked only the first letter on each dial?"
      consequence: "He would return ad alone and lose eight valid spellings."
  anchor:
    technique: "DFS over keypad letters per digit"
    performer: "badger"
    action: "Badger connects one dial-letter wire before advancing to the next digit."
    apparatus: "a catacomb telephone switchboard with a 2 dial marked abc, a 3 dial marked def, nine two-letter message cards, and branching brass contact wires"
    expression: "two small telephone dials produce nine different two-letter cards while no dial is used twice within one card"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding an a tile beside the 2 and 3 letter dials."
      face: "Eyes on the branching contact wires."
  witness: null
  data:
    representation: "Each digit dial carries its standard phone letters; each complete wire path records one letter string."
    input_sample: "digits=\"23\""
    solution_target: "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"] (any order)"
  visible_motion: "Only the middle Badger plugs one letter wire into a socket; the other echoes, Buffer, Destiny, and result rack remain frozen."
  sensory_tells:
    - "The engaged contact wire shows a small vibration bend."
    - "A tiny chalk dust puff hangs at the active socket."
  event_effects:
    - event: "The recursion consumes both digits of 23."
      evidence: "The 2 dial offers a,b,c and the 3 dial offers d,e,f, so nine two-letter paths reach idx==len(digits)."
      effect: "Save each completed two-letter card and return without following another dial."
  trap:
    wrong_approach: "Keep adding a third dial letter after the two input digits are consumed."
    manifestation: "Destiny offers a clay 4 tile beside a completed ad card from the boarded flank door; the idx==len(digits) guard saves ad and returns."
```

The reviewed 1536×1024 plate remains a local test candidate. Its nine exact output cards, completed-path trap, and two complete Medium rug stripes were checked at full and card size.
