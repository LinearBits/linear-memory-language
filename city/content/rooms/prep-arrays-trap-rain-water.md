# prep-arrays-trap-rain-water — Memory Language room prompt

Setting: Walkable stone cistern pantry: exactly six equal open pine cubbies in one straight run, one numbered height marker per slot (zero is floor-level), a floor gutter, one skylight, and an open arch to a distinct far indoor hall.
Anchor: Leo stands on a dry raised aisle behind the six-slot run. His continuous long arms stay horizontal at shoulder height, with flat hands on the equal-height rims of the end cubbies containing the left height-4 marker at index 0 and right height-5 marker at index 5. The lower left side maximum 4 sets the waterline for four interior pockets: 2,4,1,2 units, totaling 9.
Cast: leo, ness
Data staging: Learn Example 1 has exactly six heights [4,2,0,3,2,5], one small numeral on each of six equal slot plinths; the height-0 slot has no upright bar. The left height-4 and right height-5 boundary markers make leftMax=4 and rightMax=5; the lower maximum sets a common waterline at height 4. Only the four interior pockets contain 2,4,1,2 units, so a compact separate tile reads 2+4+1+2=9. The right height-5 marker rises above the waterline.
Impossible moment: rain falls only over the four interior slots; four transparent water pockets fill the gaps above their bars to a common height-4 waterline, leaving the right height-5 boundary marker visibly taller, while Leo's dry aisle stays separate behind the run
Tone: quiet suspense; one pale shaft from the skylight over the midground run, long shadows, a dry open arch to the far indoor hall, rain-hiss stillness; no second primary light
Complexity cue: O(n)
Wrong turn: one near-flank boarded door stands ajar with tiny Destiny behind its leaf; its dim recess holds several small bar stands, each with two rulers searching left and right for a tallest neighbour: the wrong quadratic rescan

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a walkable stone cistern pantry with six height slots, a dry aisle, and a far indoor arch / Leo's horizontal long arms touch the two end-cubby rims around boundary heights 4 and 5 while Ness watches from dry tile / rain falls only over the four interior slots, whose separate pockets stop at the lower height-4 boundary without wetting Leo / track leftMax and rightMax, process the side with the lower max, add max minus current height at each interior bar, and sum 2+4+1+2=9

Reviewed image keys: memory-scenes/problems/arrays/trap-rain-water/alternate/visual-cue-draft.4f68bbd9ca0d.webp
