# Number of Islands — a physical invariant in the Grid flood fill wing

The learner sees badger act in moss-and-water garden tile tray, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "number-of-islands"
  id: "free-number-of-islands-depth-v3-2026-10-27"
  source_room_id: "number-of-islands"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-number-of-islands-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(mn)"
    space: "O(mn) recursion worst case"
    friction_model: "The tray is scanned once and each land tile is flooded at most once."
  setting: "moss-and-water garden tile tray"
  setting_line: "moss-and-water garden tile tray"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How many separate land patches remain in the tray?"
    domain_question: "Which neighboring tiles belong to the same island?"
    physical_evidence: "One pressed moss tile makes a whole patch vanish from later counts."
    reveal: "Number of Islands — Grid flood fill"
  depth_layout:
    foreground: "A four-by-five tray shows the original moss and water pattern."
    midground: "Badger presses one moss tile into the water; its edge-connected patch drains."
    background: "Three separate patches are counted: left block, center singleton, right bent cluster."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "if grid[r][c] == '1' { cnt++; btFloodFill(grid, m, n, r, c) }"
      visible_proof: "The scan encounters an untouched moss tile."
      handoff: "Raise the count once per newly found patch."
    -
      zone: "midground"
      code_mapping: "if r < 0 || r >= m || c < 0 || c >= n || grid[r][c] != '1' { return }; grid[r][c] = '0'"
      visible_proof: "The pressed tile becomes water and cannot be counted twice."
      handoff: "Bounds and water stop recursion."
    -
      zone: "background"
      code_mapping: "btFloodFill(grid, m, n, r+1, c); btFloodFill(grid, m, n, r-1, c); btFloodFill(grid, m, n, r, c+1); btFloodFill(grid, m, n, r, c-1)"
      visible_proof: "Water propagates only across shared edges."
      handoff: "The sample has three components."
  causal_inference:
    visual_paradox: "One pressed moss tile makes a whole patch vanish from later counts."
    constraint_question: "Why does one discovery increase the count only once for an entire patch?"
    invariant_rule: "Mark every four-neighbor land cell visited during one flood fill; the outer scan starts a new fill only at untouched land."
    code_mapping: "grid[r][c] = '0'; btFloodFill(grid, m, n, r+1, c); btFloodFill(grid, m, n, r-1, c); btFloodFill(grid, m, n, r, c+1); btFloodFill(grid, m, n, r, c-1)"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If diagonal tiles were treated as adjacent, the center singleton could be merged into a different island and the count would change."
  anchor:
    technique: "Grid flood fill"
    performer: "badger"
    action: "Badger presses one land tile down while its four-way connected patch drains."
    apparatus: "moss-and-water garden tile tray"
    expression: "One pressed moss tile makes a whole patch vanish from later counts."
  witness: null
  data:
    representation: "moss-and-water garden tile tray"
    input_sample: "4x5 land rows 11000,11001,00101,00011"
    worked_trace: "Four-way fill consumes left 2x2 patch, center singleton, and right bent four-tile patch. Diagonal contact does not connect."
    solution_target: "3 islands"
  visible_motion: "Badger presses one land tile down while its four-way connected patch drains."
  sensory_tells:
    - "Water beads splash around the pressed tile."
    - "The little brass pistons give one muted clack."
  texture_details:
    - "moss tufts at tile edges"
    - "weathered garden wood"
    - "water droplets on brass pins"
    - "tiny stone pebbles"
    - "felt badger fur fibers"
  event_effects: []
  trap:
    wrong_approach: "Count or recurse through water or past the grid edge."
    manifestation: "Destiny peers from the lower-right trap door over a stopped water tile; the guard returns without counting land."
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.
