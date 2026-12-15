## 12. Prompt Assembly

Every render prompt is built from the spec, in this order, matching the house Veo/image
conventions (paste-ready, `[STYLE]` verbatim, §3.6 paste blocks verbatim and unedited).

**Budget (binding).** Image models attend to the head of a prompt and lose the tail.
Use **≤380 words beyond `[STYLE]`** for an ordinary one-performer room. A reviewed
six-object v2.4 additional room may use **≤540 total words** to keep its data,
reaction and hazard explicit; cut decorative description before evidence. Each
additional support performer adds at most 75 words. `[STYLE]` is the fixed block below and is **not** counted against the ordinary
room's budget (it is identical in every prompt), `[SETTING]` ≤35, `[OWNER]` ≤60, `[BEACON]` ≤45 (its §3.6 block +
one action clause + one face tell ≤12 words; a proportion beacon's contrast line may run
12 words over), `[CAST]` ≤30, `[WITNESS]` ≤45, `[NULL]` ≤30, `[MODIFIERS]` + `[DATA]` ≤35
together, optional `[EFFECTS]` ≤40, `[ODDITY]` ≤25, `[TONE]` ≤40, `[RUG]` ≤20, `[DANGER]` ≤75 or legacy `[CLIMB]` ≤25,
`[TRAP]` ≤15, `[TEXTURE]` ≤36 for five concise details. When a
face must be compressed, keep the §8a(a) tell and drop the brow/lid clauses first. If the
model's limit is lower than the assembled prompt, compress `[TEXTURE]` to five short
surface or injury details and remove other decorative wording, then remove an optional trap or
inference from the spec and regenerate. A reference-required
modifier, fired owner/beacon or mandatory reaction witness cannot be silently dropped.
When the depicted event has a supported §1.8 effect, preserve its visible resulting
state while shortening scenery. Do not add an effect that the trace does not support,
or a second person just to create a contrast.
Recheck every semantic requirement and the density ledger after shortening; if the full
proof still does not fit, change the composition or withhold the render.

An optional `[INFERENCE:<id>]` block (§3.7) follows `[EFFECTS]` when present (otherwise
`[DATA]`) and precedes `[ODDITY]`.
It uses at most 80 words within the existing room budget, including any additional
participant's canonical look and single face recipe. Keep the complete visual proof and
the confusable-with guard; if it will not fit, remove the optional cue from the spec and
regenerate, rather than truncate its evidence. Its table's 4:3 `prompt` is for the
standalone study card only and is never pasted as a second setting inside a room.

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] <one sentence: room type + built-in structure furniture from §5 + locus identity
+ a clear near-to-far floor route and receding architecture; a free-standing pegboard
only in a hash-map room; the booking board carries no writing>
<the anchor next — an owner anchor is one [OWNER] block; a performed anchor is its [CAST]
block then its [BEACON] block; supports follow in the same shapes>
[OWNER:<NAME>] <paste the §3.6(a) block> — <frozen mid-ACTION with past+future evidence,
focal point if anchoring; face written as its §8a(b) RECIPE, never the emotion noun alone>
[CAST:<HUMAN>] <paste the §3.6(b) block — LOOK ONLY: no prop, no verb, no technique, no
face; Link's chains at the belt unless he performs `re-link`>
[BEACON:<id> performed by <HUMAN>] <paste the §3.6(c) block> — <one frozen mid-ACTION
clause with past+future evidence, the thumbnail tell named (§3.2 classes)>; <the
performer's face: the §8a(a) tell plus the working recipe, or the state recipe the event
demands — or, when §8a rule 1 fires, the performer's reaction recipe in its place, aimed
at the oddity>. <For `big-head`: choose "Only <performer> and any dimension twin have
the wide, tall oversized head" for top-down or "Only <performer> and any dimension
twin have the waist-down 3:1 lower body" for bottom-up; for
`rolled-sheet`: "Only <performer> and any dimension twin have the waist-down 3:1 lower body"; for
`long-arms`: "Only <performer> has stretched arms";
every other figure keeps canonical chibi proportions.>
(a furniture beacon: [BEACON:<id>] <paste block> — <where it stands, what state it shows>)
[WITNESS:<HUMAN>] <only when the spec has `witness:`> <paste the §3.6(b) block> — smaller,
beacon-free, one to two paces inside on a side wall or mid-depth beside the data, <what
they are doing in the room's own business>, their §8a(c) reaction recipe, gaze and body
aimed at the oddity.
[DIMENSIONS] <Arrays/DP only when the designated Go solution has a 2-D or 3-D array:
the original and its full-size identical copies, their distinct row/column or
origin/axis positions, and the same technique-bearing body silhouette.>
[NULL] <only when the spec has `null_marker:`> <paste the §3.6(a) MR. NULL block> —
perfectly still inside an open <row|column|diagonal> doorway at the far end of one
straight line of drained, patternless tiles from <the candidate tile>; touches nothing;
no expression; nothing else in the room static-textured.
[MODIFIERS] <each §3.3 cue and where it is drawn — the sorted run, the piles, the divider,
the cup or tank, the twin, the face-down passed bins — and each §5 implementation prop in
`props:`, drawn as a state of the furniture (the capped rail, the bare hook, the peg's
height)>
[DATA] <the one staged group per §6 — objects, or people as data described as "2–3
distinct canonical humans chosen from Tya, Dex, Ness and H, exact face, hair, costume,
accessories and palette from their supplied character sheets, one straight row by height
receding toward the light with the shortest at screen-right and heights increasing
toward screen-left, posture state only; no anonymous stand-ins, grey mannequins,
duplicates or invented characters">
[EFFECTS] <only for the spec's `event_effects`: show each pictured event's verified
resulting state with its causal evidence, reusing existing bodies and props. Omit this
block when `event_effects: []`. Keep a wrong-turn counterfactual visibly separate from
the correct reference path. Preserve one focal action, one oddity, canonical faces,
the full input/target, and the density budget; no generic happy/sad symbols.>
[INFERENCE:<id>] <only when the spec has an inference: the complete §3.7 relationship,
one consequence, visible before/after or shared-object evidence, the nearest-confusion
guard. Existing participants keep their already-assigned face; a new human begins with
the §3.6 canonical look then one state recipe; the dog is uncostumed, golden and
floppy-eared with a shallow fitted tray. For aged-wait, explicitly name the canonical
identity retained in the older live body and younger unframed photograph.>
[ODDITY] <the impossible detail, touching the anchor's action — an event, never a blocked
opening>
[TONE] <register + intensity from §8a>: <key-light temperature and shape, air; window
weather only if a window exists>. <If the §3b deep-source exception is invoked, name it
here.> <If any reaction face, or more than one distinct state face, is present:> Only <X>
reacts (<X's mouth state>); <each other character by name>: <mouth state, eye state>.
<If canonical people-as-data are present:> The lineup members keep their canonical
identities and hold only their posture state. <If minions are present:> Only the returning
minion laughs; the working minion's face is
hidden; the main human's lips are parted, not laughing.
[RUG] Neutral undyed rug with <1|2|3> border stripes, underfoot, one full stripe
band clear, understated. No difficulty color.
[DANGER] <verified complexity, bound qualification and exact §7a environmental signature>;
<one physical hazard shape and intensity that reads in grayscale>. Keep the room
walkable, the anchor/data unobscured, and the primary light unchanged. No stairs,
tree, diagram, complexity text, or framed wall picture for runtime.
[CLIMB] <only for a recorded §7a legacy-room exception, in place of [DANGER]> On a
side wall, a modest unlit framed picture of the verified time-bound's climb shape;
no letters, equations, or competing runtime cue. In a reviewed O(n) picture whose
brief requests walkers, add two or three tiny painted minions ascending inside the frame.
[TRAP] <only when the spec has `trap:`> At flank, cobwebbed boarded door ajar;
tiny horned Destiny peeks from behind its leaf; a dim recess physically hints the
wrong action in `trap:` without equations or labels.
[TEXTURE] <at least five distinct small §9 details on varied surfaces or people,
at least one beside an existing meaningful spot; keep them below the anchor,
preserve evidence, and obey the §6 empty-cell limit.
Any artist picture is painted on or hung on an interior wall; the room itself stays 3D.>
```

**Block order** follows the read path and is fixed: `[STYLE]` → `[SETTING]` → **for the
anchor:** its `[CAST:<performer>]` block, then its `[BEACON:…]` block (an owner anchor is a
single `[OWNER:…]` block — owners have no cast block) → the same pair for each support, in
§4 order → `[WITNESS:…]` (its look is inside the block; no separate cast block) →
`[NULL]` → `[MODIFIERS]` → `[DATA]` → optional `[INFERENCE:…]` → `[ODDITY]` → `[TONE]` → `[RUG]` → `[DANGER]` or recorded legacy `[CLIMB]` →
`[TRAP]` → `[TEXTURE]`. Each `[BEACON:… performed by <HUMAN>]` names its performer, and the matching
`[CAST:<HUMAN>]` block immediately precedes it. **A `pair:` renders as one block** —
`[OWNER:BUFFER ×2]`, or `[BEACON:<id> performed by <A> and <B>]` after both `[CAST]`
blocks (`two-walkers` always renders this way) — naming both bodies, the one shared
action once, and the two faces in pair order.

**Face ownership — one recipe per human, in one place.** A performer's face lives in the
`[BEACON:…]` block (an owner's in `[OWNER:…]`, a beacon-free witness's in
`[WITNESS:…]`); a `[CAST:…]` block carries **look only** — if a cast block mentions a
prop, a verb, a technique, or a face, return to §3.4. When §8a rule 1 fires, the reaction
recipe _replaces_ the working recipe in that `[BEACON:…]` block — never two recipes for one
human in one prompt. One prompt = one room = one action. If the prompt joins two actions
with any conjunction — "and", "while", a comma splice — in one OWNER or BEACON block,
return to §4.

**Canon blocks are unedited.** Every `[OWNER]`, `[CAST]`, and `[BEACON]` block begins with
its §3.6 text verbatim (§13 Canon law). Where the model accepts reference images, every
`[OWNER]` and `[CAST]` block is accompanied by that character's canonical sheet (front +
profile); the paste block still appears in text. A plate whose human or owner is not
recognizable beside the sheet at thumbnail fails the Canon law.

**Reference hierarchy for additional stills.** The authored room spec controls the
algorithm and literal data; the canonical character sheets control identity, costume,
and proportions; the prior room plates control the recognizable setting and material
family. A prior plate's mistake does not become a new rule. Name each image's role in
the prompt, then compare the new plate beside the spec, sheets, and older plates. A
new composition may move the camera and deepen the room, but it must show the same
cast and one problem-specific action without copying a prior plate's wrong cue.

For `aged-wait`, the canonical look still begins the block unchanged; the inference block
adds only the authorized age transformation and comparison photograph. Identity, costume
and any technique-bearing proportions must survive. A new inference participant's face
lives once in `[INFERENCE]`; a participant already assigned in `[BEACON]` or `[WITNESS]`
does not receive another face recipe there.

Output files follow the existing pipeline: webp at **1376×768** published to
`memory-scenes/problems/<category>/<slug>.webp` (extra variants use the
`<slug>/<name>.webp` folder shape) — see the memory-room publishing loop.

**Published-room preservation is binding.** A visual grammar correction never overwrites an
existing parent or extended plate. Create `variants/room-visual-cue.png`, publish it as
`<slug>/visual-cue.webp`, and select it as room one; the unchanged parent and extended rooms
remain available behind it in that order through the per-problem room pager.

An additional still uses the same authored spec and prompt blocks, with a camera
and action-instant direction of at most 130 words beyond the base prompt budget.
For v2.4 migration the variant spec may extend one staged DATA group to six verified
items and replace the legacy difficulty colors and climb with §§7–7a. Record the
exact old and new data values and verify the answer remains unchanged. Supply the existing room and every pictured character's
canonical sheet as image references where the model accepts them. The finished image is
reviewed against the spec, original plate, and sheets before it becomes an additional
room; generation alone is not approval.

**Teaching-asset parity.** A cipher card's actual 4:3 crop must show the defining body
proportion, prop, action, or state named by its rule at card size. Its alt text describes
visible evidence, not an intended feature missing from the pixels. This applies to owner,
beacon, modifier, implementation prop, setting, state, tone, rug, danger, and inference
art alike. A present source file and a synchronized manifest prove only availability;
if the crop cannot teach the rule, repair its artwork or withhold that teaching card.

**Sorted circular insertion seam.** In a sorted circular list, an ordinary gap accepts
`prev ≤ x ≤ next`. Only the single maximum-to-minimum seam accepts an out-of-range
value (`x ≥ prev` or `x ≤ next`). A value inside the existing range belongs in an
ordinary gap, even if the seam is visually prominent. If every node has the same
value, a full lap can end at any gap. The pictured candidate, old neighbors, new
neighbors, and circular order must all agree; a drawn seam must actually join the
maximum node to the minimum node.

**Literal-state audit.** Before approving a generated plate, count and read the
physical tiles, lit bits, selected cards, arrows, and intermediate containers as well
as the written explanation. They must describe the same input, transition, boundary
convention, and output. Reject a correct caption paired with contradictory props.
For seeded-random examples, show equal eligible choices and same-seed replay without
claiming a particular seed maps to a pictured value unless that mapping was checked
against the implementation.

---
