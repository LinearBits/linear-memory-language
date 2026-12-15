# Guess the Word — a family-sized physical invariant

Canonical ness acts alone in the family word-game parlor with a six-slot comparison frame and a shrinking card shelf. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-guess-the-word"
  id: "design-guess-the-word-depth-v3-2026-10-27"
  source_room_id: "prep-design-guess-the-word"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-guess-the-word-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(G · n² · L), G ≤ 10"
    space: "O(n)"
    friction_model: "Each trial card must confront all surviving cards at all letter positions, a cross-grid of visible paper comparisons."
  setting: "tile-weavers-gallery-word-parlor"
  setting_line: "the family word-game parlor with a six-slot comparison frame and a shrinking card shelf"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What hidden-word game leaves one surviving six-slot card after positional feedback?"
    domain_question: "What kind of search makes every possible reply shrink the word shelf?"
    physical_evidence: "Six aligned word slots, one guessed card, reply lamps, and a smaller shelf of cards agreeing with the exact-position reply."
    reveal: "Guess the Word — Search Strategy"
  depth_layout:
    foreground: "Ness checks which facing letter tiles occupy the same position."
    midground: "The chosen card is the strongest splitter of the waiting word-card stacks."
    background: "Disagreeing word cards have been swept away; one reply-compatible card remains."
  implementation_sequence:
    performer: "ness"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "match:=func(a,b string) int { c:=0; for i:=range a { if a[i]==b[i] { c++ } }; return c }"
        visible_proof: "Ness checks which facing letter tiles occupy the same position."
        handoff: "For acckzz against abcczz, exactly four positions match."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "guess,fewest:=cands[0],len(cands)+1; for _,option:=range cands { groups:=make([]int,len(option)+1); largest:=0; for _,w:=range cands { g:=match(option,w); groups[g]++; if groups[g]>largest { largest=groups[g] } }; if largest<fewest { guess,fewest=option,largest } }"
        visible_proof: "The chosen card is the strongest splitter of the waiting word-card stacks."
        handoff: "Count how many remaining words would produce each possible positional score; break ties by original candidate order."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "m:=master.Guess(guess); if m==len(guess) { return }; var next []string; for _,w:=range cands { if w!=guess && match(w,guess)==m { next=append(next,w) } }; cands=next"
        visible_proof: "Disagreeing word cards have been swept away; one reply-compatible card remains."
        handoff: "If the reply is six, the secret is found; otherwise keep only candidates with the same score as the secret."
  causal_inference:
    visual_paradox: "cards with shared letters disappear while a card with fewer shared letters remains because only positions count"
    constraint_question: "Why do cards with letters in different positions fall away even when they share many letters?"
    invariant_rule: "Every surviving candidate has exactly the same positional-match score against every previous guess as the secret. The next guess minimizes the largest possible reply bucket."
    code_mapping: "guess,fewest:=cands[0],len(cands)+1; for _,option:=range cands { groups:=make([]int,len(option)+1); largest:=0; for _,w:=range cands { g:=match(option,w); groups[g]++; if groups[g]>largest { largest=groups[g] } }; if largest<fewest { guess,fewest=option,largest } }"
    counterfactual:
      scenario: "What if Ness filtered by shared letters regardless of position?"
      consequence: "She could discard the actual secret; acckzz and abcczz share letters but their positional score is four."
  anchor:
    technique: "minimax candidate split by exact-position match count"
    performer: "ness"
    action: "Ness pushes one six-slot candidate card into the brass comparison frame."
    apparatus: "the family word-game parlor with a six-slot comparison frame and a shrinking card shelf"
    expression: "Ness slides one word card into a family puzzle frame; only cards with the same lit positions survive on the far shelf."
  witness: null
  data:
    representation: "Six aligned word slots, one guessed card, reply lamps, and a smaller shelf of cards agreeing with the exact-position reply."
    input_sample: "words=[acckzz, ccbazz, eiowzz, abcczz]; secret=abcczz"
    solution_target: "abcczz found on the second guess"
  visible_motion: "Ness pushes one six-slot candidate card into the brass comparison frame."
  sensory_tells:
    - "Frozen vibration rings surround the brass reply lamps."
    - "Paper dust hangs above the cards just swept off the candidate shelf."
  event_effects:
    - event: "The first candidate card receives four exact-position lights."
      evidence: "acckzz compared with abcczz matches at four positions."
      effect: "Only cards in the four-match reply bucket remain eligible; abcczz survives for the next guess."
  trap: "Destiny peeks from the cobwebbed side door beside a complete six-symbol card and stopped clock; when all six positions match, guessing exits instead of drawing another card."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
