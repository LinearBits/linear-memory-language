## 3b. The Light Law — how the key light reads

Every room owes the grammar **exactly one primary light source** (§1.1, §9), and tone
rides on its temperature (§8a). This law fixes where that source sits and what it may mean.
No character owns light; any human may carry a lamp, and the lamp is a prop.

1. **Off-frame by default.** The source stands outside the doorway and only its light
   enters. It costs **zero** salient elements (§1.6) and is never drawn — which is also why
   the key light comes from the **door side** and leads the eye door → anchor. Door-side
   means **from beside and above the doorway, raking across the room at roughly 45° to the
   camera axis — never from directly behind the camera** — so relief (ripple rings,
   footprints, trench, rug stripes, the step-aside shadows) casts short readable shadows.
2. **Precedence.** Tone owns the light's **temperature and shape**; this law owns its
   **origin**.
3. **The deep-source exception.** Two registers move the single source off the door side by
   design: **quiet suspense** (the one pool of lamplight) and **hushed wonder** (the glowing
   focus as the room's only source). In those rooms the deep source is legal — and the spec
   notes must name the exception. Every other register keeps the door-side wash; there is
   never a second source either way.
4. **Light is never a technique's encoding — with narrow carve-outs.** No _technique_ may
   use glow, beams, or shadow as its encoding; Badger's headlamp, a carried lamp, and
   screen glows are props that may light their own work but never carry the room's
   meaning. The carve-outs: **state markers** — small self-glows that mark data state
   (lit/flipped tiles, twin glowing duplicates) are staging (§6), not light sources, and
   may never cast light into the room; **the oddity** — impossibility is its job, so it
   may bend, aim, or defy any light (a beam turning a corner), though a technique still may
   not hide its encoding inside that impossibility; and **the lantern corridor junction**
   (§5) — the one setting whose own furniture lamps carry meaning by the bindings below;
   they are fixtures of the setting, never the key light.

**Shortest-path bindings** (the lantern corridor junction, §5 — owner-free; any human may
carry the lamp as the `lamp-carrier` beacon; use these exact mappings):

| Algorithm            | Light                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| Edge weight / cost   | Corridor **length** — the farther the room, the dimmer it arrives                                      |
| Greedy frontier      | The next-brightest doorway not yet stepped through                                                     |
| Settled set          | Corridors already lit and left behind                                                                  |
| Relaxation           | A shorter corridor found late — the room ahead **brightening a second time**                           |
| Unreachable node     | A corridor of black glass the light will not enter                                                     |
| Negative edge        | A corridor that **drinks** light and leaves the junction dimmer than before — why Dijkstra breaks here |
| Bellman-Ford re-walk | The same corridors walked again after the drinking one, re-lighting what it dimmed                     |
| A\* heuristic        | A warm draft from the goal that tilts the light toward one corridor before it has been walked          |

---
