# Magnifying glass — `magnifying-glass`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A magnifying glass as big as a dinner plate held an inch from one small working part of the room's furniture, with a soft brush in the other hand.

## What it means in a room
- **Stable meaning:** The data structure itself is the idea (structure-star rooms, §4.3)
- **What the student infers:** pick the structure: a hash map's `O(1)` hook, a stack's top-only plate, a queue's rope-line
- **Reads at thumbnail by:** its setting (class D) — the room's structure furniture names the family, and the round plate-sized lens silhouette pressed to one detail of it says "look here". The disc-on-a-handle and the furniture survive grayscale and profile.

## Canonical look — the spec every render must match
- The lens: **dinner-plate sized** — a clear glass disc 26 cm across, 1.2 cm thick at the centre, in a **brass rim** (#B8923E) 1.5 cm wide, on a **dark walnut handle** (#4E3421) 20 cm long with a brass ferrule (canon choice). Glass is clear with a faint cool edge tint; it magnifies what is behind it plainly and **casts no beam, pool or caustic** onto the room.
- The brush in the other hand: a soft round dusting brush — natural pale bristles (#C9A877), 6 cm dome, short walnut handle 12 cm — **paused**, not sweeping.
- Held **an inch (2.5 cm) from one detail** of the structure furniture; the performer leaning in past comfort, head craned over it, lids wide, mouth slightly open, weight over the toes.
- **The detail under the lens is always the structure's operation frozen**, never an idle piece of furniture:
  - key-cabinet: one numbered tag hanging on the one hook that matches it (or a hand's open palm over a bare hook for a miss).
  - plate-tower: the top plate alone lifted a hand's width **by nothing** — no human hand on it.
  - ticket-hallway: the front of the rope-line being served at the counter.
  - breaker-panel: a lower switch being read while one large upper switch stands thrown (`lazy-switch`); the depth-scale human stands in frame because it is a tree.
  - stairwell-landing / nesting-drawers: a landing or drawer of a structure built and merely held, the depth-scale human in frame (may be the same person).
- On the reference sheet and default in-situ plate, canonical Prof. Quest holds lens and
brush — white hair, moustache and beard, goggles, explorer outfit, giant backpack, exact
face and palette — carrying the beacon's full working face. Room renders may recast to
another eligible canonical human; the retired house stand-in is forbidden.
- Deliberately absent: no text or numerals on rim or handle, no light through the lens, no second lens, no loupe, no notebook, no other beacon's props anywhere in the room.

## States & variants
- Detail under the lens — tag on its matching hook (sheet default); palm over a bare hook; the lifted top plate; the rope-line's served front; the lazy switch; a held landing or drawer.
- Lens angle — face-on to the detail (default) or tilted to show the magnified detail to the camera.
- none further; the lens and brush are constant.

## Never
- Never a human hand lifting the plate or re-ranking a shelf under the glass — a human lifting graded objects is `shelf-rank` (heap); the stack's top plate is lifted by nothing.
- Never beside another performed beacon's props — the glass appears only in structure-star rooms; a room with a `shelf-rank`, `split-staircase`, `re-link`, `big-head` or any other fired beacon has no magnifying glass.
- Never a beam, spotlight, glow or caustic from the lens — light is never a technique's encoding.
- Never a small pocket lens — dinner-plate size only; never a pointer, rod on a pedestal, or a `high-water-peg` under the glass.
- Never Mr. Null's static or a drained tile under the lens — emptiness under the glass is the bare hook or bare trivet.

## Where it lives
- Settings: `key-cabinet` (default host), `plate-tower`, `ticket-hallway`, `breaker-panel`, `stairwell-landing`, `nesting-drawers`, and any other structure-star room.
- Rides under: any human performer. The brush is part of the paste block and stays in the free hand in every render, so this is a two-handed beacon: Ben never performs it (his donut keeps one hand busy) and appears only as a witness. Prof. Quest is the personality default.
- Implementation props: `map-bare-tag-vs-keyed-tag`, `bare-hook`, `lazy-switch`; `plate-and-lid` when the stack room shows matched pairs.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the magnifying glass on a plain neutral studio ground:
canonical Prof. Quest holds a dinner-plate-sized clear brass-rimmed lens an inch from one
numbered tag on a hook, a soft dusting brush paused in the other hand, leaning in with head
craned. Panels show three-quarter hero, through-lens front view, profile, thumbnail, the
lens and brush alone, the lens over a top plate lifted by nothing, and a bare hook state.
[DETAIL] Lens 26 cm across, 1.2 cm thick, brass rim (#B8923E) 1.5 cm, walnut handle
(#4E3421) 20 cm with brass ferrule; brush pale bristles (#C9A877) 6 cm dome, 12 cm handle;
clear glass, faint cool edge tint, no beam; Quest's white hair, facial hair, goggles,
explorer outfit, giant backpack, face and palette stay canonical; face tell — leaning in
past comfort, head craned, lids wide, mouth slightly open, brush paused, weight over toes.
[NEGATIVE] No text on the lens, no generic people, anonymous children or adults, grey
mannequins, room, beam, glow, caustic, second lens, shelf being re-ranked, other beacon
props, or extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The entry-hall key cabinet room with canonical Prof. Quest: a free-standing
pegboard grid of identical hooks hung with small numbered tags, warm-neutral plaster,
plank floor, key light raking at 45°, deep focus. Quest, exact white hair, facial hair,
goggles, explorer outfit, giant backpack, face and palette, leans in with a dinner-plate
brass-rimmed magnifying glass an inch from one tag on its hook, a soft brush paused in the
other hand, head craned, lids wide, mouth slightly open, weight over the toes.
[TONE] Bright curiosity, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no beam or glow from the lens.
[NEGATIVE] No generic or anonymous person, no readable text beyond small tag numerals, no
beam or glow from the lens, no shelf, no second light, no other beacon props, no extra props.
```

## For the room author
- Reference: `[BEACON:magnifying-glass performed by <HUMAN>]` (structure-star rooms only) · `setting: key-cabinet` (or the structure's room) · `props: [map-bare-tag-vs-keyed-tag]`, `[bare-hook]`, `[lazy-switch]` as the room needs.
- Paste block (verbatim, begins the `[BEACON]` block): `a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand`
- Then one mid-action clause naming the frozen operation under the lens and the face tell: leaning in past comfort, head craned, lids wide, mouth slightly open, brush paused, weight over the toes.
