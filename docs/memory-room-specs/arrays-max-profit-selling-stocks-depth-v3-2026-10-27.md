# Maximum Profit Selling Stocks — Canonical Deep Recall Room (v3.1)

Canonical Max Profit Selling Stocks (`prep-arrays-max-profit-selling-stocks`, Easy) room upgraded to Deep Recall v1 combining the v3.1 family fruit-market tag rail (`arrays-max-profit-selling-stocks-depth-v6-2026-10-28.png`) with the old v2 time-order market pantry cues (`catalog/designed/problems/pantry-run/rolled-sheet/prep-arrays-max-profit-selling-stocks/prompt.md`). Preserves companion `arrays-max-profit-selling-stocks-solution-2-v3-2026-10-28.md`.

> **Strict minimal-text painting rule:** only raw input/output numerals appear inside the painted scene (`5`, `2`, `8`, `4`, `1`, `3` market price tags; `6` brass profit clasp). No equations (`8-2=6`), no currency symbols or words, and no captions inside the image.
> **Canonical cast:** Ness and Destiny follow `catalog/designed/memory-language/characters/`.

```yaml
room:
  problem: "prep-arrays-max-profit-selling-stocks"
  id: "arrays-max-profit-selling-stocks-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-max-profit-selling-stocks"
  grammar: "v3.1"
  asset_version: "v7"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-profit-selling-stocks-depth-v6-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Greedy one-pass optimization"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: >
      One time-ordered market tag rail walked once left-to-right tracking only
      two scalar values — the anchored lowest-price buy basket minP and the
      hanging best-profit brass clasp best.
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "pantry-run"
  setting_line: >
    Sunlit whitewashed linear fruit-market pantry with six time-ordered wooden
    price tags [5, 2, 8, 4, 1, 3] along a cedar rail, a heavy brass buy basket
    anchored beneath earlier tag 2, a lifted later sale tag 8, a hanging brass
    profit clasp stamped 6, a neutral one-stripe Easy jute rug, a continuous
    green moss aisle to a far sunlit archway, and an ajar boarded trap door on
    the near right flank.
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Why can Ness pair tag 8 only with the earlier anchored basket at 2, ignoring the cheaper tag 1 sitting farther right?"
    domain_question: "Which single-pass greedy pattern tracks running min and max difference with O(1) space?"
    physical_evidence: "Heavy brass basket hangs strictly behind sale day 8 (under day 2); later low tag 1 sits beyond a one-way turnstile and cannot reach backward to 8, leaving clasp 6."
    reveal: "Max Profit Selling Stocks — track minP so far, update best = max(best, p - minP)."
  depth_layout:
    foreground: >
      On the neutral one-stripe Easy jute rug begins the left side of the
      time-ordered cedar rail with tags `5` (day 0) and `2` (day 1), where the
      anchored heavy brass buy basket hooks directly beneath `2`.
    midground: >
      Ness (teen detective, long dark curls, black jacket, gold badge) lifts
      later sale tag `8` (day 2), linked forward along a taut brass line from
      the earlier `2` basket into the hanging brass profit clasp stamped `6`.
      Farther right sit future tags `4`, `1`, `3` — `1` visually lower but
      strictly AFTER `8`.
    background: >
      A continuous green moss floor corridor (O(n) time) runs past the six-tag
      rail into a bright sunlit market archway; no extra price table exists.
  implementation_sequence:
    performer: "ness"
    stages:
      - zone: "foreground"
        label: "Initialize minP to +INF and best to 0; track cheapest past buy"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "minP, best := int(^uint(0)>>1), 0; for _, p := range prices { if p < minP { minP = p }"
        visible_proof: "The brass buy basket hangs strictly below the cheapest price tag seen so far (`2`, never `0`)."
        handoff: "Update minP before scoring today so profit never depends on a future price."
      - zone: "midground"
        label: "Score selling today against the cheapest earlier buy"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if p - minP > best { best = p - minP }"
        visible_proof: "Ness lifts later tag `8` anchored to earlier basket `2`, pulling the hanging brass clasp to `6`."
        handoff: "On day 4 (`1`), minP drops to `1` — day 4 still yields profit `0` and cannot reach backward to day 2 (`8`)."
      - zone: "background"
        label: "Return best single trade (or 0 if no profit)"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return best"
        visible_proof: "The hanging brass clasp stays locked at `6` through future tags `4`, `1`, and `3`."
        handoff: "Only one buy and one later sale are allowed; return 0 if prices never rise."
  worked_trace:
    input: "prices = [5, 2, 8, 4, 1, 3]"
    three_stages:
      - "Day 0 (5): minP=5, best=0. Day 1 (2): minP=2, best=0."
      - "Day 2 (8): 8-2=6 -> best=6 (clasp locks 6). Day 3 (4): 4-2=2 <= 6 -> best=6."
      - "Day 4 (1): minP drops to 1, 1-1=0 -> best stays 6! Day 5 (3): 3-1=2 <= 6 -> return 6."
  causal_inference:
    visual_paradox: "A rock-bottom price tag `1` hangs visibly cheaper than `2`, yet the heavy brass buy basket stays paired with `2` and later `8` (clasp `6`) instead of pairing `1` with `8`."
    constraint_question: "Why can the basket at `1` NOT lift the clasp to `7` using tag `8`?"
    invariant_rule: "Buy must strictly precede sell. Walking left-to-right, minP is always the minimum price in prices[0..i], so p - minP is the maximum legal profit ending on day i; best tracks the largest such difference (floored at 0)."
    code_mapping: "if p < minP { minP = p }; if p - minP > best { best = p - minP }"
    counterfactual:
      scenario: "What if you computed max(prices) - min(prices) globally across the whole array?"
      consequence: "You would pick `8 - 1 = 7`, illegally selling on day 2 after buying on future day 4."
  extra_inferences:
    - id: "time-direction-no-backward-sell"
      question: "Why can't I just return `max(prices) - min(prices)`?"
      visual_cue: "Cheaper tag `1` sits farther right (later in time) than tall tag `8`, so it cannot reach backward across the rail."
      rule: "Only `sell_day >= buy_day` is legal; tracking `minP` left-to-right enforces time order automatically."
      bug_prevented: "Global max-minus-min bug returning `7` (`8 - 1`) backward in time."
    - id: "update-minp-and-best-init"
      question: "How must `minP` and `best` be initialized?"
      visual_cue: "The buy basket waits empty until the first real tag (`5`) arrives; the profit clasp starts resting at `0`."
      rule: "Initialize `minP = +infinity` (max int) and `best = 0` — never `minP = 0` (no positive price beats 0) and never `best = -infinity`."
      bug_prevented: "Returning `p - 0 = p` if `minP` starts at `0`, or returning a negative loss on falling markets."
    - id: "minp-drop-does-not-erase-best"
      question: "When `minP` updates to `1` on day 4, does `best` reset?"
      visual_cue: "The hanging brass clasp stays locked at `6` from the earlier `2 -> 8` trade even while the later `1` sits low on the right."
      rule: "`best` is strictly monotonic (never decreases); a new cheaper `minP` only helps future days (`p = 3` gives `3 - 1 = 2 < 6`)."
      bug_prevented: "Overwriting `best` when `minP` moves to a later trough."
  edge_case_probes:
    - case: "Strictly decreasing: prices = [9, 7, 4, 1]"
      trace: "Every day lowers `minP`, so `p - minP == 0` every time. `best` stays `0` -> returns `0`."
      lesson: "Initializing `best = 0` guarantees you never return a negative loss."
    - case: "Empty or single day: [] or [5]"
      trace: "Loop runs 0 or 1 times; `best` stays `0` -> returns `0`."
      lesson: "No special-case length guard is needed because `best = 0` covers both."
  recall_probe:
    - q: "Why isn't the answer `8 - 1 = 7` for `[5, 2, 8, 4, 1, 3]`?"
      a: "Day `1` (`8`) precedes day `4` (`1`); you cannot sell before buying, so the best legal trade is `8 - 2 = 6`."
    - q: "What must `minP` and `best` be initialized to?"
      a: "`minP = +INF` (max int) and `best = 0` (never `minP = 0`)."
    - q: "Does updating `minP` to `1` on day 4 reset `best`?"
      a: "No — `best` stays locked at `6` and only increases if a later day beats it (`3 - 1 = 2 < 6`)."
    - q: "What wrong turn hides behind Destiny's ajar door?"
      a: "Checking every `(buy, sell)` pair in nested loops for O(n²) time instead of one O(n) pass tracking `minP` and `best`."
  anchor:
    technique: "One-pass running minimum and best single-trade profit"
    performer: "ness"
    action: >
      Ness lifts later market price tag `8` while the heavy brass buy basket
      remains anchored strictly earlier under tag `2`, pulling the hanging
      brass profit clasp to `6`; later cheaper tag `1` hangs past `8` to the
      right, unable to pair backward.
    apparatus: >
      time-ordered cedar price-tag rail [5,2,8,4,1,3], heavy brass buy basket
      under 2, lifted tag 8, and hanging brass profit clasp stamped 6
    expression: >
      wry appraising focus: brows level, chin tucked, one eye narrowed toward
      the clasp reading 6 while ignoring the later tag 1
  witness: null
  data:
    representation: "six hanging wooden market price tags on a time-ordered cedar rail with a brass buy basket and hanging profit clasp"
    input_sample: "prices = [5, 2, 8, 4, 1, 3]"
    solution_target: "6 (buy at 2, sell later at 8)"
  visible_motion: "Ness lifts only market tag `8` slightly upward on its taut link to the earlier `2` basket; tags `5`, `4`, `1`, `3` and the brass clasp `6` remain still."
  sensory_tells:
    - "Fine white chalk dust falls softly off the lifted wooden price tag `8`."
    - "The brass profit clasp stamped `6` trembles lightly under taut cord tension."
  event_effects:
    - event: "Day 1 sees price 2 < 5."
      evidence: "The heavy brass buy basket anchors beneath day 1 tag `2`."
      effect: "minP updates to 2 while best stays 0."
    - event: "Day 2 lifts price 8 after earlier basket 2."
      evidence: "Taut brass cord runs left-to-right from basket 2 to lifted tag 8."
      effect: "best locks at 6; later tag 1 cannot pair backward with tag 8."
  trap:
    wrong_approach: "nested-every-buy-sell-pair-or-global-min-max"
    manifestation: >
      Through an ajar weathered boarded wooden door on the near right flank,
      tiny russet chibi trap devil Destiny (tousled auburn hair, short rough
      charcoal horns, amber eyes, one small fang, ragged charcoal vest and
      trousers, worn boots, thin arrow-tipped tail) peeks slyly from darkness.
      Dimly behind him sit repeated paired-tag trays comparing every `(buy, sell)`
      pair (O(n²) wrong turn).
```

---

## Annotated Whiteboard Code Trigger

```go
func maxProfitSellingStocks(prices []int) int {
	minP, best := int(^uint(0)>>1), 0          // Basket starts empty (+INF), clasp starts at 0
	for _, p := range prices {                 // Walk tags [5,2,8,4,1,3] strictly left-to-right
		if p < minP {                          // Anchor cheapest earlier buy behind you
			minP = p
		}
		if p-minP > best {                     // Lift today's tag against earlier basket (never backward!)
			best = p - minP
		}
	}
	return best                                // Clasp stays locked at 6 even after later 1
}
```

```python
def maxProfitSellingStocks(prices: list[int]) -> int:
    minP, best = (1 << 63) - 1, 0              # Never start minP at 0!
    for p in prices:                           # Time order prevents 8 - 1 = 7 backward bug
        if p < minP:
            minP = p
        if p - minP > best:
            best = p - minP                    # best never drops; returns 0 on falling markets
    return best
```

---

## Render Prompt — Paste-Ready (Strict Minimal-Text Rule, Canonical Cast)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, weathered antique brass, soft matte chalked wood tags, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit market pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no currency symbols, no equations, no captions — raw numerals 5, 2, 8, 4, 1, 3, and 6 only.

[SETTING] Sunlit whitewashed linear fruit-market pantry with one waist-high six-tag cedar price rail receding slightly left-to-right, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor running straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:NESS] Canonical Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by NESS] Ness stands behind the rail with wry appraising focus (brows level, one eye slightly narrowed), lifting tall wooden price tag `8` slightly upward with her hand while looking toward the brass profit clasp stamped `6`.

[DATA] Six hanging wooden price tags left-to-right along the cedar rail: `5`, `2`, `8`, `4`, `1`, `3` (tag height gently proportional to value, so `8` is tallest and `1` is lowest). Under earlier tag `2` hangs a heavy anchored antique-brass buy basket; a taut fine brass cord links left-to-right from the `2` basket up to lifted tag `8` and across to a separate hanging brass clasp clearly stamped `6`. Farther right, low tag `1` hangs visibly disconnected behind `8` with NO cord connecting `1` back to `8`.

[ODDITY] Low tag `1` sits closer to the ground than `2`, yet the heavy brass buy basket stays anchored to `2` and linked forward to `8` (clasp `6`), refusing to jump backward in time.

[SENSORY] Fine pale chalk dust drifting off lifted tag `8` and subtle tension sheen along the taut brass cord to clasp `6`.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy), understated and intact.

[DANGER] O(n): one continuous broad walkable green moss route runs along the floor straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical Destiny peeking dimly from darkness: tiny russet chibi trap devil, tousled auburn hair, short rough charcoal horns, amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, thin arrow-tipped tail. Inside the dim recess sit repeated paired-tag trays comparing every pair (O(n²) wrong turn).
```
