# Generate Parentheses — a physical invariant

Generate Parentheses uses Badger as the scene owner. Five three-pair ribbons remain balanced because a closing clasp needs an unmatched opening clasp.

```yaml
room:
  problem: "imp-34-generate-parentheses"
  id: "backtracking-generate-parentheses-depth-v3-2026-10-27"
  source_room_id: "imp-34-generate-parentheses"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-generate-parentheses-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(C_n·n)"
    space: "O(n) auxiliary, excluding output"
    friction_model: "Add an opening clasp while open<n; add a closing clasp only while close<open; emit when both counts equal n."
  setting: "catacomb-maze-balanced-clasp-bookbindery"
  setting_line: "a limestone catacomb bookbindery with three opening brass clasps, three closing clasps, a never-close-before-open gate, and five bound ribbon patterns"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "scuffed brass clasp hinges"
    - "frayed velvet ribbon ends"
    - "limestone dust on the bindery table"
    - "tiny wax flecks by the seal stamp"
    - "five distinct three-arch ribbon arrangements"
  learner_inference:
    problem_name_question: "What task produces exactly five balanced arrangements of three matching clasp pairs?"
    domain_question: "Which recursive open/close guards make every prefix repairable and stop at six clasps?"
    physical_evidence: "Six input clasps lead to five physically different nested-or-separate arch patterns, while an extra clasp remains behind Destiny's door."
    reveal: "Generate Parentheses — DFS and Backtracking"
  depth_layout:
    foreground: "Badger sees three opening and three closing clasps in the tray; Buffer holds an opening clasp."
    midground: "The active Badger attaches a closing clasp after an unmatched opening; an empty-prefix closing gate stays shut."
    background: "Five distinct three-pair brass arch configurations hang in the far rack; Destiny offers an extra clasp only in the flank trap."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: 'res := make([]string, 0); btParen(n, 0, 0, "", &res)'
        visible_proof: "Badger separates three opening from three closing brass clasps."
        handoff: "For n=3, each finished string must contain three '(' and three ')'."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: 'if open < n { btParen(n, open+1, close, path+"(", res) }; if close < open { btParen(n, open, close+1, path+")", res) }'
        visible_proof: "Badger closes one clasp only after its matching opening clasp is present."
        handoff: "The prefix guard prevents an invalid ')' from ever leading a path."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if len(path) == 2*n { *res = append(*res, path); return }; return res"
        visible_proof: "Five distinct three-arch arrangements hang in the far alcove: nested three, outer plus two inside, nested two then one, one then nested two, and three separate."
        handoff: "Return the five distinct balanced sequences recorded in the solution target."
  causal_inference:
    visual_paradox: "six identical clasp pieces form five different balanced three-pair structures, yet a closing clasp cannot lead the empty ribbon"
    constraint_question: "Why can Badger close a clasp only after an unmatched opening exists?"
    invariant_rule: "Add an opening clasp while open<n; add a closing clasp only while close<open; emit when both counts equal n."
    code_mapping: 'if open < n { btParen(n, open+1, close, path+"(", res) }; if close < open { btParen(n, open, close+1, path+")", res) }'
    counterfactual:
      scenario: "What if Badger could attach a closing clasp before any opening clasp?"
      consequence: "The ribbon would start with ')' and could never be a valid parenthesization."
  anchor:
    technique: "DFS with open-count and close-count prefix constraints"
    performer: "badger"
    action: "Badger adds a closing clasp only after an unmatched opening clasp gives it a mate."
    apparatus: "a limestone catacomb bookbindery with three opening brass clasps, three closing clasps, a never-close-before-open gate, and five bound ribbon patterns"
    expression: "five different three-pair ribbons remain balanced because a closing clasp is physically blocked until an opening clasp exists"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding one opening clasp beside the ribbon while Badger enforces the prefix guard."
      face: "Eyes on the next legal clasp."
  witness: null
  data:
    representation: "An opening brass clasp is '(' and a closing clasp is ')'; every finished ribbon has three of each."
    input_sample: "n=3"
    solution_target: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"] (any order)"
  visible_motion: "Only the middle Badger closes one clasp on the active ribbon; the other echoes, Buffer, Destiny, and finished rack remain frozen."
  sensory_tells:
    - "The active brass clasp shows a narrow vibration ripple."
    - "Limestone dust hangs below the work rail."
  event_effects:
    - event: "Three opening and three closing clasps are attached."
      evidence: "For n=3, five branches reach len(path)==6 while each prefix keeps close<=open."
      effect: "Copy each finished arrangement and return before adding a seventh clasp."
  trap:
    wrong_approach: "Keep adding clasps after a ribbon already has three matched pairs."
    manifestation: "Destiny offers a seventh clasp from a boarded flank door beside the five finished ribbons; the len(path)==2*n base case copies the six-clasp path and returns."
```

The reviewed 1536×1024 plate remains a local test candidate. Its five distinct physical nesting patterns, base-case trap, and two complete Medium rug stripes were checked at full and card size.
