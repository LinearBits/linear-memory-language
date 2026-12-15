# Sad empty-handed return — `sad-return`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Someone walking back the way they came with nothing in their hands, head down, stepping beside the footprints they made going out.

## What it means in a room
- **Stable meaning:** A failed recursive branch: undo the latest choice and backtrack.
- **What the student infers:** the call returned false — `path.pop()` / restore the state, try the next candidate.
- **Reads at thumbnail by:** silhouette alone (class S) — one walking figure, head down, shoulders dropped, both palms out and empty, on a straight double line of footprints (out and back) that ends behind it. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A performed beacon with a floor mark: **one figure + one straight out-and-back pair of footprint tracks**.
- **The tracks:** two parallel straight lines of the same boot prints — the outbound line and the return line — side by side 25 cm apart (canon choice), running from the branch mouth to the dead end and back; the outbound prints point away from the camera axis's start, the return prints point back; the return line is shorter, ending under the walker's back boot; the fresh return print lands **beside** its outbound twin, never inside it. Print spacing one canon stride (≈ 45 cm); at least four pairs visible. Prints read as shallow impressions in a fine pale floor dusting (sand-colour #C9B89A on a darker floor #8A7560) so they carry both a tone shift and a short raking shadow — never chalk, never glow, never paint.
- **The walker:** canon chibi proportions, **walking** mid-stride back toward the branch mouth, facing back the way they came — never a half-turn, never standing still; weight back on the heels; **both palms turned out and empty** at hip height, arms slightly away from the body; shoulders dropped; head down.
- **Face (the failure recipe):** brows drawn in and up at the centre, lids heavy, mouth flat, head down.
- **The dead end:** the far end of the outbound line stops at a plain closed end of the branch — bare wall, bare floor edge, or the items that overshot left strewn there (the room's data kind); nothing barred, boarded or glowing.
- **Performer (canon choice):** Ness, matched to the canonical `Ness.png` character reference; never a generic substitute or mannequin.
- **Deliberately absent:** nothing in the hands, no basket, no closed ring of prints, no second walker on the tracks, no bar across the branch, no readable text.

## States & variants
- **Returning (canon):** mid-stride on the return line, the dead end visible behind.
- **Dead-end kind:** bare branch end · the overshot items left strewn in the branch · a candidate row fully tried (the tiled floor).
- **Track surface:** pale dusting on a dark floor (canon) · pressed prints in soil or sand in a tunnel room. The double straight line never changes.

## Never
- Never a closed ring of prints with a body stopped on it — that is `looping-footprints`; never two walkers on one loop — that is `two-walkers`; this is a straight out-and-back pair with a body coming back.
- Never prints with no body walking them back — those are the visited modifier (`corkboard-photo-flip`, `open-lids-behind`, Badger's trench); never chalk marks (chalk is Badger's dead end and math's arrow).
- Never a whole row turned about and standing still with no prints — that is the reversal modifier; the sad return is one figure walking.
- Never standing at the candidate tile; never sharing a sightline with `null-doorway` — when both appear, a second human at the candidate carries the recoil and the sad return walks a different row back.
- Never a basket or any object in hand (`minion-basket`); never a bar lowered across the branch (`barrier` is the cut before entering; the sad return is the walk back after failing).
- Never a half-turn, never standing still, never the head up.
- Never performed by Ben — his donut is canon in hand and the returner is empty-handed (§3.4).
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `tiled-floor` (rows of placements — N-Queens), `pantry-run` whose back wall opens into branch corridors (one per candidate), `partition-maze` (support under Badger, the trudge his tunnel implies), `stairwell-landing` only as a support walk down a rejected flight when the spec says so.
- Rides as: anchor over a choice space when nothing else walks (the backtracking-family beacon); support under Badger (Badger + the sad return); pairs with `barrier` (the cut) and `null-doorway` (the recoil) on different lines.
- Props: `cross-empty-slot` never doubles as the dead end; none attach.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: canonical Ness walking back
along a straight out-and-back pair of footprints, both palms turned out and empty, head
down, matched exactly to the supplied Ness character reference, canon proportions. Panels: three-quarter view, front view, profile view,
a 200-px thumbnail crop, and a strip of two states (returning from a bare dead end;
returning from a dead end with three plain jars left strewn at it).
[DETAIL] Two parallel straight lines of the same boot prints 25 cm apart, one stride apart
along the line, at least four pairs: the outbound line running to the dead end, the return
line ending under the back boot, the fresh print beside its outbound twin; prints as
shallow impressions in a pale floor dusting with short raking shadows. Body mid-stride,
weight back on the heels, shoulders dropped, arms slightly out, palms out and empty. Face:
brows drawn in and up at the centre, lids heavy, mouth flat, head down.
[NEGATIVE] No text, no generic character, no mannequin, no second figure, no room, nothing in the hands,
no basket, no ring of prints, no chalk, no bar or boards, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry whose back wall opens into three short branch corridors side by
side, one plain jar standing at each mouth; the corridors end in bare walls.
[BEACON:sad-return] Canonical Ness alone, matched exactly to the supplied Ness reference, walking
back along a straight out-and-back pair of footprints, both palms turned out and empty,
head down — coming out of the middle corridor, two jars left strewn at its dead end, the
outbound prints running in and the return prints ending under the back boot. Face: brows
drawn in and up at the centre, lids heavy, mouth flat.
[TONE] Quiet suspense, one cool-neutral key light from the doorway; room otherwise still;
at most seven salient elements. No text, no chalk, no bar, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:sad-return performed by <HUMAN>]` — never Ben, whose donut is canon in hand while this returner is empty-handed (§3.4) — then the paste block verbatim, one action clause (which branch failed, what was left there, where the walker goes next), and the face tell "palms out, head down, walking back on the out-and-back prints".
- Paste block (verbatim): `a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down`
- With `null_marker:` in the spec, put the recoil on a second human at the candidate and the sad return on a different row; with Badger, list it as support.
