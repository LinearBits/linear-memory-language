# Pow(x, n) — the folding recipe factor

Dex's sequential echoes occupy an Obsidian Mirror Crypt recipe-scaling alcove. A reciprocal card, odd-tooth gate, and square-folded sheets make binary exponentiation physical without drawing a giant power.

```yaml
room:
  problem: "powx-n-core"
  id: "free-powx-n-depth-v3-2026-10-27"
  source_room_id: "prep-math-powx-n"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-powx-n-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(log |n|)"
    space: "O(1)"
    friction_model: "Each gear turn halves the remaining exponent, so the mechanism needs logarithmically many turns."
  setting: "obsidian-mirror-crypt-recipe-scaling-alcove"
  setting_line: "a family recipe-scaling workshop with reciprocal cards, an odd-tooth gear, and square-folded factor sheets"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "violet yarn fibers in Dex’s hair"
    - "fingerprints in the brass factor bowl"
    - "rough deckle edges on reciprocal cards"
    - "scratches along the gear mount"
    - "paper dust beneath the folded grid sheets"
  learner_inference:
    problem_name_question: "How can a few selected factor sheets make a large power?"
    domain_question: "What math technique reads an exponent's bits while repeatedly squaring the base?"
    physical_evidence: "Reciprocal recipe card, odd-tooth factor gate, product bowl, and repeatedly square-folded paper sheets."
    reveal: "Pow(x, n) — Binary Exponentiation"
  depth_layout:
    foreground: "The first Dex echo turns over a reciprocal recipe card for a negative exponent."
    midground: "The middle echo drops a factor tile into the product bowl when the odd gear tooth engages."
    background: "The final echo folds a stamped factor sheet into its square while the exponent gear halves."
  implementation_sequence:
    performer: "dex"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "exp:=int64(n); if exp<0 { x=1/x; exp=-exp }; result:=1.0"
        visible_proof: "Dex turns over the reciprocal card before the factor gear begins."
        handoff: "For x=2,n=-3, start with base 1/2 and positive exponent 3."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if exp&1==1 { result*=x }"
        visible_proof: "One factor tile falls into the product bowl only when the odd tooth engages."
        handoff: "For 2^10, only the factors 4 and 256 are selected, yielding 1024."
      - zone: "background"
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: "x*=x; exp>>=1"
        visible_proof: "A stamped factor sheet folds into its square beside a halved gear."
        handoff: "The factor sequence is 2,4,16,256; 2^-3 yields 0.125."
  causal_inference:
    visual_paradox: "the factor sheets grow by square-folding while the count gear shrinks by half, yet the product bowl receives only a few sheets"
    constraint_question: "Which current factors must enter the product, and how can the unprocessed power be represented compactly?"
    invariant_rule: "At every loop turn, result times base^exp equals the requested power after any reciprocal normalization; an odd bit contributes base, then base squares and exp halves."
    code_mapping: "for exp>0 { if exp&1==1 { result*=x }; x*=x; exp>>=1 }"
    counterfactual:
      scenario: "What if Dex halved a negative exponent without first turning over the reciprocal card?"
      consequence: "The product would represent a positive power of x instead of its required reciprocal."
  anchor:
    technique: "binary exponentiation with reciprocal normalization"
    performer: "dex"
    action: "Dex adds one odd-bit factor to the product bowl before squaring the next factor sheet."
    apparatus: "reciprocal card, odd-tooth gear, product bowl, and square-folded factor sheets"
    expression: "The gear count falls while the physical factor sheets double their exponent weight."
  witness: null
  data:
    representation: "Each stamped paper factor sheet stands for one power-of-two contribution to recipe scaling."
    input_sample: "x=2,n=10; x=2,n=-3"
    solution_target: "1024; 0.125"
  visible_motion: "Only Dex's factor-sheet hand folds one sheet in the frozen instant; the product bowl and other echoes are still."
  sensory_tells:
    - "The odd gear tooth carries a faint metallic shiver after its click."
    - "Paper dust drifts from the freshly folded square sheet."
  event_effects:
    - event: "The low exponent bit is one."
      evidence: "The odd tooth opens the factor gate above the bowl."
      effect: "Multiply the result by the current factor before squaring and halving."
  trap: null
```

The generated 1536×1024 plate was checked at full and card size as a local test candidate. The interactive trace supplies the exact factors that the physical plate evokes.
