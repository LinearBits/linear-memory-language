# Guess the Word — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-guess-the-word`; code SHA-256 `8e246b452b2273a2d48fe6b47961c088d49b215ff75b072131f719811ab5887d`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: candidate array; seven-slot match-count array; minimax; exact-position feedback.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-guess-the-word/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-minimax-match-buckets.png` (SHA-256 `3cd686c41ed3786ac81f121b9d3089cd369c0e66b875a7ed79e4d70c9e878cf4`).

## Physical contract

- Performer: Dex; wing: workshop-bench/open-machine.
- Major data structure: candidate list and seven-slot exact-match count array.
- Required visual cue: Candidate cards feed the seven slots groups[0..6]=[0,0,1,1,1,0,1] and the max-bucket gauge reads 1; the separate six-lit exact-match panel is clearly labeled LATER · feedback 6.
- Worked candidate trace: Candidates acckzz,ccbazz,eiowzz,abcczz; trial acckzz yields `groups[0..6]=[0,0,1,1,1,0,1]`, largest bucket 1; feedback 6 finds the secret.
- Visible motion: Dex lifts the scored acckzz guess toward the still-empty submission slots; a separately marked later panel records six exact matches.
- Temporal mode: kinetic-vector; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(G · n² · L) time · O(n) space (G ≤ 10 guesses)

## Causal inference

- Visual paradox: One six-letter guess produces four distinct answer groups and reveals the secret.
- Constraint question: Which candidate minimizes the largest surviving reply bucket?
- Invariant rule: Every surviving candidate matches each past guess in exactly as many positions as the secret did, so the secret is never filtered out and the candidate list only shrinks.
- Code mapping (condensed): `groups := make([]int, len(option)+1); groups[match(option,w)]++; choose the option minimizing the largest count; feedback 6 stops.`
- Counterfactual: Choose an unscored random cartridge. A limited guess may leave an unnecessarily large candidate group.

## Render direction

Keep Dex and the workshop wing while making the seven-slot count array a natural physical part of the open machine. The matching candidate cards feed slots 2, 3, 4, and 6; the maximum-bucket pointer reads 1; the separate six-lit feedback panel has a tiny LATER · feedback 6 plaque so it is not mistaken for the active submission instant. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve Dex's identity, and avoid a hash-map cabinet, large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
