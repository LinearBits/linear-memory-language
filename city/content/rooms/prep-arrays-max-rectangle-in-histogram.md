# prep-arrays-max-rectangle-in-histogram — Memory Language room prompt

Setting: Long walkable bakery pantry: a six-slot histogram counter crosses the middle ground, while the aisle recedes to a glowing oven.
Anchor: Dex arrives as the second height-2 bar of [2,1,5,6,2,3]; the taller 6 then 5 pop, and a height-5 slab settles across their two slots for area 10.
Cast: h, ness, dex, link
Data staging: Exactly six equal-width fixed histogram slots in left-to-right order [2,1,5,6,2,3]. The arriving second 2 is slot 4; slots 2 and 3 make the maximum height-5, width-2 rectangle, engraved 5 × 2 = 10.
Impossible moment: The 6 column cracks away first, the 5 column yields next, and a hefty gold plaster capstone crashes across exactly those two slots with 5 × 2 = 10 engraved on its face.
Tone: comic chaos; Warm oven light at the far end, a bright flour burst at the central impact, and clear foreground-to-oven depth without bokeh.
Complexity cue: O(n)
Wrong turn: For every bar expand left and right to find its width: repeated measuring rulers and doubled back footprints in the door recess cue the quadratic sweep.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: the deep bakery pantry with six numbered bar slots and a glowing far oven / shorter Dex enters from the right; taller H and Ness yield beside the cracking middle columns / a gold plaster slab slams across the 5 and 6 slots, carrying 5 × 2 = 10 / increasing stack of indices; when shorter height 2 arrives at index 4, pop 6 for area 6 then 5 for area 10; width = i - stack.top - 1 (or i if empty), and retain the largest area

Reviewed image keys: memory-scenes/problems/arrays/max-rectangle-in-histogram/extended.2a82e3c3692a.webp
