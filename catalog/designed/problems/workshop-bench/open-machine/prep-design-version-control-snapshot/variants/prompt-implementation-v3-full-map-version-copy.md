# Version Control Snapshot — implementation Memory Room candidate

Publication state: candidate. The approved v2.15 room remains selected.

## Evidence

- Reference Go implementation: `packages/anim-animations/src/imported/prepManifest.ts` (problem `prep-design-version-control-snapshot`; code SHA-256 `892bb9a8f9fd1b6217c92b896111df9640af67910f3ae53785c83871f927ba14`).
- Reference analysis: `web/src/content/memoryCards/design.ts`.
- Code techniques checked: history slice; full copied hash maps.
- Approved teaching trace: `Designed-Asset/problems/workshop-bench/open-machine/prep-design-version-control-snapshot/variants/prompt-grammar-v2-15-review.md`.
- Candidate image: `room-implementation-v3-full-map-version-copy.png` (SHA-256 `a473807f8d0f2fa4bd678bdce4095fc530213b1742dba5c904a95734e032d000`).
- Reused structure asset: `Designed-Asset/shared/props/hash-map-cabinet-two-sum-v1.png` (SHA-256 `95ad74bad04cb87f854b131a26ac7bd3765c018b5c9b65671759c774d2f33b35`).

## Physical contract

- Performer: Bruno; wing: workshop-bench/open-machine.
- Major data structure: history slice of full immutable key-value maps.
- Required visual cue: the foreground v1 cabinet stays immutable while Bruno copies a→1 into the cabinet marked building v2 and lifts b→2 toward its empty hook; a recessed shelf marked LATER shows committed v0 {}, v1 {a:1}, and v2 {a:1,b:2}, each in the same canonical cabinet.
- Worked candidate trace: Version0 {}; set(a,1)→version1 {a:1}; set(b,2)→version2 {a:1,b:2}; supplemental get(a,1)=1.
- Visible motion: Bruno lifts b→2 toward the building v2 cabinet after copying a→1; the completed v2 appears only on the recessed later shelf.
- Temporal mode: three-zone-depth; style mode: grounded-physical.
- Sensory tells: work-lamp heat on worn brass; scraped wood and tension at the active latch.
- Event effects: none beyond the worked trace.
- Complexity: O(keys) per set, O(1) average get time · O(versions × keys) space

## Causal inference

- Visual paradox: A later change leaves an earlier whole page readable.
- Constraint question: What must set copy before it appends the next version?
- Invariant rule: history[v] is the complete map after the v-th set (history[0] is empty) and never changes once appended, so get(k, v) reads exactly one page.
- Code mapping (condensed): `cur := make(map[string]int); for k,v := range history[last] { cur[k]=v }; cur[key]=value; history=append(history,cur).`
- Counterfactual: Mutate the last map in place. Queries to past versions see future writes.

## Render direction

Edit the previously approved room image with the same performer and workshop wing as visual references. Make the history slice of full immutable key-value maps a natural physical part of the open machine; separate the foreground building v2 from the recessed LATER committed-history shelf. Freeze only the described motion and show the candidate trace with small marks on the props. Use the LinearBits Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic, warm practical light, worn brass and wood, and a legible near-to-far room. Keep labels tiny and adjacent to the mechanism, preserve the approved character identity, and avoid large explanation panels, generic CGI, invented values, or extra operations.

## Review focus

Inspect the image at full size and card size for the named structure, numbers, pointer direction, cast identity, and the frozen action. Compare with the approved teaching contract above. This candidate requires owner review before it replaces the approved room.
