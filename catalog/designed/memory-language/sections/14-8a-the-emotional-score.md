## 8a. The Emotional Score — faces, state & tone

Emotion rides on characters already counted in the density budget, so it is never left
blank — and every face has a job. Three jobs, never confused:

- **Working faces are technique redundancy** — the beacon's (or owner's) recipe, a second
  certificate of the anchor's verb for the glance test, constant across every room that
  beacon appears in.
- **State faces are algorithm events** — success, failure, comparison, invalidity,
  yielding, remembering, waiting, taking-the-best-now, keeping-only-the-top,
  cut-before-entering, been-here-before. They belong to the ACTION, are carried by whoever
  performs that event (the laughing minion, the sad returner, the yielding canonical
  lineup members),
  and **never collide with the reaction face**: a support carrier wearing a state face
  never also takes the reaction, and a state beacon's performer never takes a second face.
  **State beacons** — beacons whose working face is a row of the state vocabulary below, so
  the face _is_ the inference — are exactly: `big-head`, `rolled-sheet`, `greedy-grab`,
  `shelf-rank`, `sad-return`, `minion-basket`, `barrier`, `looping-footprints`,
  `two-walkers`, `shortest-rope`, `too-hot-too-cold`, `split-staircase`, `taller-arrival`,
  `shuffled-deck`, and the `null-doorway` performer. Every other beacon's working face
  (`minions`, `gear-nest`, `family-table`, `re-link`, `booking-board`, `tile-march`,
  `lamp-carrier`, `sliding-window`, `long-arms`, `chalk-pair`, `byte-switches`,
  `magnifying-glass`, `open-machine`) yields to the performer's reaction under rule 1.
- **Per-room emotional memory lives only in the reaction × oddity binding** — one face,
  aimed at this room's unique impossibility.

A §1.8 event effect may change a participant's visible state only when the worked trace
supports it. Give that participant one state face/body recipe; the effect does not
authorize a second reaction face aimed at the oddity. Do not add helped or harmed
people merely to contrast expressions. One room-wide tone keeps the anchor focal;
count any necessary participant as cast and an element under §1.6.

_(Numbered 8a so every existing § reference stays stable.)_

### Faces

- **No neutral faces, ever.** Every visible character holds exactly **one** legible
  emotion, carried by the whole body — posture, hands, shoulders, ears, tails amplify
  the SAME state, never a second one. Expressions must survive profile view (§9).
  Mr. Null is the one sanctioned blank: he has no face to hold.
  The §3.7 photograph is a static earlier moment, never a second live reaction; inference
  participants keep one context-supported working/state face. The carrier dog's body
  lean toward the matched answer supplies its eager focus; ears alone never do.
- **Expression scale.** At the published room thumbnail, the reacting character's head
  direction and whole-body lean must still point to the oddity; at normal room size,
  the brow, lids, and mouth must show the assigned recipe. If the face collapses into a
  generic smile or becomes too small at normal size, move the camera or character closer.
  Do not add a duplicate face, emotion icon, caption, or an oversized head unless the
  fired beacon itself requires that proportion.
- **Recipes are stills, and nothing smaller than a head-tilt carries a reading alone.**
  No darting, flicking, or shifting eyes — name the single place the eyes are. Squints are
  whole-face (one eye narrowed to a slit, the cheek pushed up); brow states are bilateral
  (never one brow); every recipe must survive profile view and ~200 px.
- **The anchor wears the working face of its owner or beacon** (§3.1, §3.2 recipe
  column) — the emotion OF the technique, whoever performs it.
- **Exactly one Reaction Face per room, by default** — the oddity's witness, aimed: gaze
  line and body vector pointed at the oddity, so the face is undescribable without naming
  what it reacts to (this is what makes it per-room memory, not a stock expression). Two
  reactions read as chaos.
- **Who takes the reaction** — in order:
  1. **Direct contact** — the oddity is in or against the anchor's hands or body (a hand
     stopped flat against the bricks, a tag shoving a frame, a deck reshuffling in the
     grip): the anchor's performer or owner takes the reaction — the performer's own
     reaction recipe (§8a(c)), the owner's fixed one (§8a(b)) — and that reaction
     recipe **replaces** the working recipe on that body: still one face, written in the
     OWNER or BEACON block (§12). The beacon's props and body shape (the big head, the
     long arms, the window frame) keep the technique legible while the face reacts.
     **Exception — state faces are never replaced.** A §8a state beacon (the list above)
     keeps its working face on direct contact, because that face _is_ the inference; the
     reaction then falls to rule 2 or 3.
  2. **A cast witness** — otherwise (the anchor _causes_ or merely _sees_ the oddity, or
     keeps a state face) the reaction goes to a support human, or to a beacon-free human
     cast purely to witness (`witness:`, §3.4 rule 6); the anchor keeps its working/state
     face. Support carriers of state faces (minions, returners, canonical lineup members)
     never
     witness.
  3. **Exemptions — legal only at cap; zero reaction faces, named in the spec notes with
     the §1.6 element count.** An ambient or state-forward exemption may be declared only
     when adding a beacon-free witness would push the count past 7 (8 under the §4
     overflow); under cap the witness is mandatory, gaze and body aimed at the oddity. The
     **ambient exemption** — the oddity is scene-borne (lighting, architecture) rather
     than an event — the anchor's gaze acknowledging the ambience counts as the witness
     (an acknowledging gaze is not a reaction face — Buffer's serene gaze may do it without
     breaking his witness ban, §3.5). The **state-forward exemption** — every character in
     frame carries an owner face or a state face the inference needs; the state faces are
     then the room's emotional memory. For a state-beacon anchor the oddity must be an
     event the witness can react to, never architecture alone (§8 rule 2).
- **Emotion-bleed guard.** Image models homogenize expressions across a cast. Whenever a
  reaction face **or more than one distinct state face** is present, the render prompt
  MUST carry the contrast line, naming every other character's mouth state explicitly:
  _"Only <X> reacts (<X's mouth state, e.g. O-mouth>); <each other character by name>:
  <mouth state, eye state in ≤6 words>"_ — e.g. "Buffer: eyes half-closed, tiny smile;
  Badger: jaw set, mouth closed". When canonical people-as-data are present, add: _"the
  lineup members keep their canonical identities and hold only their posture state."_
  When minions are present, add: _"only the returning
  minion laughs; the working minion's face is hidden (head down, back to camera); the main
  human's lips are parted, not laughing."_
- **Prompt with recipes, never nouns.** Emotion nouns ("pride", "glee") collapse into
  one generic grin at chibi scale. §12 face directions use the mechanical recipe —
  brow, lids, mouth, head, weight, hands — never the label alone.
- **Whole-body cause and effect.** Name one visible cause, the gaze target, mouth and
  brow state, shoulder line, hand contact, and weight shift in the render prompt.
  A happy outcome opens the chest and releases the hands; a sad loss drops the
  shoulders and gaze; worry braces the stance; surprise recoils toward the cause.
  These are recipes for the existing character, not permission for an extra actor or
  second event. The 26 inference cues keep their own state recipes and evidence.
- **Cross-cultural floor.** Only the broad-read basics are assumed legible everywhere:
  joy, surprise, worry, frustration, sadness, calm focus. Any richer state (suspicion,
  wonder, satisfaction, sheepishness) must be **context-supported**: posture plus prop must
  carry the state even if the face misreads. Animal signals never carry a reading
  alone — a tail or ear cue must be paired with a universal body cue. **Banned
  gestures:** thumbs-up, OK ring, V sign, beckoning, winks, tongue-out, and
  index-finger pointing at people.
- **Buffer never serves as the room's reaction witness** — his non-reaction is a running
  gag, usable only alongside another character's true reaction (see Longest Substring,
  §11). Like his slow-pointer ban in §3.5, this keeps his one meaning intact. **Mr. Null
  never reacts and is never the witness.**

#### The state-emotion vocabulary — algorithm events as bodies

These recipes encode what the algorithm is _doing_ at the frozen instant. They belong to
the ACTION, so they never compete with the one reaction face. Every performer of a beacon
whose meaning is an event wears the matching state recipe; canonical people-as-data wear
the posture half only. Each row is mechanical (brow / lids / mouth / head / weight / hands), and the
last column names the one thing that keeps it apart from its nearest neighbour at chibi
scale.

| Algorithm event              | Code event it stands for                                       | State face & body (recipe)                                                                                                                                                                                                                                                         | Carried by                                                                                                                     | Distinct from its neighbour                                                             |
| ---------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| **Success / value returned** | A subproblem returns; the target is found; the check passes    | Laughing: brows up, eyes crescent, mouth open wide, corners up, chin up, arms up or basket held out in both hands at arm's length, stride long, weight forward on the front foot                                                                                                   | `minion-basket`; the finder at the end of any search when the target is in hand                                                | mouth corners up, chin up — never the round O of shock                                  |
| **Failure / dead end**       | A recursive branch fails; undo the latest choice and backtrack | Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, weight back on the heels, walking back over their own out-and-back footprints                                                                           | `sad-return`; any human backing out of a dead branch (Badger keeps his fixed determination — the dead end reads in the tunnel) | palms out, walking, head down — never a half-turn, never standing still                 |
| **Comparison — midpoint**    | Test `mid`; too high / too low                                 | "Too hot": head jerked back, brows up, mouth open, shoulders up · "too cold": leaning in, brows knotted, lips pursed, hand cupped toward it; the testing hand stays ON the midpoint; the other hand already pushing the discarded half away, weight shifting off the rejected side | `too-hot-too-cold`                                                                                                             | mouth open, hand still ON the midpoint — never the withdrawn hand of invalidity         |
| **Comparison — landing**     | Compare at the node; choose a subtree                          | Squint-and-choose: one eye narrowed to a slit with the cheek pushed up, chin tucked, head tilted from the landing's value to the chosen flight, facing down the well, one boot on the chosen flight, a flat palm toward the discarded flight                                       | `split-staircase`                                                                                                              | facing DOWN the well with a flight discarded — never the depth-scale body's upward gaze |
| **Comparison — appraisal**   | Pick the cheaper edge                                          | One knee down, one eye narrowed to a slit, cheek pushed up, head tilted toward the ropes, fingers pinching two lengths, lips pressed                                                                                                                                               | `shortest-rope` only                                                                                                           | kneeling on the floor between tables — never items held at chest height                 |
| **Comparison — two fronts**  | Pick the smaller head of two runs                              | Standing, two held items at chest height, eyes on the smaller of the two, lips pressed, brows level, the chosen hand already lowering                                                                                                                                              | the `minions` combiner at the merge instant; the `re-link` merge (spec notes "appraisal instant")                              | standing, items at chest height — never kneeling over ropes                             |
| **Invalidity**               | The validity check fails; skip this choice                     | Mr. Null's blank stare through the doorway; the human's invalidity recoil — brows up, lids wide, mouth pulled tight, head pulled back, the piece held back against the chest in the withdrawn hand, weight back and away from the doorway                                          | `null-doorway` (+ the performer at the candidate)                                                                              | mouth tight, hand withdrawn holding the piece — never mouth open on the midpoint        |
| **Yielding / popped**        | Pop while the top is smaller than the newcomer                 | Resigned step-aside: brows soft, lids down, mouth flat, shoulders down, hands at the sides palms in, standing, a half-turn away, weight on the outside foot; the arrival chest out, chin up                                                                                        | the shorter canonical lineup members of `taller-arrival`; any canonical person leaving a structure                            | hands at the sides, palms in, standing, half-turn away — never palms out, never walking |
| **Remembering / cache hit**  | The sub-answer is already known; reuse it                      | Calm "already know it": brows level and relaxed, lids half-lowered, small closed smile, head tilted toward the earlier answer, finger already resting on it                                                                                                                        | top-down `big-head`                                                                                                     | head tilt + finger on the answer — never Buffer's level serenity                        |
| **Building from solved states** | Bottom-up recurrence constructs the next result from completed earlier answers | Calm upward build: brows level, mouth closed, gaze on the next state, one foot planted at the base, one hand indicating a completed earlier answer and the other placing the next answer | bottom-up `big-head`, `rolled-sheet` | waist-down 3:1 silhouette and active next-state construction, never a memo lookup |
| **Waiting in order**         | Queue: first in, first served                                  | Patient line posture: brows level, lids relaxed, mouth closed, hands clasped low in front or hanging at the sides, weight even, facing the front of the line                                                                                                                       | queue-room canonical people-as-data; minions waiting their turn; unyielded lineup members                                      | standing square, facing the front — never a half-turn                                   |
| **Taking the best now**      | Greedy: take the locally best, never revisit                   | Decisive grab: brows high, open grin, chest out, weight on the front foot, one hand closed on the item, a GAP left in the row, eyes on the item not the row                                                                                                                        | `greedy-grab` only                                                                                                             | a horizontal row and a gap — never a shelf and a bin                                    |
| **Keeping only the top**     | Heap push/pop; `if len > k: pop`; pop the best in order        | Gatekeeper's appraisal: brows drawn down, chin tucked, lips pursed, eyes on the watched slot, one hand lifting the newcomer to its slot, the other nudging the loser over the shelf edge into the bin (or lifting the top trophy off onto the output row)                          | `shelf-rank` only                                                                                                              | a vertical shelf with a bin or output row — never a gap in a row                        |
| **Cut before entering**      | Bound fails; the branch is never visited                       | Lowering the bar while turning away: brows level, mouth closed and firm, gaze past the barrier to the next open branch, no footprints beyond the bar                                                                                                                               | `barrier`                                                                                                                      | the bar lowered before any footprint — never a walk back                                |
| **Been here before**         | Visited-set hit; fast meets slow                               | Stopped mid-stride, head down at the old print under the boot, brows up, mouth slightly open, weight caught on the back foot                                                                                                                                                       | `looping-footprints`; the slow walker of `two-walkers`                                                                         | stopped ON the ring — never walking out-and-back                                        |
| **Held breath (searching)**  | The instant before the find; the next candidate chosen         | Lids wide, mouth closed, head turned to the next candidate, weight on the toes, hands low                                                                                                                                                                                          | `lamp-carrier`; any searcher the instant before the find                                                                       | mouth closed, hands low — never the open-mouth recoil                                   |

#### (a) Per-beacon working faces — the score's index

The full recipes live in each beacon's §3.2 row; this table is the index the encoder reads
when scoring a room and the one line per beacon that §12 pastes. Owners keep their fixed
faces (b). Where a beacon's working face _is_ a state face (the sad return, the recoil, the
laugh), the state recipe is the working face — one recipe, not two. **The tell is always a
silhouette fact** (head angle, arm, hand, weight, prop) — never eyes or brows alone. The
working-face names below are the beacon's, not any human's: a §8a(c) signature recipe that
matches one is not a casting reason (§3.4 rule 3).

| Beacon                                            | Working face                                                        | The one tell the prompt must carry                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| top-down `big-head` | Calm "already know it" (remembering) | finger already resting on the saved answer |
| bottom-up `big-head` / `rolled-sheet` | Calm upward build from solved states | foot at the base, gaze and hand on the next state; rolled sheet retains only live scalars |
| `greedy-grab`                                     | Decisive grab (taking the best now)                                 | one hand closed on the item, a gap left in the row                                                                      |
| `minions`                                         | Receiving combiner (the two-fronts comparison at the merge instant) | arms out at waist height, palms up — or two fronts held at chest height, the chosen hand lowering                       |
| `minion-basket`                                   | Laughing return (success)                                           | basket held out in both hands at arm's length, chin up                                                                  |
| `sad-return`                                      | Empty-handed return (failure)                                       | palms out, head down, walking back on the out-and-back prints                                                           |
| `barrier`                                         | Firm refusal (cut before entering)                                  | one hand lowering the bar, body already turning away                                                                    |
| `gear-nest`                                       | Hushed wonder (watcher only)                                        | hands still, head craned toward the smallest gear                                                                       |
| `family-table`                                    | Joining joy                                                         | one hand flat on each table, arms wide                                                                                  |
| `shortest-rope`                                   | Appraising (comparison)                                             | one knee down, fingers pinching two ropes, the dropped rope behind the heel                                             |
| `re-link`                                         | Live-link calm (the two-fronts comparison at the merge instant)     | steady hands on the live link under the chains                                                                          |
| `booking-board`                                   | Counting focus                                                      | finger on the divider + key (sweep) / thumbs fusing two slats (merge)                                                   |
| `tile-march`                                      | Metronome determination                                             | mid-stride, the flipped boundary at the trailing heel                                                                   |
| `looping-footprints`                              | Been here before                                                    | head down at the old print under the boot, stopped on the ring                                                          |
| `two-walkers`                                     | Fast walker's long stride; slow walker's been-here-before           | two stride lengths on one ring, the rear print about to land in the front walker's                                      |
| `lamp-carrier`                                    | Held-breath focus                                                   | lamp raised to shoulder height, head turned to the next-brightest doorway                                               |
| `sliding-window`                                  | Leading-edge focus                                                  | a hand on each upright, leaning the way it slides                                                                       |
| `two-windows`                                     | (furniture — no performer face)                                     | two one-tile frames on parallel rails, no hand on either                                                                |
| `long-arms`                                       | Stretched concentration                                             | a hand on each end, head turned to the hand about to move                                                               |
| `too-hot-too-cold`                                | Comparison recoil (midpoint)                                        | flinch back or lean in with the hand ON the midpoint, the other hand pushing the rejected half away                     |
| `split-staircase`                                 | Squint-and-choose (landing)                                         | one boot on the chosen flight, palm to the discarded one, facing down the well                                          |
| `taller-arrival`                                  | Arrival; the lineup yields                                          | chest out, chin up, mid-stride — versus the half-pace step-aside                                                        |
| `shelf-rank`                                      | Gatekeeper's appraisal (keeping only the top)                       | one hand lifting to the top slot, the other pushing the loser over the edge (or the top trophy off onto the output row) |
| `shuffled-deck`                                   | Blind draw                                                          | head turned fully away, card at arm's length overhead                                                                   |
| `chalk-pair`                                      | Transformation wonder                                               | arms lifted, chalk mid-air at the board                                                                                 |
| `byte-switches`                                   | Methodical                                                          | finger on one switch, arm along the row                                                                                 |
| `magnifying-glass`                                | Detail fascination                                                  | lens an inch from the detail, head craned over it                                                                       |
| `open-machine`                                    | Absorbed                                                            | wrists deep in the works, head tilted into the panel                                                                    |
| `null-doorway` (the human at the candidate)       | Recoil / refusal (invalidity)                                       | the piece held back against the chest, hand withdrawn, head pulled back                                                 |
| the depth-scale body (§5 Tree / Trie; owner-free) | Measuring stillness                                                 | full height on a landing (or at the drawer wall), palm on that landing's rail, chin lifted, gaze running up the well    |

#### (b) The owners' fixed faces

| Owner        | Working face (recipe)                                                                                                                                                                               | Reaction face (recipe)                                                                                                                                              |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **BADGER**   | Determination — brows down and in, lids narrowed, lower lip pushed out over a set jaw, head low, shoulders driving forward, weight on the front paw, pickaxe mid-swing, headlamp steady on the work | Startle — brows shot up, mouth open, recoil half-step, weight back, pickaxe hand frozen mid-swing, free paw thrown up; ears back (paired with the body cue)         |
| **GIGABYTE** | Hunger-joy — mouth wide open in a grin, eyes crescent-happy, belly forward, claws spread at the landing, rings spreading                                                                            | Straining frustration — braced claws, brows knotted, mouth clamped with the lips pulled back over the teeth, whole body straining at the thing his ring cannot pass |
| **BUFFER**   | Unbothered serenity — half-lidded, tiny smile, deliberate hands                                                                                                                                     | Static gag: eyes fully closed mid-blink while the hand keeps placing the tile perfectly straight — _still_ serene (gag only)                                        |
| **MR. NULL** | None — blank white missing-pixel eyes, no mouth, perfectly still                                                                                                                                    | None — never reacts                                                                                                                                                 |

#### (c) The free humans' repertoire — signature recipes for casting by emotion

Each human's 2–3 signature recipes: their home-range working faces (the states they carry
most legibly — used to _cast_, the beacon's recipe is what they then perform) and their
own reaction recipe (what they wear when they take the reaction — as the performer under
rule 1, or as the witness under rule 2). **Every reaction recipe names a body vector; the
spec completes it with the oddity ("toward the bricks").** The reaction family is the axis
the §5b neighbor contract checks. A signature recipe that equals a beacon's working face
is not a reason to cast that human for that beacon (§3.4 rule 3).

| Human     | Signature recipe 1                                                                                                                                                       | Signature recipe 2                                                                                                                            | Signature recipe 3                                                                                    | Reaction recipe                                                                                                                                                                             | Reaction family |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| **BEN**   | Delighted certainty — brows high and relaxed, wide open grin, chest out, weight rocked back                                                                              | Appetite — lids low, lips parted, eyes on the prize, hand already reaching                                                                    | —                                                                                                     | Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the cause, weight back, grip loosened, donut forgotten                                            | surprise        |
| **TYA**   | Bright focus — brows level, eyes locked on the work, small closed-mouth smile, leaning in                                                                                | Eager lean — up on the toes, hands on the work's edge, mouth open in a small breath                                                           | —                                                                                                     | Shock — O-mouth, round eyes, whole body twisted toward the cause                                                                                                                            | surprise        |
| **H**     | Appraising focus — one eye narrowed to a slit, cheek pushed up, slight chin tuck, head tilted toward the thing judged, down-gaze along his pointing finger (never blank) | Measuring stillness — full height against a structure, chin lifted, gaze running _up_ it, palm flat on the landing's rail, spine straight     | —                                                                                                     | Measured double-take — brows up, mouth closed, head and chest turned toward the cause, chin lifted, one hand paused mid-gesture, weight back on the heels                                   | appraisal       |
| **LEO**   | Quiet recognition — soft closed smile, relaxed lids, the work tilted toward him                                                                                          | Small dejection — head down, boots dragging, glasses slid to the nose tip                                                                     | Shy wonder — brows up, mouth slightly open, chin down, eyes up at the thing, hands clasped            | Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the cause, weight rocked back                                                                 | appraisal       |
| **NESS**  | Investigative intent — brows drawn, head craned toward the clue (posture carries it)                                                                                     | Hunter's crouch — knees bent, head low, eyes cutting ahead, one hand flat on the floor or rail                                                | Empty-handed trudge — head down, shoulders dropped, palms out, curls forward over the face            | Doubting lean — chin tucked, head turned toward the cause, one eye narrowed to a slit with the cheek pushed up, mouth pulled to one side, weight back on the far hip, free hand half-raised | appraisal       |
| **LINK**  | Satisfied calm over finished work — closed-mouth smile, steady hands, unhurried shoulders                                                                                | Careful hands — brows knit, lips pressed, head close to the work, hands slow and steady                                                       | Relief — brows up, eyes closed a beat, mouth open in an exhale, shoulders dropped, hands off the work | Wince — shoulders up, teeth showing, head turned to the cause, flinching lean-back                                                                                                          | defensive       |
| **BRUNO** | Warm joy — closed-mouth smile, chin up, arms wide                                                                                                                        | Steady strength — feet wide, elbows out, chin level, slow breath, hands flat on the work                                                      | —                                                                                                     | Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the cause                                                                               | defensive       |
| **DEX**   | Eureka wonder — eyes and mouth round, arms lifted, hands open                                                                                                            | Sly mischief — crooked grin, chin down, eyes up, one hand behind the back (context: the trick object in frame — a palmed card, a swapped jar) | —                                                                                                     | Sheepish oops — shoulders to ears, half-smile, eyes down at the mess (context: the mess is in frame)                                                                                        | sheepish        |
| **QUEST** | Scholarly fascination — leaning in past comfort, glasses slid down, lids wide, mouth slightly open                                                                       | Weary trudge — goggles pushed up, pack straps sagging, palms out, boots heavy                                                                 | —                                                                                                     | Flustered scramble — knees bent, arms juggling, mouth open, eyes and goggles turned to the cause, weight forward                                                                            | surprise        |

### Tone — the register of the scene

Every room is scored in exactly **one** of five registers, at a stated **intensity**
(subtle / medium / theatrical). Tone is expressed through — in priority order —
**key-light temperature and light-shape** (even wash / single pool / shaft) and **air**
(dust motes, steam, stillness); **window weather** is an optional reinforcer only where a
window exists. Tone never changes costumes, canonical surface identities, rug stripes, or the
runtime danger class (§7a).

| Register           | Default intensity | Feels like                                                                               | Typical algorithms                                                                        |
| ------------------ | ----------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Steady craft**   | subtle            | warm even wash, sleeves rolled, unhurried competence                                     | sorting, two pointers, prefix sums, list surgery, window sweeps, table-filling DP         |
| **Quiet suspense** | subtle→medium     | held breath, long shadows, one pool of lamplight                                         | search, backtracking mid-hunt, detection before the find, the sweep before the count      |
| **Warm triumph**   | medium            | golden hour, dust motes, lifted chins                                                    | greedy picks, final merges, answer reveals, minions coming home with baskets              |
| **Comic chaos**    | theatrical        | mid-crash energy, ONE startled witness, the rest heads-down mid-work, something toppling | overflow traps, monotonic-stack step-asides, worst-case demos, a ripple stopped by a loop |
| **Hushed wonder**  | theatrical, slow  | cool dimness where the glowing focus IS the room's single primary source, wide eyes      | recursion reveals, divide & conquer, oddity-forward rooms                                 |

Binding rules:

1. **Suitability:** the register must match what the algorithm's _turn_ feels like to
   run — never picked for variety alone.
2. **Contrast:** course-neighbor rooms must differ in register where suitability
   allows; where neighbors legitimately share a register (technique-clustered
   courses), they MUST differ in **intensity or light-shape** — the second axis exists
   precisely because suitability clusters.
3. **Theatrical binding:** arousal narrows attention, so in comic chaos and hushed
   wonder the most arousing element must BE the anchor's action + oddity as one unit —
   never a separate spectacle elsewhere in frame.
4. **Rug protection:** the neutral rug has one complete stripe band visible under
   the register's key light; difficulty depends on the stripe count alone.
5. **The floor is "distinct".** Subtle is a register, not an excuse — "neutral
   documentary" is banned.
