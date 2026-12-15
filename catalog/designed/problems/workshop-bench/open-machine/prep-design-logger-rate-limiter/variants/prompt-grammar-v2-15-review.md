# Logger Rate Limiter — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The sample calls are `foo@1`, `bar@5`, `foo@8`, `foo@9`; the print decisions are `true,true,false,false`.
- Four miniature chips use single-letter message badges `f,b,f,f` with time marks `1,5,8,9`. Green, green, red, red lenses preserve the outputs.
- The per-key register remains `f → 1`, `b → 5` after both refusals; `f`'s next allowed time is `11`. Rejected calls do not move the last-printed stamp.
- The near-left queue of old message chips being swept repeatedly is the wrong turn.

## Room direction

Ness, the dark-curled teen detective in a black jacket and gold badge, presses fixed gate controls inside the open machine and studies the refused chips. One work lamp anchors a deep workshop. A plain one-stripe rug marks Easy. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

## Review checks

- Confirm exact chip order and four result lens colors.
- Confirm the refused `f` chips at `8` and `9` leave stored `f → 1` unchanged and show next allowed `11`.
- Confirm Ness works fixed controls and the old-chip queue remains subordinate near-left.
