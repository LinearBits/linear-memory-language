# Merging Communities — a physical invariant

Bruno joins balloon-string communities at a neighborhood block party and answers each query from the root's bead count. His shortcut cord makes path compression visible.

```yaml
room:
  problem: "imp-8-merging-communities"
  id: "graph-merging-communities-depth-v3-2026-10-27"
  source_room_id: "imp-8-merging-communities"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-merging-communities-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O((n + q) · α(n))"
    space: "O(n)"
    friction_model: "Each merge or query follows an almost-flat leader cord; the smaller cluster clips under the larger leader."
  setting: "botanical-courtyard-neighborhood-dsu-block-party"
  setting_line: "a neighborhood block-party workshop with picnic-basket people tokens, leader balloon strings, and bead tallies"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "stitches in the picnic basket rims"
    - "weave in Bruno's black UNO tee"
    - "tiny brass clasps on balloon cords"
    - "chalk dust near the bead tally"
    - "frayed block-party bunting edges"
  learner_inference:
    problem_name_question: "How can a far basket immediately report the size of its whole joined community?"
    domain_question: "What DSU structure answers merge and size operations efficiently?"
    physical_evidence: "Initially separate picnic baskets, a smaller-to-larger leader clasp, shortened member cord, and root bead count."
    reveal: "Merging Communities — Union Find"
  depth_layout:
    foreground: "The first small Bruno echo gives each basket its own leader loop and one bead."
    midground: "The middle echo finds the roots and clips a smaller balloon group below the larger leader."
    background: "The final full-size Bruno reads the leader's bead count for a Q operation."
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "parent,size:=make([]int,n+1),make([]int,n+1); for i:=1;i<=n;i++ { parent[i]=i; size[i]=1 }"
        visible_proof: "Each picnic basket begins with one balloon string and one bead."
        handoff: "People are numbered 1..n and each starts in a one-person community."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "var find func(int)int; find=func(x int)int { if parent[x]!=x { parent[x]=find(parent[x]) }; return parent[x] }; ra,rb:=find(a),find(b); if ra!=rb { if size[ra]<size[rb] { ra,rb=rb,ra }; parent[rb]=ra; size[ra]+=size[rb] }"
        visible_proof: "Bruno joins the smaller balloon cluster under a larger root and straightens a member's leader cord."
        handoff: "After M(1,2), M(3,4), M(2,4), the first merged community has size 4."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if op==\"Q\" { fmt.Fprintln(out,size[find(i)]) }"
        visible_proof: "The full-size Bruno counts beads on the compressed leader cord."
        handoff: "The six-person example's Q operations print 2, 4, 2, 6 on separate lines."
  causal_inference:
    visual_paradox: "a member basket far from the leader still reveals the entire community size through one shortened cord"
    constraint_question: "Where must Bruno attach a merged cluster and where must he read its size?"
    invariant_rule: "Each person points to one root; only roots hold correct component sizes; union attaches smaller root under larger and adds sizes, while find compresses each traversed path."
    code_mapping: "ra,rb:=find(a),find(b); parent[rb]=ra; size[ra]+=size[rb]; fmt.Fprintln(out,size[find(i)])"
    counterfactual:
      scenario: "What if Bruno added sizes to a non-root basket or skipped the root lookup for Q?"
      consequence: "A member's stale local bead count would underreport the merged community."
  anchor:
    technique: "DSU with path compression and union by size"
    performer: "bruno"
    action: "Bruno clips one smaller balloon cluster under the larger root's cord."
    apparatus: "picnic-basket people tokens, leader cords, balloon clusters, and bead size tallies"
    expression: "The root's bead string grows while a queried member's shortcut cord points directly to it."
  witness: null
  data:
    representation: "Each fixed picnic basket represents one person; balloon cords are parent pointers and beads count root community size."
    input_sample: "n=6; M(1,2),M(3,4),Q(1),M(2,4),Q(3),M(5,6),Q(5),M(4,5),Q(1)"
    solution_target: "Q lines: 2, 4, 2, 6"
  visible_motion: "Only Bruno's middle clasp hand moves at the merge; the other echoes remain still."
  sensory_tells:
    - "The joining brass clasp shivers after a firm snap."
    - "Party dust rises beneath the newly taut shortcut cord."
  event_effects:
    - event: "A merge command connects two distinct root leaders."
      evidence: "The smaller leader is attached below the larger and its bead count added."
      effect: "Later Q reads size at the compressed root."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

