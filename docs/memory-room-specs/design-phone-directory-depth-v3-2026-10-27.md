# Phone Directory — a family-sized physical invariant

Canonical ben acts alone in the family address-book nook with a brass exact-number rack and branching digit-door hallway. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-phone-directory"
  id: "design-phone-directory-depth-v3-2026-10-27"
  source_room_id: "prep-design-phone-directory"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-phone-directory-depth-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(d) add, O(1) lookup, O(p+k) suggest"
    space: "O(total stored digit-prefix names)"
    friction_model: "An exact brass key is one direct reach; prefix lookup walks only the digit corridor length before reading stored names."
  setting: "tile-weavers-gallery-family-address-nook"
  setting_line: "the family address-book nook with a brass exact-number rack and branching digit-door hallway"
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What address book yields one exact contact or every contact sharing the start of a phone number?"
    domain_question: "What search domain follows shared starting digits through branching doors?"
    physical_evidence: "One exact-number rack, branching digit doors, names pinned at every ancestor pocket, and a shared prefix pocket holding several contacts."
    reveal: "Phone Directory — Contact Search"
  depth_layout:
    foreground: "A separate brass tag is ready for one-contact lookup."
    midground: "The shared 12 pocket holds Alice before Bob; both names were filed at this ancestor door."
    background: "Ben lifts Alice from the 12 pocket while Bob remains; the 3 and 4 leaves each hold one name."
  implementation_sequence:
    performer: "ben"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "pd.contacts[number]=name; name,ok:=pd.contacts[number]"
        visible_proof: "A separate brass tag is ready for one-contact lookup."
        handoff: "Every number is added once; lookup reads the map directly."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "node:=pd.root; node.names=append(node.names,name); for i:=0;i<len(number);i++ { ch:=number[i]; if node.children[ch]==nil { node.children[ch]=&phoneNode{children:map[byte]*phoneNode{}} }; node=node.children[ch]; node.names=append(node.names,name) }"
        visible_proof: "The shared 12 pocket holds Alice before Bob; both names were filed at this ancestor door."
        handoff: "Creating missing child nodes and appending in arrival order gives each prefix its complete ordered list."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "node:=pd.root; for i:=0;i<len(prefix);i++ { ch:=prefix[i]; if node.children[ch]==nil { return []string{} }; node=node.children[ch] }; return append([]string{},node.names...)"
        visible_proof: "Ben lifts Alice from the 12 pocket while Bob remains; the 3 and 4 leaves each hold one name."
        handoff: "A missing child returns an empty list; an empty prefix reads the root list."
  causal_inference:
    visual_paradox: "stopping at an early door reveals all later contacts in their arrival order without searching every leaf"
    constraint_question: "Why can Ben stop at an early door instead of searching all distant leaves?"
    invariant_rule: "Every trie node, root included, stores the names of all contacts passing through it in insertion order; the exact map separately answers one-number lookup."
    code_mapping: "node:=pd.root; node.names=append(node.names,name); for i:=0;i<len(number);i++ { ch:=number[i]; if node.children[ch]==nil { node.children[ch]=&phoneNode{children:map[byte]*phoneNode{}} }; node=node.children[ch]; node.names=append(node.names,name) }"
    counterfactual:
      scenario: "What if Ben pinned each name only at its final door?"
      consequence: "A shorter-prefix suggestion would appear empty even when matching contacts exist farther along the hall."
  anchor:
    technique: "exact-number hash map beside insertion-ordered digit trie"
    performer: "ben"
    action: "Ben lifts Alice from the shared 12 pocket while Bob remains behind it."
    apparatus: "the family address-book nook with a brass exact-number rack and branching digit-door hallway"
    expression: "Ben lifts the first name from the shared digit-door pocket; the second name is already waiting behind it."
  witness: null
  data:
    representation: "One exact-number rack, branching digit doors, names pinned at every ancestor pocket, and a shared prefix pocket holding several contacts."
    input_sample: "add 123→Alice; add 124→Bob; lookup 123; suggest 12"
    solution_target: "lookup Alice; suggest [Alice,Bob] in insertion order"
  visible_motion: "Ben lifts Alice from the shared 12 pocket while Bob remains behind it."
  sensory_tells:
    - "A paper card rustles at the shared prefix pocket."
    - "Chalk dust catches at the brass exact-number key rack."
  event_effects:
    - event: "Ben files a second contact through an existing shared prefix door."
      evidence: "The early pocket already holds one card when he adds the next."
      effect: "A suggestion that stops at that door returns both names in arrival order."
  trap: "A missing child branch ends at Destiny's cobwebbed side door with no contact pocket; the prefix lookup returns an empty list."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
