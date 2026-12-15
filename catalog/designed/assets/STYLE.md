# House style — every asset, every room (v2.0)

Paste this block verbatim at the head of every render prompt (asset sheets and rooms alike):

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

## Global rules an asset must obey (from §1, §9, §13)
- **No language.** Zero captions, labels, signage. Allowed glyphs only: numerals 0–9, single
  letters on tiles, arithmetic symbols (+ − × = <), small pictographic arrowheads, canonical
  costume text that carries no room meaning.
- **Universal objects.** Recognisable by a 10-year-old on any continent; no brands, no era
  gadgets, no local customs; physics does the explaining.
- **Walkable, human scale.** Real furniture a person could step up to; built-in, believable.
- **One object, one meaning.** An asset never changes meaning across rooms (the §3.5 prop
  reservations are binding: pegboard = key cabinet only, chains = linked-list room only,
  basket = a returned value, striped bar across a branch = pruning, face-down deck = random,
  window frames = sliding window / two pointers, gears = recursion, static texture = Mr. Null,
  one flat row of eight switches = bits, tiered panel = segment tree, lids open = done…).
- **Reads at thumbnail (~200 px), in grayscale, in profile.** Shape and silhouette carry it,
  never colour alone, never motion.
- **Light law.** One primary light source per room, door-side by default; no asset carries a
  technique in glow, beams or shadow (state-marker glows stay small and cast no light).
- **Density.** A room holds at most 7 salient elements and 3 characters; assets must be
  designable so that one instance is enough.

## Asset sheet composition (what each `prompt.md` asks for)
A **reference sheet**, not a room: (1) three-quarter hero view, (2) straight-on front view,
(3) side/profile view, (4) a 200-px thumbnail crop, (5) when the asset has states or
variants, a small strip of those states — all on a plain neutral studio ground with the
house key light, no text. Colour and material named exactly so every room can quote it.
