# Design In-Memory File System — File Systems / trie

A test-only Design Memory Room. The scene asks the learner to infer its name and domain before revealing the implementation.

```yaml
room:
  problem: prep-design-design-in-memory-file-system
  id: design-in-memory-file-system-depth-v3-2026-10-27
  source_room_id: prep-design-design-in-memory-file-system
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: /assets/memory-scene-previews/design-in-memory-file-system-depth-v7-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Hard
  setting: grand-spiral-stairwell-family-cabinet
  setting_line: "Human boy Link with goggles, green jacket, and belt chains follows nested family drawers, then slips a new recipe page behind old pages in one leaf drawer."
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Root cabinet and unopened path-segment drawers."
    midground: "A sequence of one-child-at-a-time drawers reaches the intended leaf."
    background: "One file drawer holds older recipe pages followed by the newly appended page; a /family rack visibly lists apple, m, zoo in lexical order."
  texture_details:
    - "brass drawer pulls"
    - "fibrous recipe paper"
    - "worn cabinet wood grain"
    - "woven hall rug"
    - "small plant leaves"
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "The rooted nested drawers, ordered sibling slots, and append-only sheet stack cue path traversal, directory listing, and in-memory file writes."
    reveal_problem: "Design In-Memory File System"
    reveal_domain: "File Systems / trie"
  causal_inference:
    visual_paradox: "A distant file grows longer while no sibling drawer changes and its old pages remain first."
    constraint_question: "What route singles out that drawer, and why do the older pages remain?"
    invariant_rule: "Each absolute path is a root-to-node sequence of nonempty segments; writing appends to the final file node without replacing existing content."
    code_mapping: "node := fs.ensureDir(filePath); node.isFile = true; node.content += content"
    counterfactual:
      scenario: "What if Link replaced the contents rather than appending?"
      consequence: "After writing hello then world to one file, the read would lose hello."
  anchor:
    technique: "File Systems / trie"
    performer: link
    action: "slide one new recipe page behind the older file pages"
    apparatus: "root cabinet, nested child drawers, ordered folder slots, and one file leaf"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "slide one new recipe page behind the older file pages"
  sensory_tells:
    - "one paper edge flutter as the new page enters the file drawer"
    - "tiny brass drawer-bell vibration"
  event_effects: []
  data:
    representation: "drawer per path segment, sheet stack per file content"
    input_sample: "mkdir('/a/b'); add('/a/b/c','hello'); add('/a/b/c',' world'); read('/a/b/c'); ls('/family') after children zoo, apple, m"
    solution_target: "read returns hello world; directory listing returns [apple,m,zoo]"
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if _, ok := cur.children[part]; !ok { cur.children[part] = &fsNode{children: map[string]*fsNode{}} }; cur = cur.children[part]"
        visible_proof: "Root cabinet and unopened path-segment drawers."
        handoff: "Follow each nonempty slash-separated segment to its child drawer."
      - zone: midground
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "node := fs.ensureDir(filePath); node.isFile = true; node.content += content"
        visible_proof: "A sequence of one-child-at-a-time drawers reaches the intended leaf."
        handoff: "Append each new page behind the existing file pages."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if node.isFile { clean := strings.TrimSuffix(path, \"/\"); parts := strings.Split(clean, \"/\"); return []string{parts[len(parts)-1]} }; sort.Strings(res); return res"
        visible_proof: "The physical /family card rack reads apple, m, zoo from left to right while the file drawer keeps older recipe pages before the new one."
        handoff: "List directory children in sorted name order while file content retains append order."
  trap: "Destiny holds two blank child-drawer tabs beside the recipe file, but neither fits; the file guard returns only the basename recipe."
```

The input and answer above are the technical trace. The painting uses physical props instead of printed numbers.
