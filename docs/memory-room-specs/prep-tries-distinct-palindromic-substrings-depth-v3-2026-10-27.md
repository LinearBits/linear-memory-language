# Find Distinct Palindromic Substrings — a physical invariant

Find Distinct Palindromic Substrings uses Buffer as the scene owner. the letter a appears in several substring positions, but the path spelling a is shared and must count only once

```yaml
room:
  problem: "prep-tries-find-distinct-palindromic-sub"
  id: "prep-tries-distinct-palindromic-substrings-depth-v3-2026-10-27"
  source_room_id: "prep-tries-find-distinct-palindromic-sub"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-tries-distinct-palindromic-substrings-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(n³) worst case"
    space: "O(n²)"
    friction_model: "Insert every suffix path into one trie; each unique node path spells one substring, so count a path only if it reads the same backward and forward."
  setting: "tile-weavers-gallery-distinct-palindromic-substrings"
  setting_line: "a tile-weaver gallery where the four-letter ribbon aaba branches into a handmade suffix trie of woven paths, with four mirrored felt badges for a, aa, aba, and b"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed a-thread fibers"
    - "tiny brass branch pins"
    - "felt mirror badge fuzz"
    - "inked path tags"
    - "polished tile-rail wear"
  learner_inference:
    problem_name_question: "How can Buffer count different palindromic substring spellings without counting repeated occurrences?"
    domain_question: "How can Buffer count different palindromic substring spellings without counting repeated occurrences?"
    physical_evidence: "a tile-weaver gallery where the four-letter ribbon aaba branches into a handmade suffix trie of woven paths, with four mirrored felt badges for a, aa, aba, and b"
    reveal: "Find Distinct Palindromic Substrings — suffix trie path enumeration with palindrome test"
  depth_layout:
    foreground: "The source ribbon aaba fans into suffix starts aaba, aba, ba, a."
    midground: "Shared trie nodes merge repeated a paths while mirrored badges mark a, aa, aba, b."
    background: "The four unique palindrome badges are collected into one tray."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "for i := 0; i < len(s); i++ { node := root; for j := i; j < len(s); j++ { ch := rune(s[j]); if node.children[ch] == nil { node.children[ch] = newSuffixTrieNode() }; node = node.children[ch] } }"
        visible_proof: "Buffer threads the four suffix ribbons through shared pins."
        handoff: "For aaba, suffix starts are aaba, aba, ba, a."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for ch, child := range node.children { count += findPaliSub(child, s+string(ch), seen) }"
        visible_proof: "Buffer follows each branch once and tests its spelling."
        handoff: "The a path is shared; aa, aba, and b have their own mirrored paths."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if isPalindrome(s) && s != \"\" && !seen[s] { seen[s] = true; count++ }; return count"
        visible_proof: "Buffer sets four unique badges in the tray."
        handoff: "a, aa, aba, b pass; the distinct count is 4."
  causal_inference:
    visual_paradox: "the letter a appears in several substring positions, but the path spelling a is shared and must count only once"
    constraint_question: "How can Buffer count different palindromic substring spellings without counting repeated occurrences?"
    invariant_rule: "Insert every suffix path into one trie; each unique node path spells one substring, so count a path only if it reads the same backward and forward."
    code_mapping: "if isPalindrome(s) && s != \"\" && !seen[s] { seen[s] = true; count++ }"
    counterfactual:
      scenario: "What if Buffer counted every matching substring occurrence separately?"
      consequence: "The repeated a positions would inflate the distinct count."
  anchor:
    technique: "suffix trie path enumeration with palindrome test"
    performer: "buffer"
    action: "Buffer weaves all suffix paths through shared nodes and stamps only mirrored spellings."
    apparatus: "a tile-weaver gallery where the four-letter ribbon aaba branches into a handmade suffix trie of woven paths, with four mirrored felt badges for a, aa, aba, and b"
    expression: "the letter a appears in several substring positions, but the path spelling a is shared and must count only once"
  witness: null
  data:
    representation: "a tile-weaver gallery where the four-letter ribbon aaba branches into a handmade suffix trie of woven paths, with four mirrored felt badges for a, aa, aba, and b"
    input_sample: "s=\"aaba\""
    solution_target: "4; {a,aa,aba,b}"
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer weaves all suffix paths through shared nodes and stamps only mirrored spellings. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A reused suffix thread slips through an existing brass pin."
    - "Four mirrored badges tap into the collection tray."
  event_effects:
    - event: "Count mirrored paths"
      evidence: "Buffer sets four unique badges in the tray."
      effect: "Insert every suffix path into one trie; each unique node path spells one substring, so count a path only if it reads the same backward and forward."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
