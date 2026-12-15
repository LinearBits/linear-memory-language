# Max Product of Subarray — reviewed candidate

## Source and review status

- Source room: `../prompt.md`; authoritative values: `rooms.json`.
- Edit reference: `room-visual-cue.png` for the galley architecture; canonical Tya, H, and Destiny character sheets for identity.
- Local review image: `room-audit-v1.png`. The published visual cue remains on its separate review path.

## Render prompt

Create one 16:9 cinematic stylized 3D ship-galley memory room from an eye-level doorway camera. Preserve the curved hull, brass counter, and warm deep lantern light. Keep a traversable foreground aisle, the main action in the middle ground, and receding far pantry shelves. The one lantern is the primary light.

At the counter, canonical Tya wears her pink open hoodie over the white T shirt. She performs `rolled-sheet`: compact face and chest at roughly half canonical scale, waist-to-sole length three times waist-to-crown height, one torso-sized clipboard with one white sheet and exactly two small pencil tally groups. At the third jar, the two groups move diagonally through one clear wet-pencil X and exchange vertical places. Her free hand drops a blank torn page into a galvanized bin at her boot. She watches the sheet with level brows, half-lowered lids, and a small closed smile. Canonical H, taller in his normal proportions, stands one pace back with his navy shirt and star badge; he gives the moving marks a measured, closed-mouth double-take.

The four fixed input jars read exactly `2, −3, −2, 4` from left to right. The two middle negative jars are physically upside down, with flat glass bases above and metal lids on the counter; upright small numeral tags keep the negative signs legible. The positive jars remain upright. A modest trophy after the fourth jar bears `48`. The jar count, order, signs, and trophy value must remain exact.

A single neutral undyed rug has two countable border stripes for Medium. Broad green moss and low leaves trace one continuous route through the galley for worst-case `O(n)` time, without touching the data or becoming a second light. There is no runtime wall picture or complexity text. At the near left flanking wall, a small cobwebbed boarded door stands a hand width ajar. Tiny canonical Destiny peeks from behind its leaf; a kept bowl and a tipped, spilled bowl in the dim recess cue the error of discarding the running minimum. Keep the vignette peripheral and below one quarter of the frame.

No explanatory words, captions, warning signs, equations, retained answer table, extra characters, extra jars, or text beyond the physical input numerals, trophy `48`, and Tya's canonical costume T. Keep Tya calm and H reacting. Make the negative-jar inversion and sheet swap visible at room size, with clear foreground, middle-ground, and far-room depth.

## Numeric check

`[2, −3, −2, 4]`: after each value, `(high, low, best)` is `(2, 2, 2)`, `(−3, −6, 2)`, `(12, −2, 12)`, `(48, −8, 48)`.
