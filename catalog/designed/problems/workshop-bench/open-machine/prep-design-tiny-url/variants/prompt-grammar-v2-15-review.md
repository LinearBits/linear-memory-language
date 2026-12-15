# Tiny URL — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The published example encodes two distinct long addresses as host `/1` and host `/2`, then decodes `/1` back to the first address. The image uses single-letter stand-ins A and B for those exact addresses, since room art permits single letters but not URL text.
- The counter advances once for each new address; encoding A again reuses 1.
- The forward slots show A→1 and B→2. Reverse slots show 1→A and 2→B. Query token 1 opens an output drawer with A.
- At the near-left door, a hash bowl sends two different ribbons toward one token: collision would break reversible decoding.

## Room direction

Prof. Quest, white-haired in his canonical khaki expedition outfit with forehead goggles and giant backpack, turns fixed brass controls inside the open machine. One warm task lamp anchors the workshop. A neutral two-stripe rug marks Medium. Cracked plaster, chipped stone, worn paper, scratched brass, splintered wood, and frayed rug edges provide subordinate texture.

## Review checks

- Confirm the physical A/B stand-ins preserve the distinct encode outputs and decode of the first.
- Confirm both inverse mappings, the monotonic counter, and the duplicate-encode reuse rule.
- Confirm both hands operate fixed controls, and the collision trap stays subordinate at the near-left door.
