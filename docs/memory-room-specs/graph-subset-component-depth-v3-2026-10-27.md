# Subset Component — a physical invariant

Bruno evaluates every choice of punched circuit cards against a fresh 64-hook board. The one-hole card doubles the total ledger without merging a single bit position.

```yaml
room:
  problem: "imp-1-subset-component"
  id: "graph-subset-component-depth-v3-2026-10-27"
  source_room_id: "imp-1-subset-component"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-subset-component-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(2^n · n · 64 · α(64))"
    space: "O(n + 64)"
    friction_model: "The include/exclude tree has 2^n leaves; each leaf resets 64 hooks and scans the chosen cards' 64 bit positions."
  setting: "botanical-courtyard-family-dsu-pegboard-alcove"
  setting_line: "a warm family workshop with a sixty-four-hook bit board, selected circuit cards, balloon clusters, and a tally ledger"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "visible weave on Bruno's black UNO tee"
    - "tiny brass screw heads in the hookboard"
    - "rough deckle edges on circuit cards"
    - "sawdust in the card tray"
    - "scuffs on the wooden bead ledger"
  learner_inference:
    problem_name_question: "Why does a one-hole card double the tally without joining any hooks?"
    domain_question: "What subset enumeration resets a 64-bit DSU at each leaf?"
    physical_evidence: "Include/exclude circuit-card stacks, 64 coat hooks, a few unioned balloon clusters, and a component tally ledger."
    reveal: "Subset Component — Union Find"
  depth_layout:
    foreground: "The first small Bruno echo separates include and exclude circuit cards."
    midground: "The middle echo clips the punched hooks of a selected card into one DSU cluster."
    background: "The final full-size Bruno adds that subset's remaining component count to a ledger."
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var visit func(int,[]uint64); visit=func(i int,chosen []uint64){ if i<len(d) { visit(i+1,chosen); visit(i+1,append(chosen,d[i])); return }; countChosen(chosen) }; visit(0,nil)"
        visible_proof: "The left worktop branches each card into included and skipped piles."
        handoff: "Each completed selection gets a fresh 64-bit DSU board."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "parent,size:=make([]int,64),make([]int,64); for b:=range parent { parent[b]=b; size[b]=1 }; var find func(int)int; find=func(x int)int { if parent[x]!=x { parent[x]=find(parent[x]) }; return parent[x] }; unite:=func(a,b int)bool { ra,rb:=find(a),find(b); if ra==rb { return false }; if size[ra]<size[rb] { ra,rb=rb,ra }; parent[rb]=ra; size[ra]+=size[rb]; return true }; components:=64; for _,x:=range chosen { first:=-1; for b:=0;b<64;b++ { if x&(uint64(1)<<uint(b))!=0 { if first<0 { first=b } else if unite(first,b) { components-- } } } }"
        visible_proof: "Bruno clips only the punched bit hooks of a selected card into one leader cluster."
        handoff: "For [5,9], bit positions 0,2,3 make one group; the full board has 62 components."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "total+=components"
        visible_proof: "Bruno adds the current board's separate-cluster tally to the ledger."
        handoff: "For d=[2,5,9], counts 64+63+63+62=252 for choices of [5,9], doubled by single-bit 2 to 504."
  causal_inference:
    visual_paradox: "a one-hole circuit card doubles the final ledger although no balloon clusters join"
    constraint_question: "How does each selected number change the 64 bit-position components of one subset?"
    invariant_rule: "Every subset starts with 64 separate roots; each selected number unions all its set bits, decreasing the count only for a successful union; the answer sums counts across all subsets."
    code_mapping: "if x&(uint64(1)<<uint(b))!=0 && unite(first,b) { components-- }; total+=components"
    counterfactual:
      scenario: "What if Bruno reused the prior subset's DSU instead of resetting the board?"
      consequence: "Connections from a different subset would leak into this leaf and lower its component count incorrectly."
  anchor:
    technique: "subset enumeration plus 64-bit DSU with union by size"
    performer: "bruno"
    action: "Bruno clips a smaller punched-hook balloon cluster under a larger leader."
    apparatus: "64-hook pegboard, punched circuit cards, balloon cluster cords, and bead tally ledger"
    expression: "The one-hole card changes the number of ledger entries while the hook clusters remain separate."
  witness:
    performer: badger
    reaction: Badger follows one include-or-exclude punched-card branch depth first to a selected subset leaf.
    target_of_gaze: Bruno resets the 64-hook DSU for that leaf before joining its punched hooks.
  data:
    representation: "Each hook is one of the 64 bit positions; punched card holes mark set bits of a selected uint64."
    input_sample: "d=[2,5,9]"
    solution_target: "504"
  visible_motion: "Only Bruno's middle clasp moves for one successful union; earlier and later echoes remain frozen."
  sensory_tells:
    - "A joined brass hook carries a small after-click vibration."
    - "Workshop sawdust drifts from the selected card tray."
  event_effects:
    - event: "A selected card has two or more set-bit holes."
      evidence: "Bruno unites each later punched hook with the first one."
      effect: "The board's component count falls only when different roots join."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

