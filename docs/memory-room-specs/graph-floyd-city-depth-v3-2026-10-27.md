# Floyd: City of Blinding Lights — a physical invariant

Floyd: City of Blinding Lights uses prof-quest as the scene owner. adding an allowed intermediate city can shorten a route while another direction stays impossible.

```yaml
room:
  problem: "imp-4-floyd-city-of-blinding-lights"
  id: "graph-floyd-city-depth-v3-2026-10-27"
  source_room_id: "imp-4-floyd-city-of-blinding-lights"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-floyd-city-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n³ + q)"
    space: "O(n²)"
    friction_model: "The route ledger considers every city pair for each newly permitted intermediate city, a three-dimensional pass through the miniature table."
  setting: "botanical-courtyard-one-way-city-ledger"
  setting_line: "a four-city miniature travel map with one-way road gates, route ribbons, and an all-pairs ledger"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "worn city-house roof paint"
    - "tiny brass one-way hinges"
    - "rough route-ticket edges"
    - "wood-grain scratches on the ledger"
    - "lantern soot along the unused detour"
  learner_inference:
    problem_name_question: "Why does permitting another stop shorten one route but leave a reverse route blank?"
    domain_question: "Which all-pairs recurrence compares the old route with a route through city k?"
    physical_evidence: "Four city houses, one-way gates, direct-road ribbons, a shorter through-city ribbon, and blank unreachable ledger cells."
    reveal: "Floyd: City of Blinding Lights — All-Pairs Shortest Paths"
  depth_layout:
    foreground: "Quest sets self-route zeros, infinity blanks, and cheapest directed-road tickets."
    midground: "He permits city k and replaces a pair's longer ribbon when the via-k route is shorter."
    background: "He reads completed route lengths for queries and maps infinity to -1."
  implementation_sequence:
    performer: "prof-quest"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "inf:=math.MaxInt/4; dist:=make([][]int,n); for i:=0;i<n;i++ { dist[i]=make([]int,n); for j:=0;j<n;j++ { dist[i][j]=inf }; dist[i][i]=0 }; for _,e:=range edges { u,v,w:=e[0],e[1],e[2]; if w<dist[u][v] { dist[u][v]=w } }"
        visible_proof: "Quest prepares directed gates and leaves impossible route cells blank."
        handoff: "The sample includes road 0→2 of cost 8 and a shorter multi-stop alternative."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for k:=0;k<n;k++ { for i:=0;i<n;i++ { for j:=0;j<n;j++ { if dist[i][k]!=inf&&dist[k][j]!=inf&&dist[i][k]+dist[k][j]<dist[i][j] { dist[i][j]=dist[i][k]+dist[k][j] } } } }"
        visible_proof: "Quest opens one city gate and replaces a long ribbon with a shorter connected route."
        handoff: "The k loop must enclose both endpoint loops so previous intermediate layers are already settled."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "ans:=[]int{}; for _,query:=range queries { x,y:=query[0],query[1]; if dist[x][y]==inf { ans=append(ans,-1) } else { ans=append(ans,dist[x][y]) } }; return ans"
        visible_proof: "The final route ledger shows a three-road path while a reverse blank stays unreachable."
        handoff: "For roads [0,1,3],[1,2,2],[2,3,4],[0,2,8],[1,3,12], the route 0→3 costs 9 while 2→0 is unreachable."
  causal_inference:
    visual_paradox: "adding an allowed intermediate city can shorten a route while another direction stays impossible"
    constraint_question: "How can every city pair safely use intermediate cities without missing a shorter composition?"
    invariant_rule: "After outer iteration k, dist[i][j] is shortest using only intermediate cities 0..k; update with min of old and dist[i][k]+dist[k][j]."
    code_mapping: "dist[i][j]=min(dist[i][j],dist[i][k]+dist[k][j])"
    counterfactual:
      scenario: "What if Quest processed source or destination loops outside the intermediate-city loop?"
      consequence: "A route requiring two previously admitted intermediate stops could be missed by that pass order."
  anchor:
    technique: "Floyd-Warshall intermediate-city dynamic programming"
    performer: "prof-quest"
    action: "Prof. Quest opens one intermediate-city gate and shortens a route ledger entry."
    apparatus: "a four-city miniature travel map with one-way road gates, route ribbons, and an all-pairs ledger"
    expression: "a route gets shorter when an extra city is permitted, while an unreachable reverse route remains blank"
  witness: null
  data:
    representation: "House tokens are cities, one-way brass gates are roads, ribbon lengths are weights, and the ledger holds all-pairs distances."
    input_sample: "n=4; roads=[[0,1,3],[1,2,2],[2,3,4],[0,2,8],[1,3,12]]; queries=[[0,3],[2,0]]"
    solution_target: "[9,-1]"
  visible_motion: "One Quest with compact upper body and legs more than three times as tall points to the newly admitted intermediate stop."
  sensory_tells:
    - "The shortest-route brass clasp retains a faint click vibration."
    - "Lantern dust glows over a route ledger cell that was just shortened."
  event_effects:
    - event: "The route through intermediate city k is shorter than the current entry."
      evidence: "Quest replaces the longer ribbon in dist[i][j]."
      effect: "The later query reads the new shorter length."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

