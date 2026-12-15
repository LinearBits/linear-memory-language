# Remove Duplicate Contacts — Bruno's physical invariant

Bruno links address-book cards on repeated email tags, then chooses the last unchanged card in each linked group. The groups leave the desk in the order their first card appeared.

```yaml
room:
  problem: "prep-hash-maps-remove-duplicate-contacts"
  id: "graph-remove-duplicate-contacts-depth-v3-2026-10-27"
  source_room_id: "prep-hash-maps-remove-duplicate-contacts"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-remove-duplicate-contacts-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(E · α(C) + C)"
    space: "O(E + C)"
    friction_model: "Each email is touched once at the address index, each repeated tag makes an almost-flat union, and the final scan is a single pass through cards."
  setting: "tile-weavers-gallery-family-address-book-desk"
  setting_line: "a family address-book desk with contact cards, repeated email tags, DSU cords, and a two-card survivor tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "deckle edges on contact cards"
    - "tiny brass address-index screws"
    - "woven fibers in Bruno's UNO tee"
    - "pencil smudges on the order rail"
    - "paper dust under older cards"
  learner_inference:
    problem_name_question: "Why do the latest two cards survive while their groups keep the earliest ordering?"
    domain_question: "How does a shared-email index and DSU preserve transitive identity?"
    physical_evidence: "Original contact cards, repeated email-tag slips, two linked clusters, and a two-card survivor tray in first-group order."
    reveal: "Remove Duplicate Contacts — Union Find"
  depth_layout:
    foreground: "The first small Bruno echo records original cards and their email slips in input order."
    midground: "The middle echo joins contact roots whenever an email tag recurs."
    background: "The final full-size Bruno selects each group's latest original card and retains group first-appearance order."
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "emailOwner := make(map[string]int); byID := make(map[int]Contact)"
        visible_proof: "Four unchanged contact cards retain their own email slips."
        handoff: "The email index points to the first card that claimed each address."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if owner, ok := emailOwner[e]; ok { union(c.ID, owner) } else { emailOwner[e] = c.ID }"
        visible_proof: "Bruno clips matching-email cards into DSU clusters without altering their contents."
        handoff: "Contacts 1 and 2 share b@x; contacts 3 and 4 share c@x."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "seen := make(map[int]bool); var out []Contact; for _, c := range contacts { root := find(c.ID); if seen[root] { continue }; seen[root] = true; out = append(out, byID[root]) }; return out"
        visible_proof: "Only the topmost last card from each cluster enters the survivor tray, in first-group order."
        handoff: "The sample returns original contact 2 with [b@x], then original contact 4 with [c@x,d@x]."
  causal_inference:
    visual_paradox: "the later card wins inside each group while the groups themselves preserve their earlier input order"
    constraint_question: "How can Bruno merge contacts transitively yet emit unchanged cards using two different ordering rules?"
    invariant_rule: "Each later contact that matches an earlier email becomes its merged group's root; after all unions, scanning contacts in input order emits each root once, so output uses first group order and the latest original card."
    code_mapping: "parent := make(map[int]int); emailOwner := make(map[string]int); byID := make(map[int]Contact); if owner, ok := emailOwner[e]; ok { union(c.ID, owner) } else { emailOwner[e] = c.ID }; seen := make(map[int]bool); var out []Contact; for _, c := range contacts { root := find(c.ID); if seen[root] { continue }; seen[root] = true; out = append(out, byID[root]) }; return out"
    counterfactual:
      scenario: "What if Bruno emitted a card as soon as its email first appeared?"
      consequence: "A later contact in that same group would fail to replace it, violating the last-contact rule."
  anchor:
    technique: "email-owner hash index plus DSU and last-member selection"
    performer: "bruno"
    action: "Bruno places the last original card of a connected contact group into the output tray."
    apparatus: "address index, original contact cards, repeated email slips, leader cords, and survivor tray"
    expression: "Two latest cards survive without having their attached email slips merged or rewritten."
  witness: null
  data:
    representation: "Each contact card is a DSU node; an email-tag match is an identity edge; the whole original card is the output object."
    input_sample: "contacts=[{id:1,emails:[a@x,b@x]},{id:2,emails:[b@x]},{id:3,emails:[c@x]},{id:4,emails:[c@x,d@x]}]"
    solution_target: "[{ID:2,Emails:[b@x]},{ID:4,Emails:[c@x,d@x]}]"
  visible_motion: "Only Bruno's final hand places one survivor card; the other echoes and group cords remain still."
  sensory_tells:
    - "A brass address-index clip vibrates after the repeated tag snaps in."
    - "Paper dust floats above an older card tucked under its leader."
  event_effects:
    - event: "A repeated email tag points to an earlier card."
      evidence: "Bruno unions the two card roots."
      effect: "At final scan the later original card becomes that group's survivor."
  difficulty_rug: "One neutral jute rug under Bruno's workbench has two countable dark border stripes for Medium."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs remain legible in the interactive stages while the handcrafted props carry the inference rule.

