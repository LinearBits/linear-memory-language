# Plate and lid — `plate-and-lid`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A pile of plain plates where every new lid only fits the plate on top; when a lid fits, plate and lid leave the pile together.

## What it means in a room
- **Stable meaning:** "Openers arrive as plates and are stacked (push); closers arrive as lids sized to one plate: a lid that fits the top plate seats on it and both go together onto a finished tray (pop); a lid that does not fit the top plate is held back against the chest (the §8a invalidity recoil — no Mr. Null, not positional); the bare trivet or table-top shows when the stack empties; no size order across the plates, no hand lifting plates; the finished tray is never a basket."
- **What the student infers:** `if stack and match(stack[-1], c): stack.pop() else: stack.append(c)`; answer = stack empty at the end.
- **Reads at thumbnail by:** one teetering plate tower with a lid either seated flush on its top plate or held off it, a flat tray of seated plate+lid pairs beside it, a bare round trivet under the tower — all silhouette, readable in grayscale and from the side.

## Canonical look — the spec every render must match
- **The plates:** the `plate-tower` setting's own stoneware plates, cream `#EFE8DA`, matte glaze, a 2 cm rim, no pattern, no mark. When this prop fires the setting permits exactly three diameters — 20 cm, 26 cm (the setting's default), 32 cm — stacked in NO size order (a 26 may sit on a 20, a 32 on a 26), because the lid-fit is the whole read; 3–6 plates in the tower; the tower teeters visibly (plates a few degrees off true). In every other plate-tower room every plate is the identical 26 cm.
- **The lids:** shallow domed stoneware lids of the same cream, each turned to fit exactly ONE plate diameter (20 / 26 / 32 cm), 4 cm tall with a plain round knob 3 cm across on top; a lid's rim meets its plate's rim flush; a wrong lid overhangs or falls short of the top plate's rim by a full finger-width — the fit or misfit is the whole read.
- **The seated pair:** lid rim flush on plate rim, knob up, ready to be carried as one unit — both leave the tower together.
- **The held-back lid:** a wrong lid is held flat against the performer's chest in the withdrawn hand (invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, weight back) — never offered to the tower, never set down beside it.
- **The finished tray:** the setting's own plain flat pine tray `#D9C1A0`, 50 × 35 cm, 3 cm lip, standing flat on the table beside the tower; seated plate+lid pairs rest on it side by side in arrival order (not graded); never a basket.
- **The trivet:** the setting's round cork trivet, `#B8946A`, 30 cm across, 2 cm thick, under the tower on the plain square pine side table; when the tower is empty the bare trivet (or bare table top) is the whole stack.
- **Scale:** the table top at the performer's hip; the tower's top plate at the performer's chest height; lids are one-hand objects.
- **No hand lifts plates:** plates arrive and are set down; only lids are handled. No size order across the tower, no bin, no output rail, no numerals on plates or lids.

## States & variants
- `push` — a new plate arriving onto the tower (plate only, no lid in frame).
- `match` — a lid seated flush on the top plate, the pair about to lift to the tray.
- `mismatch` — a lid that does not fit held back against the chest; the top plate bare.
- `empty` — the bare trivet on the table top, the tray holding every seated pair.
- Lid sizes: three (20 / 26 / 32 cm); the variant strip shows one lid of each on its matching plate and one misfit.

## Never
- Never a size-graded tower (that is the heap's `shelf-rank` shelf or a sorted run) — no size order across the plates.
- Never the stack-as-setting's lift here: the top plate stays seated when this prop rides in a nested tower (`next-cells-plate-tower`, `two-plate-towers-queue`); the floating top plate belongs to the `plate-tower` setting alone.
- Never a basket for the finished pairs (`minion-basket` is a returned value) and never a bin under the tower (a bin below is the trophy shelf's overflow).
- Never Mr. Null (`null-doorway`) for the misfit — the invalidity is the held-back lid and the performer's recoil; never a darkened, roped or boarded slot.
- Never a lid with markings, colour coding or a second knob; jar lids carry no meaning and are not this prop.
- Never a hand lifting a plate (a human's hand re-ranking is `shelf-rank`).

## Where it lives
Setting `plate-tower` (the stack) only, as the DATA group; it also rides miniaturised inside `open-machine` on the `workshop-bench` when a design problem holds a matching stack. No beacon owns it — the performer is any cast human doing the one verb (seating or withholding a lid). Related props: `cross-empty-slot` (the bare trivet is its stack form).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the plate-and-lid kit on a plain neutral studio ground: (1) three-quarter hero — a teetering tower of five cream stoneware plates of three unordered diameters on a round cork trivet, a domed lid seated flush on the top plate; (2) straight-on front view; (3) profile view showing the flush rim fit; (4) a 200-px thumbnail crop; (5) a strip of states — push (bare plate arriving), match (lid flush), mismatch (lid overhanging the top plate's rim by a finger-width, shown lifted off), empty (bare trivet), and the beech finished tray holding three seated pairs.
[DETAIL] Plates: cream #EFE8DA, matte glaze, 2 cm rim, diameters 20 / 26 / 32 cm, no size order. Lids: same stoneware, shallow dome 4 cm tall, plain 3 cm knob, each fitting one diameter exactly. Tray: plain pine #D9C1A0, 50 × 35 cm, 3 cm lip. Trivet: cork #B8946A, 30 cm. Table-top scale: tower top at a chibi's chest.
[NEGATIVE] No text, no numerals, no characters, no room, no basket, no bin, no size-graded tower, no floating lifted plate, no glow or beam as meaning, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] The plain plate-tower room, empty of characters, key light raking from beside and above the doorway. On a plain wooden table at hip height: a round cork trivet holding a teetering tower of five cream plates of three unordered diameters, a shallow domed lid seated flush on the top plate (the match instant, frozen); beside it the plain pine finished tray with two seated plate+lid pairs in arrival order. No loose lid anywhere — a misfit lid is only ever held against a performer's chest, and this plate has no performer. Warm-neutral walls, bare floor, nothing else salient (≤ 7 elements).
[DETAIL] Plates #EFE8DA, lids same stoneware with plain knobs, tray plain pine #D9C1A0, trivet cork #B8946A 30 cm; the top plate seated, not lifted (no characters means no stack-setting lift).
[NEGATIVE] No characters, no text, no basket, no bin, no size order, no rug focal, no second light.
```

## For the room author
- Spec: `setting: plate-tower`, `props: [plate-and-lid: <the state — lid seated on the top plate / lid held back against the chest / bare trivet>]`; the performer is named in `cast:` and carries the one verb (seating or withholding the lid).
- Prompt `[MODIFIERS]` line: "plate-and-lid: a domed bone-white lid seated flush on the unordered plate tower's top plate, seated pairs on the beech tray beside it, bare cork trivet when empty".
- Density: free (the DATA group of the stack room).
- No beacon paste block — this is a prop; the invalidity face comes from the emotional score (recoil, lid held to the chest).
