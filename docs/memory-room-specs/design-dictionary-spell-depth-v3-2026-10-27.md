# Dictionary and Spell — Tries / prefix DFS

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-dictionary-and-spell
  id: design-dictionary-spell-depth-v3-2026-10-27
  source_room_id: prep-design-dictionary-and-spell
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/design-dictionary-spell-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: tile-weavers-gallery-letter-cabinet
  setting_line: "Buffer the green tortoise, wearing round glasses and his familiar gray cap, opens a shared letter drawer while complete-word drawers carry small bells."
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Loose letter tiles and the first common cabinet drawers."
    midground: "A shared prefix path reaches an open drawer with no terminal bell."
    background: "Alphabetically ordered deeper branches include complete-word bells."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "Shared letter drawers and distinct terminal bells point to a prefix tree; the alphabetic rail and limited slips identify ordered completion search."
    reveal_problem: "Dictionary and Spell"
    reveal_domain: "Tries / prefix DFS"
  causal_inference:
    visual_paradox: "A reachable drawer can fail exact-word search yet still lead to valid spelling suggestions."
    constraint_question: "Why does arriving at a drawer not prove a complete word was stored there?"
    invariant_rule: "A path through trie nodes proves a prefix; only a terminal flag proves an exact word, and ordered DFS finds its lexicographically earliest completions."
    code_mapping: "for _, ch := range word { if node.children[ch] == nil { return false }; node = node.children[ch] }; return node.word"
    counterfactual:
      scenario: "What if Buffer treated every reachable prefix as a stored word?"
      consequence: "After adding car and cat, search('ca') would wrongly return true."
  anchor:
    technique: "Tries / prefix DFS"
    performer: buffer
    action: "open the shared prefix drawer before visiting letter-ordered children"
    apparatus: "nested letter drawers, terminal bells, and ordered branch rails"
    expression: "Focused on the one constrained physical decision."
  witness:
    performer: badger
    reaction: Badger follows a red yarn thread down the c-a-r-d drawer branch and stops at its terminal bell.
    target_of_gaze: Buffer collects car and card in alphabetic DFS order before the two-word limit.
  visible_motion: "open the shared prefix drawer before visiting letter-ordered children"
  sensory_tells:
    - "soft drawer-wood scrape at Buffer's hand"
    - "tiny bell tremor visible at terminal drawers"
  event_effects: []
  data:
    representation: "one drawer per letter, one bell for a stored word ending"
    input_sample: "add car, card and cat; search ca; suggest ca with limit 2"
    solution_target: "false; [car,card]"
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if node.children[ch] == nil { node.children[ch] = &dictNode{children: map[rune]*dictNode{}} }; node = node.children[ch]; node.word = true"
        visible_proof: "Loose letter tiles and the first common cabinet drawers."
        handoff: "Add car, card and cat through a shared c-a trunk before the r and t branches."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for _, ch := range word { if node.children[ch] == nil { return false }; node = node.children[ch] }; return node.word"
        visible_proof: "A shared prefix path reaches an open drawer with no terminal bell."
        handoff: "The prefix ca has no terminal bell, so exact search returns false even while deeper words exist."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if len(out) >= limit { return }; if n.word { out = append(out, path) }; sort.Slice(letters, func(i,j int) bool { return letters[i] < letters[j] }); for _, ch := range letters { dfs(n.children[ch], path+string(ch)) }"
        visible_proof: "Alphabetically ordered deeper branches include complete-word bells."
        handoff: "Alphabetical DFS yields car then card and stops at limit two before cat."
  trap: "After car and card satisfy the two-word suggestion limit, Destiny offers a third cat bell that would exceed the requested limit."
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
