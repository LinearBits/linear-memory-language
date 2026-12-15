# Is Balanced Binary Tree — a physical invariant in the Trees wing

The learner sees bruno act in toy-mobile repair shop with a locally failing hook, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-is-balanced"
  id: "trees-is-balanced-depth-v3-2026-10-27"
  source_room_id: "prep-trees-is-balanced"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-is-balanced-depth-v5-2026-10-28.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "A failing child sends -1 upward immediately, avoiding repeated height scans."
  setting: "toy-mobile repair shop with a locally failing hook"
  setting_line: "toy-mobile repair shop where Badger follows the 2→4→5 branch and Bruno catches the locally failing hook"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Does every hook on the mobile have left and right heights within one?"
    domain_question: "Why can a mobile look level at the top yet fail deeper down?"
    physical_evidence: "The top rod appears balanced while a lower hook fails badly."
    reveal: "Is Balanced Binary Tree — Height with failure sentinel"
  depth_layout:
    foreground: "Root1 hangs roughly level with left subtree height3 and right subtree height2."
    midground: "Badger follows the left chain4→5; at hook2 its height2 meets an empty right side of height0."
    background: "Bruno catches the drooping hook2 as the red warning reports the two-step gap; tiny Destiny opens a repair hatch with -1 → false."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "l := check(node.Left); if l == -1 { return -1 }"
      visible_proof: "Tree [1,2,3,4,null,6,7,5] must return false."
      handoff: "The root alone appears acceptable: heights3 and2."
    -
      zone: "midground"
      code_mapping: "r := check(node.Right); if l-r > 1 || r-l > 1 { return -1 }"
      visible_proof: "Hook2 has left height2 from4→5 and right height0."
      handoff: "The local gap2 triggers sentinel -1."
    -
      zone: "background"
      code_mapping: "return check(root) != -1"
      visible_proof: "Root1 receives -1 from its left side and returns false without visiting right3."
      handoff: "A single failed descendant makes the whole tree unbalanced."
  causal_inference:
    visual_paradox: "The top rod appears balanced while a lower hook fails badly."
    constraint_question: "Why does checking only root1 miss the imbalance at hook2?"
    invariant_rule: "Every node must have child heights differing at most1; return -1 immediately if a child failed or local gap exceeds1."
    code_mapping: "if l == -1 { return -1 }; if l-r > 1 || r-l > 1 { return -1 }"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Bruno compared only the top left and right heights3 and2, he would incorrectly call this tree balanced."
  anchor:
    technique: "Height with failure sentinel"
    performer: "bruno"
    action: "Bruno catches the left arm at hook2 as its local depth gap exceeds one."
    apparatus: "toy-mobile repair shop with a locally failing hook"
    expression: "The top rod appears balanced while a lower hook fails badly."
  witness: null
  data:
    representation: "toy-mobile repair shop with a locally failing hook"
    input_sample: "tree [1,2,3,4,null,6,7,5]"
    worked_trace: "Node5 returns1,4 returns2, node2 sees left2/right0 and returns-1; root1 propagates-1 without visiting right subtree3."
    solution_target: "false"
  visible_motion: "Bruno catches the left arm at hook2 as its local depth gap exceeds one."
  sensory_tells:
    - "The stressed mobile spring vibrates."
    - "Fine wood dust rises as Bruno catches the hook."
  texture_details:
    - "frayed hanging cord"
    - "scuffed brass hook2"
    - "black UNO shirt fibers"
    - "worn toy workbench"
    - "tiny red warning-felt edge"
    - "one dark border stripe on the foreground difficulty rug"
  event_effects: []
  trap: "Checking only root1's heights3 and2 would miss hook2's local gap2; the -1 sentinel propagates to false."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
