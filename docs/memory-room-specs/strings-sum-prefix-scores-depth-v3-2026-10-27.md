# Sum of Prefix Scores of Strings — a physical invariant in a Tile Weaver Gallery seedling conservatory with a physical branching prefix tree and score trays

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-sum-of-prefix-scores-of-strings
  id: strings-sum-prefix-scores-depth-v3-2026-10-27
  source_room_id: prep-strings-sum-of-prefix-scores-of-strings
  source_problem_id: prep-strings-sum-of-prefix-scores-of-strings
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-sum-prefix-scores-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(total input characters)
    space: O(total input characters)
    friction_model: Buffer inserts four word tags, increments every shared prefix
      branch, then gathers counts per word path.
  setting: tile-weavers-gallery
  setting_line: a Tile Weaver Gallery seedling conservatory with a physical
    branching prefix tree and score trays
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does ABC score 5 among four words?
    domain_question: How many complete words visit each prefix node on the A branch?
    physical_evidence: ABC earns five points although it is only one of four complete input words.
    reveal: Sum of Prefix Scores of Strings — Trie counts along each word path
  depth_layout:
    foreground: Four hanging word tags are ABC, AB, BC, and B.
    midground: A has 2 visits, AB has 2, ABC has 1; B has 2 and BC has 1.
    background: ABC gathers 2+2+1=5; AB gets 4; BC gets 3; B gets 2.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: type node struct { ch [26]*node; count int }; root := &node{}
        visible_proof: Four hanging word tags are ABC, AB, BC, and B.
        handoff: 'Full verified input: words=["abc","ab","bc","b"]. The target answer in
          input order is [5,4,3,2].'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: >-
          for _, w := range words { cur := root;
          for i := 0; i < len(w); i++ { c := w[i]-'a';
          if cur.ch[c] == nil { cur.ch[c] = &node{} };
          cur = cur.ch[c]; cur.count++ } }
        visible_proof: A has 2 visits, AB has 2, ABC has 1; B has 2 and BC has 1.
        handoff: Every inserted word increments each node it enters, including the node
          at its own complete spelling.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >-
          res := make([]int, len(words)); for i, w := range words { cur := root;
          for j := 0; j < len(w); j++ { cur = cur.ch[w[j]-'a'];
          res[i] += cur.count } }; return res
        visible_proof: ABC gathers 2+2+1=5; AB gets 4; BC gets 3; B gets 2.
        handoff: For ["abc","ab","bc","b"], return [5,4,3,2], one score per input word.
  causal_inference:
    visual_paradox: ABC earns five points although it is only one of four complete input words.
    constraint_question: Why does the ABC tray collect 2, 2, and 1 rather than only
      its own terminal count?
    invariant_rule: Each prefix scores the number of words sharing its trie node;
      sum those node counts along the word path.
    code_mapping: cur = cur.ch[c]; cur.count++
    counterfactual:
      scenario: What if Buffer counted only the terminal node of each word?
      consequence: ABC would score 1 instead of summing the three prefix populations to 5.
  anchor:
    technique: Trie counts along each word path
    performer: buffer
    action: Buffer adds three prefix-counter groups for the ABC word.
    apparatus: a Tile Weaver Gallery seedling conservatory with a physical branching
      prefix tree and score trays
    expression: ABC earns five points although it is only one of four complete input words.
  witness: null
  data:
    representation: a Tile Weaver Gallery seedling conservatory with a physical
      branching prefix tree and score trays
    input_sample: words=["abc","ab","bc","b"]
    solution_target: "[5,4,3,2] in input order"
  visible_motion: Buffer gathers the A, AB, and ABC branch counters into the ABC score tray.
  sensory_tells:
    - Brass counter tokens chime as Buffer adds them to the ABC tray.
    - Moist leaves brush the tiny carved branches.
  event_effects: []
  subordinate_texture_details:
    - Soil grains
    - Wood bark chips
    - Brass screw heads
    - Twine knots
    - Leaf veins
    - Glass condensation
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
