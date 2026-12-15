# Decode Numbers — a physical invariant

Decode Numbers uses Badger as the scene owner. The same 226 strip produces three letters-only messages because several dictionary keys match its successive prefixes.

```yaml
room:
  problem: "imp-30-decode-numbers"
  id: "backtracking-decode-numbers-depth-v3-2026-10-27"
  source_room_id: "imp-30-decode-numbers"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-decode-numbers-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Hard"
  complexity:
    time: "O(2^n·n) worst case"
    space: "O(n) auxiliary, excluding output"
    friction_model: "At each position, compare the remaining prefix with every dictionary key; recurse only on matching keys and stop when all input digits are consumed."
  setting: "catacomb-maze-digit-key-postal-alcove"
  setting_line: "a catacomb postal cipher desk with three digit tiles, a one-or-two-tile key gate, alphabet pigeonholes, and three decoded message slips"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "worn paper fibers at the digit-strip cuts"
    - "ink smudges around alphabet pigeonholes"
    - "tiny brass gate teeth"
    - "rough slate on the sorting desk"
    - "wax crumbs beneath sealed message slips"
  learner_inference:
    problem_name_question: "What task turns the same 226 digit strip into bbf, bz, and vf?"
    domain_question: "Which recursive dictionary-prefix search explains the three routes?"
    physical_evidence: "The 2, 22, and 26 physical keys match different prefixes of one attached strip, and the finished slips occupy three separate bins."
    reveal: "Decode Numbers — DFS and Backtracking"
  depth_layout:
    foreground: "Badger presents the attached 226 strip; Buffer watches, and a flank trap offers an extra digit after completion."
    midground: "The active Badger slides the 26 prefix into a matching dictionary slot, which yields z."
    background: "Exactly three decoded slips bbf, bz, and vf sit in separate bins."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if dict == nil { dict = make(map[string]byte); for i := 1; i <= 26; i++ { dict[strconv.Itoa(i)] = byte('a' + i - 1) } }; res := make([]string, 0)"
        visible_proof: "Badger places the 226 strip at the postal cutting gate."
        handoff: "The default dictionary contains text keys 1 through 26, so 2, 22, and 26 can match the 226 strip at different positions."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for key, ch := range dict { if idx+len(key) <= len(s) && s[idx:idx+len(key)] == key { btDecode(s, idx+len(key), path+string(ch), dict, res) } }"
        visible_proof: "Badger slides the adjacent 26 pair through its matching dictionary slot and receives z."
        handoff: "For 226, the cuts 2|2|6, 2|26, and 22|6 all work."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if idx == len(s) { *res = append(*res, path); return }; return res"
        visible_proof: "Three lowercase message slips rest in separate far bins; no fourth input digit remains."
        handoff: "The completed paths return bbf, bz, and vf; the base case saves each path and prevents another dictionary lookup."
  causal_inference:
    visual_paradox: "one 226 strip produces three different letters-only slips while the dictionary gate accepts only keys matching the current prefix"
    constraint_question: "Why does the 26 pair yield z while the same strip can also begin with 2 or 22?"
    invariant_rule: "The recursion consumes exactly one matching dictionary key at the current prefix, appends its mapped letter, and saves a message only when every digit is consumed."
    code_mapping: "if idx+len(key) <= len(s) && s[idx:idx+len(key)] == key { btDecode(s, idx+len(key), path+string(ch), dict, res) }"
    counterfactual:
      scenario: "What if Badger always cut one digit instead of testing matching dictionary keys?"
      consequence: "He would recover bbf but miss the valid bz and vf paths."
  anchor:
    technique: "DFS over valid one- and two-digit dictionary keys"
    performer: "badger"
    action: "Badger slides the adjacent 26 pair through its matching dictionary slot."
    apparatus: "a catacomb postal cipher desk with three digit tiles, a one-or-two-tile key gate, alphabet pigeonholes, and three decoded message slips"
    expression: "The same 226 strip yields three messages because its prefixes match different dictionary keys."
  support:
    - owner: buffer
      performer: buffer
      doing: "Watching the 226 input and dictionary gate while Badger tests matching keys."
      face: "Eyes on the postal key gate."
  witness: null
  data:
    representation: "The digit strip is the input; one- or two-tile cuts map to a through z, and finished slips are decoded strings."
    input_sample: "digits=\"226\""
    solution_target: "[\"bbf\",\"bz\",\"vf\"] (any order)"
  visible_motion: "Only the middle Badger slides the 26 pair through its matching key slot; the other echoes, Buffer, and Destiny remain fixed."
  sensory_tells:
    - "The brass key gate shows a small vibration ripple as 26 enters."
    - "Paper dust hangs beside the newly ejected z tile."
  event_effects:
    - event: "A matching-key path consumes all three digits."
      evidence: "The paths 2|2|6, 2|26, and 22|6 each reach idx==len(s) for 226."
      effect: "The base case saves bbf, bz, or vf and returns before another lookup."
  trap:
    wrong_approach: "Continue searching for another key after the 226 strip is fully consumed."
    manifestation: "Destiny offers a fourth digit from the boarded flank door beside a completed slip; idx==len(s) saves the message and returns with no input left to read."
```

The reviewed 1536×1024 plate remains a local test candidate. Its key matching, three outputs, base-case trap, and three complete Hard rug stripes were checked at full and card size.
