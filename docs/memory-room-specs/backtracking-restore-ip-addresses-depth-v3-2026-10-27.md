# Restore IP Addresses — a physical invariant

Restore IP Addresses uses Badger as the scene owner. three dot dividers cut one fixed digit strip into exactly two legal four-chamber addresses while all other cuts jam at zero or 255 gates.

```yaml
room:
  problem: "imp-40-restore-ip-addresses"
  id: "backtracking-restore-ip-addresses-depth-v3-2026-10-27"
  source_room_id: "imp-40-restore-ip-addresses"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-restore-ip-addresses-buffer-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(3^4) branch patterns"
    space: "O(4) auxiliary, excluding output"
    friction_model: "Choose four consecutive 1–3 digit segments, reject leading-zero multi-digit segments and values above 255, and emit only when the entire input is consumed."
  setting: "catacomb-maze-four-chamber-address-router"
  setting_line: "a catacomb mail router with one unbroken 25525511135 digit strip, three movable brass dot dividers, four octet chambers, and two addressed envelopes"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "torn paper edge on the digit strip"
    - "brass divider scratches"
    - "ink stains on address envelopes"
    - "grit in the octet gate slots"
    - "cold limestone pores around the router"
  learner_inference:
    problem_name_question: "How can Badger place exactly three dots without reordering digits and reject invalid octets early?"
    domain_question: "How can Badger place exactly three dots without reordering digits and reject invalid octets early?"
    physical_evidence: "a catacomb mail router with one unbroken 25525511135 digit strip, three movable brass dot dividers, four octet chambers, and two addressed envelopes"
    reveal: "Restore IP Addresses — DFS and Backtracking"
  depth_layout:
    foreground: "Badger presents the unbroken eleven-digit strip and three dot dividers; Buffer holds a 2 tile beside the input."
    midground: "He tries segments of length one to three, rejecting invalid octets."
    background: "Two valid addressed envelopes rest in the far mail tray."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if len(digits)>12 { return []string{} }; res:=make([]string,0); btIP(digits,0,0,\"\",&res)"
        visible_proof: "Badger lays the intact 25525511135 strip beside three brass dividers."
        handoff: "The input 25525511135 needs exactly three dots and four valid octets."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if dots==3 { if btValidIPPart(s[idx:]) { *res=append(*res,path+\".\"+s[idx:]) }; return }; for i:=idx;i<len(s);i++ { if i>idx&&s[idx]=='0' { break }; part:=s[idx:i+1]; if !btValidIPPart(part) { continue }; sep:=\".\"; if path==\"\" { sep=\"\" }; btIP(s,i+1,dots+1,path+sep+part,res) }"
        visible_proof: "Badger slides a divider after a legal octet while a too-large cut jams the gate."
        handoff: "Each partial piece passes the IPv4 guard; the suffix after the third dot confirms a full address."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "Two full valid addresses rest on separate envelopes in the far tray."
        handoff: "Return 255.255.11.135 and 255.255.111.35."
  causal_inference:
    visual_paradox: "three dot dividers cut one fixed digit strip into exactly two legal four-chamber addresses while all other cuts jam at zero or 255 gates"
    constraint_question: "How can Badger place exactly three dots without reordering digits and reject invalid octets early?"
    invariant_rule: "Choose four consecutive 1–3 digit segments, reject leading-zero multi-digit segments and values above 255, and emit only when the entire input is consumed."
    code_mapping: "if dots==3 { if btValidIPPart(s[idx:]) { *res=append(*res,path+\".\"+s[idx:]) }; return }; for i:=idx;i<len(s);i++ { if i>idx&&s[idx]=='0' { break }; part:=s[idx:i+1]; if !btValidIPPart(part) { continue }; sep:=\".\"; if path==\"\" { sep=\"\" }; btIP(s,i+1,dots+1,path+sep+part,res) }"
    counterfactual:
      scenario: "What if Badger accepted a segment 256 or 01?"
      consequence: "He would file an invalid IPv4 address even though all four chambers were filled."
  anchor:
    technique: "four-segment DFS with IPv4 validity pruning"
    performer: "badger"
    action: "Badger slides a brass dot divider after a legal one- to three-digit octet."
    apparatus: "a catacomb mail router with one unbroken 25525511135 digit strip, three movable brass dot dividers, four octet chambers, and two addressed envelopes"
    expression: "three dot dividers cut one fixed digit strip into exactly two legal four-chamber addresses while all other cuts jam at zero or 255 gates"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a 2 tile beside the intact 25525511135 digit strip."
      face: "Eyes on the octet divider gate."
  witness: null
  data:
    representation: "The digit strip is never rearranged; three dividers create four octet chambers, each accepting 0..255 without leading zeros."
    input_sample: "digits=\"25525511135\""
    solution_target: "[\"255.255.11.135\",\"255.255.111.35\"] (any order)"
  visible_motion: "Only the middle Badger echo performs the active step: Badger slides a brass dot divider after a legal one- to three-digit octet. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A legal segment slides into a chamber with a crisp brass click."
    - "An over-255 segment stops with a dull gate thud."
  event_effects:
    - event: "File two full addresses"
      evidence: "Two full valid addresses rest on separate envelopes in the far tray."
      effect: "Only paths with four octets and no leftover digits become outputs."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
