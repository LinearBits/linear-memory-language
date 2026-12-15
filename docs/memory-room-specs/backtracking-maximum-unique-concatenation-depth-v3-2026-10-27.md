# Maximum Length of a Concatenated String with Unique Characters — a physical invariant

Maximum Length of a Concatenated String with Unique Characters uses Badger as the scene owner. un joins iq into a four-letter ribbon while ue is blocked because it would reuse u.

```yaml
room:
  problem: "imp-37-maximum-length-of-a-concatenated-string-with-uni"
  id: "backtracking-maximum-unique-concatenation-depth-v3-2026-10-27"
  source_room_id: "imp-37-maximum-length-of-a-concatenated-string-with-uni"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-maximum-unique-concatenation-buffer-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(2^m·m) after mask construction"
    space: "O(m) recursion, excluding masks"
    friction_model: "Discard a word with its own duplicate letter; carry a used-letter bitmask and include only a spool whose mask has no overlap, then maximize total length."
  setting: "catacomb-maze-unique-letter-ribbon-vault"
  setting_line: "a catacomb ribbon vault with word spools un, iq, ue, a 26-letter brass peg board, an overlap alarm, and a four-letter winner ribbon"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "loose wool fibers on word spools"
    - "brass peg wear marks"
    - "chalk scuff by the overlap alarm"
    - "slate dust inside the vault arch"
    - "frayed ribbon cut ends"
  learner_inference:
    problem_name_question: "How can Badger reject overlapping letters before joining a word spool?"
    domain_question: "How can Badger reject overlapping letters before joining a word spool?"
    physical_evidence: "a catacomb ribbon vault with word spools un, iq, ue, a 26-letter brass peg board, an overlap alarm, and a four-letter winner ribbon"
    reveal: "Maximum Length of a Concatenated String with Unique Characters — Bitmask Backtracking"
  depth_layout:
    foreground: "Badger lays out un, iq, and ue spools with an empty letter board; Buffer holds a u tile below all three visible spools."
    midground: "He tests mask overlap before joining the next spool."
    background: "The four-letter unique ribbon wins while the overlapping spool remains barred."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var masks []uint; for _,s:=range arr { mask:=uint(0); dup:=false; for i:=0;i<len(s);i++ { bit:=uint(1)<<(s[i]-'a'); if mask&bit>0 { dup=true; break }; mask|=bit }; if !dup { masks=append(masks,mask) } }"
        visible_proof: "Badger marks each spool's letters on a brass peg board."
        handoff: "For un, iq, ue, each individual spool is valid."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "cnt:=bits.OnesCount(path); if cnt>*res { *res=cnt }; for i:=idx;i<len(masks);i++ { if path&masks[i]==0 { btMaxLength(masks,i+1,path|masks[i],res) } }"
        visible_proof: "Badger tests ue against a lit u peg and leaves it unjoined."
        handoff: "un+iq forms uniq; un+ue is barred because both contain u. Count the set bits in the used-letter mask for the best length."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "res:=0; btMaxLength(masks,0,0,&res); return res"
        visible_proof: "A four-letter unique ribbon rests under the far winner lamp."
        handoff: "For [un,iq,ue], the maximum unique concatenation length is 4."
  causal_inference:
    visual_paradox: "un joins iq into a four-letter ribbon while ue is blocked because it would reuse u"
    constraint_question: "How can Badger reject overlapping letters before joining a word spool?"
    invariant_rule: "Discard a word with its own duplicate letter; carry a used-letter bitmask and include only a spool whose mask has no overlap, then maximize total length."
    code_mapping: "cnt:=bits.OnesCount(path); if cnt>*res { *res=cnt }; for i:=idx;i<len(masks);i++ { if path&masks[i]==0 { btMaxLength(masks,i+1,path|masks[i],res) } }"
    counterfactual:
      scenario: "What if Badger joined ue after un without checking the peg board?"
      consequence: "The resulting ribbon would repeat u and violate the distinct-character rule."
  anchor:
    technique: "include-or-skip DFS with 26-bit uniqueness mask"
    performer: "badger"
    action: "Badger presses a word spool against the letter peg board before joining it."
    apparatus: "a catacomb ribbon vault with word spools un, iq, ue, a 26-letter brass peg board, an overlap alarm, and a four-letter winner ribbon"
    expression: "un joins iq into a four-letter ribbon while ue is blocked because it would reuse u"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a u tile below the three visible input word spools."
      face: "Eyes on the shared-u overlap peg."
  witness: null
  data:
    representation: "Each word spool contributes its letters as a 26-bit mask; lit pegs indicate letters already used."
    input_sample: "arr=[\"un\",\"iq\",\"ue\"]"
    solution_target: "4"
  visible_motion: "Only the middle Badger echo performs the active step: Badger presses a word spool against the letter peg board before joining it. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The shared-u peg rings a tiny alarm when ue touches un."
    - "The accepted four-letter ribbon slides smoothly through the brass guide."
  event_effects:
    - event: "Keep the longest legal ribbon"
      evidence: "A four-letter unique ribbon rests under the far winner lamp."
      effect: "The best reachable path length is the answer."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
