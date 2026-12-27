# The Memory Room Grammar — v3.1: The Palace Wings & Human Inference Architecture

> **Status:** Canonical Architecture Specification
> **Extends:** [Memory Room Grammar v2.19](memory-room-grammar.md)
> **Core Objective:** Add a self-evident causal engine to the established Memory Room language. Problem categories map to architectural palace wings, and new plates embody their invariant in a specific physical interaction.

> **Access:** Complete authoring rules, prompts, cipher mappings, and review galleries are owner/content-admin material. The public reader may see finished rooms and learning questions, but the authoring source is served through the authenticated admin Content review.

---

## 0. Revision map and precedence — 2026-10-24

This is the consolidated authoring contract for new Memory Room plates. The
v2.19 grammar remains the source for room addresses, owners, beacons,
modifiers, settings, difficulty rugs, complexity environment, cast identities,
trap-door semantics, element budgets, and the retrieval loop. Sections 1–14 of
this document add palace-wing staging, a causal inference block, temporal and
style modes, tactile construction, and a more explicit image review. Section 15
governs additive v2 artwork and the three unpublished test rooms.

Apply the following order when two documents disagree:

1. The problem's verified reference algorithm, input contract, trace, and answer
   determine what the scene may claim.
2. A named character's retained cast sheet determines identity. A new material
   treatment may change texture and lighting, not costume, age, silhouette,
   owner role, or recognizable features.
3. The v2.19 fixed vocabulary retains its meaning. A new causal depiction adds
   an explanation of the decisive event; it does not erase a rug stripe, runtime
   environment, owner, beacon, or valid earlier plate.
4. The current correction to event effects is binding: depict a specific
   resulting state only when the reference trace supports it. An empty effect
   list is valid. The paired helpful/harmful requirement in the historical
   illustrated v2.18 book is superseded.
5. A new v2 image is an additional candidate under a dated name. Two different
   shapes may express the same concept if each independently passes the
   cause-to-code and nearest-confusion tests. Preserve earlier versions in the
   review gallery and keep unapproved candidates unpublished.

For each new room, first write the contract and a small worked trace. Then
record `causal_inference` (visual paradox, constraint question, invariant,
code mapping, counterfactual), `temporal_mode`, `style_mode`, one frozen
`visible_motion`, depth layout, verified complexity, two visible sensory tells,
and zero or more evidenced `event_effects`. Compose the picture from that spec.
Review the actual pixels at full and card size for data values, indices,
character identity, pointer direction, result, and any wrong-turn distinction.
An attractive plate with a false numeral or ambiguous action stays in review.

The manuscript `memory-language-book.md` and its existing PDF are retained as
historical artifacts; the PDF is not the current authoring rulebook. Article
storytelling has its own contract in `content/articles/AUTHORING.md`; it may add
multi-stop continuity but may not alter a Memory Room's algorithm or cast.
The standalone `memory-room-language.html` and the v2.19 rule-summary and book
prompt JSON files are retained reference or build inputs, not competing rules.
If an old example or static guide contradicts this revision map, keep its
historical artifact and correct the next dated candidate in this contract.

Across every catalog problem, audit the verified reference solution for all
techniques, including helpers. A sort requires a visibly ordered run even when
sorting is subordinate; a binary search requires the familiar narrowing row of
hot-to-cold jars with a tested midpoint and a discarded half. A greedy choice
requires visibly smaller and larger feasible benefits, a gap at the chosen
option, and the canonical person's decisive reaction to taking the larger
valid gain; the prop's numeric value may be smaller when that creates the
larger gain. Top-down memoization enlarges the canonical performer's head,
while bottom-up tabulation enlarges the lower body, using the distinct §3.2
proportions. A guard-driven algorithm exit requires the §8b Destiny trap door.
These cues must be visible in the actual plate at full and card size, not only
claimed in a spec. Preserve the named cast's established face, age, costume,
and silhouette whenever a technique changes the body proportion.

---

## 1. The Core Philosophy: Invariant-Bound Strangeness

The foundational law of human mnemonics (the Von Restorff bizarreness effect) is: **humans remember strange things.**
An ordinary room of a person writing in a notebook is instantly forgotten. A room where rain falls strictly indoors into hovering, cubical pockets of water is remembered for years.

The existing rug, environmental growth, and DP posture cues remain valid retrieval markers. They do not, by themselves, explain a problem's decision or invariant. A new plate preserves any applicable marker and makes the decisive action physically inferable:
> **"A memory room exists so a student can look at it and infer the code."**

### 1.1 The Real-Life Representation & Human Emotion Mandate
Memory rooms do **not** map floating numbers or abstract mathematical hieroglyphics. Physical consequences can make an algorithm memorable when the reference trace supports them:
- **Physical Weight & Friction:** Heavy cast-iron dumbbells, tensioned cables, rushing water, snapping cords, and grinding gears.
- **High Emotional Charge:**
  - **Danger & Peril:** A bottomless chasm, an elastic pipe about to burst, a sharp saw blade, a rising flood.
  - **Relief & Triumph:** A three-pan balance clicking into perfect level alignment, a key unlocking a vault, a safe dry aisle behind a deluge.
  - **Comedy & Surprise:** A spring violently launching a wooden block into someone's safety goggles (*"BOING!"*), a mechanical monkey slapping a tally paddle into a visitor's face.
  - **Suspense & Stillness:** A held breath before a pivot drops, a hollow wax seal waiting for an arrival.

Use emotion to support the state machine, never as a substitute for evidence. A calm or quiet result is equally valid when that is what the trace shows.

**Asset-name and scale check.** When a physical apparatus could be mistaken for a
different structure, place one small engraved noun label on its top or bottom edge
(`hash map`, `prefix array`, `min-heap`, `eligible set`), as allowed by the Memory Room
Grammar §1. Keep the plate secondary to the object and never use it to explain a step.
Make the real-world container, handled material, and character action visually larger
than numeric plaques, equations, and other abstract marks. Preserve the exact trace in
small legible marks on the physical objects; hiding every noun label must still leave
the cause, movement, and result inferable.

### 1.2 The Law of Causal Strangeness
In v3.1, the focal oddity is the physical embodiment of an algorithmic invariant. Established secondary retrieval markers retain their v2.19 meanings.

The surrealism exists to create a **visual tension that demands an explanation**. When the student asks:
> *"Why is this impossible thing happening in this room?"*

The only physical answer to that question **is the exact line of code**:
- *Why does the water hover only up to height 4 even though height 5 is dry above?*
  $\to$ **Because the shorter boundary wall limits the water:** `water_level = min(leftMax, rightMax)`.
- *Why does the key tag 2 swing up on its own to tap the magnifying glass when 7 enters?*
  $\to$ **Because arriving item $v$ instantly matches its complement:** `seen[target - v]`.
- *Why does the character step backward along their own exact footprints empty-handed?*
  $\to$ **Because the recursive exploration failed and must undo state:** `path.pop()`.

### 1.3 The Three Universal Invariant Rules

To guarantee visual clarity, mathematical rigor, and instant code reconstruction, every v3.1 Memory Room must strictly obey three universal laws:

1. **The Single-Pivot Motion Rule:**
   In any kinetic scene, **exactly one mechanical force, pointer, or boundary moves in the frozen instant**. Simultaneous independent motions create visual ambiguity and destroy causal inference. If two pointers exist ($l$ and $r$), one is rigidly anchored while the other steps inward under physical constraint. If an item is added to a heap, the insertion is frozen at the exact millisecond the displaced item is tipped over the edge—never two unrelated pushes occurring simultaneously.

2. **The Tactile Friction Scale Law:**
   Computational complexity must correspond directly to physical human exertion and spatial travel distance:
   - **$O(1)$ (Zero-Travel):** Immediate arm's-reach accessibility. A single keyed hook, a fixed lever, zero foot steps.
   - **$O(\log n)$ (Halving Bisection):** A balanced physical bisector (caliper, guillotine, splitting stairwell) that visibly discards half of the physical domain with each stroke.
   - **$O(n)$ (Full Corridor Traversal):** A straight, continuous linear aisle or conveyor track traversed from door to far archway.
   - **$O(n \log n)$ (Tiered Sorter):** Multi-level chutes, cascading sluices, or a runway equipped with repeated bisection calipers.
   - **$O(n^2)$ (Cross-Grid Friction):** An intersecting 2D grid of beams where every vertical runner physically engages every horizontal beam, creating palpable mechanical drag.

3. **The Sensory Tell Invariant:**
   Every room's visual render prompt must translate at least **two non-visual sensory cues into tangible physical effects**:
   - *Acoustic tells:* Frozen vibration blur lines, ringing soundwave ripples, or chiming brass resonance.
   - *Thermal tells:* Thin rising wisps of steam (hot/active/overflow) or white frost rime (cold/dead/empty), never glowing neon.
   - *Mechanical tells:* Flying wood shavings, puffs of cartoon steam, tensioned cable bends, or chalk dust clouds.
   The student must *feel* the temperature, weight, and sound of the room.

### 1.4 The Three Code Pillars Embedding Law (Scene Inference, Never the Problem's Cover Story)

A Memory Room **never** illustrates the original problem statement's cover story (such as stock market ticker charts, abstract histogram bars, raw array equations, or literal text pasted on a wall). Instead, every room replaces the problem's surface wrapper with a **warm, everyday physical inference** that embeds the **Three Main Pillars of the Code** directly into the room's architecture and props:

1. **Pillar 1 — The Major Data Structure & Setup (`Foreground / Container Appliance`):**
   The room's physical furniture or container *is* the primary data structure you allocate on line 1 of the implementation:
   - **Hash Map (`map[int]int`):** A brass key cabinet where each numbered hook is a key and its hanging index pouch is the stored value.
   - **Sorted Two-Pointer Array (`l, r := 0, n-1`):** Ascending wooden measuring rods or spice jars clamped at both outer ends by sliding brass jaws.
   - **Sliding Window (`windowSum`, `deque`):** A fixed 3-cubby wooden breakfast tray or wheeled two-jaw caliper frame sliding along a single row.
   - **Heap / Monotonic Stack / Union-Find / Graph Queue:** A trophy shelf or quicksilver vat (`Min-Heap`), a stepped caliper rack (`Monotonic Stack`), family tables with leader ropes (`Union-Find`), or a turnstile lane (`BFS Queue`).

2. **Pillar 2 — The Core Implementation Idea & Loop Transition (`Midground / Active Scene Inference`):**
   Rather than memorizing an `if/else` branch by rote, the midground stages a **natural physical cause-and-effect** where the mechanical constraint of the room makes the loop transition self-evident:
   - If two wooden rods (`2` and `15`) visibly overhang a `9`-unit delivery channel even when paired with the shortest left rod, the viewer immediately infers `if sum > target { r-- }`.
   - If incoming token `7` is held outside the brass key cabinet while earlier hook `2` lifts on a tensioned cord to complete target `9`, the viewer immediately infers `if j, ok := seen[target-v]; ok { return []int{j, i} }` before `seen[v] = i`.
   - If a 3-cubby breakfast tray slides one slot right so one cup leaves the left rim as one cup enters the right rim, the viewer immediately infers `windowSum += nums[i] - nums[i-k]`.

3. **Pillar 3 — The Boundary Guard & Return Harvest (`Background / Stop Latch & Output Plate`):**
   The physical stop peg, fenced suffix rail, `Mr. Null` doorway, or output plate encodes when the loop terminates and the exact return type/indexing convention:
   - Stamped 1-based brass slot plates (`1` and `2`) beneath matching rods encode `return []int{l + 1, r + 1}` instead of returning rod lengths or 0-based indices.
   - A quiet-pass spring latch that stays un-tripped when no adjacent pair rocks encodes `if !swapped { break }`.

| Problem | Original Problem Cover Story (Forbidden) | Embedded Everyday Scene Inference (Required) | The 3 Code Pillars Recovered |
| :--- | :--- | :--- | :--- |
| **Two Sum (Unsorted)** | Unsorted input `[11, 2, 15, 7]`, target `9`, and zero-based answer `[1,3]`. | Prof. Quest watches arriving tag `7` remain outside the brass key cabinet while stored hook `2` (with index pouch `1`) lifts on a tensioned cord beneath target plaque `9`; the output pouch reads `[1,3]`. | **1. Data Structure:** `seen := map[int]int{}`<br>**2. Core Idea:** `if j, ok := seen[target-v]; ok { return []int{j, i} }`<br>**3. Update/Guard:** `seen[v] = i` (store after lookup) |
| **Two Sum II (Sorted)** | 1-indexed sorted array described as a math search puzzle. | Ascending wooden rods (`2, 7, 11, 15`) sit between two brass jaws above a `9`-unit channel; `2 + 15` overhangs the channel, so Ness slides only the right jaw inward until `2` and `7` fit flush over slot plates `1` and `2`. | **1. Data Structure:** `l, r := 0, len(nums)-1`<br>**2. Core Idea:** `if sum > target { r-- } else if sum < target { l++ }`<br>**3. Return Harvest:** `return []int{l + 1, r + 1}` |
| **Max Sum Subarray of Size K** | Re-summing every contiguous length-`k` slice from scratch. | A rigid 3-cubby wooden breakfast tray slides one slot right along a counter: one outgoing cup leaves the left rim at the exact instant one incoming cup enters the right rim. | **1. Data Structure:** `windowSum := sum(nums[:k]); best := windowSum`<br>**2. Core Idea:** `windowSum += nums[i] - nums[i-k]`<br>**3. Return Harvest:** `best = max(best, windowSum); return best` |
| **Best Time to Buy & Sell Stock** | A Wall Street stock-ticker line chart on a monitor. | A household flea-market shelf where a brass floor clip stays locked on the lowest valley tag (`1`) while a rising caliper measures the vertical gap up to a later taller jar (`6`). | **1. Data Structure:** `minPrice := prices[0]; best := 0`<br>**2. Core Idea:** `if p < minPrice { minPrice = p } else if p-minPrice > best { best = p-minPrice }`<br>**3. Return Harvest:** `return best` |
| **Bubble Sort** | Abstract array elements swapping in a textbook diagram. | A two-slot brass rocker slides across adjacent spice jars, swapping an out-of-order pair while the tallest jar (`9`) locks behind a fenced right suffix shelf and a quiet-pass latch watches for a zero-swap pass. | **1. Data Structure:** Outer pass boundary `n - 1 - pass` + `swapped := false`<br>**2. Core Idea:** `if nums[j] > nums[j+1] { swap; swapped = true }`<br>**3. Boundary Guard:** `if !swapped { break }` |
| **Course Schedule** | A university course catalog table of prerequisites. | Building a bicycle from the ground up: wheel hubs with zero remaining padlocks roll into a ready lane, and fitting each part unlocks one cable on dependent frame stages while a circular-lock chain stays jammed. | **1. Data Structure:** `indeg := make([]int, n)` + `q := []int{}`<br>**2. Core Idea:** `indeg[nb]--; if indeg[nb] == 0 { q = append(q, nb) }`<br>**3. Boundary Guard:** `return visited == numCourses` |

---

## 2. The Four Temporal Staging Modes

An algorithm is a dynamic process across time ($t_0 \to t_{\text{curr}} \to t_{\text{end}}$), whereas a plate is a single frozen frame. To enable a human to infer the loop invariants and termination conditions, the room must communicate **past state, present decision, and future trajectory**.

v3.1 supports four selectable Temporal Staging Modes:

```
temporal_mode: three-zone-depth | before-after-echo | kinetic-vector | continuous-narrative
```

### Mode 1: `three-zone-depth` (Default for Traversal & Linear Scanning)
The physical depth of the room maps directly to the execution lifecycle:
- **Foreground (Near Plane):** The **Initial State / Unprocessed Input**. Raw elements waiting at the threshold (e.g., unsorted input tray, unvisited corridor mouth).
- **Midground (Active Pivot):** The **Present Decision / Frozen Instant**. The anchor character, the active comparison, and the surreal oddity (e.g., Leo's hands resting on outer boundaries, pointer convergence).
- **Background (Far Plane / Open Arch):** The **Accumulated Result / Termination State**. The exit condition, completed output vessels, or the light source illuminating the finished answer.

### Mode 2: `before-after-echo` (For In-Place Mutations & Partitions)
A physical juxtaposition of the state before and after the active transformation:
- On one side of the workspace sits the pristine, raw sub-problem state.
- On the active side sits the transformed result (e.g., an in-place partition where elements smaller than pivot are seated left, larger right, with a physical dividing bar between them).
- The difference between the two halves proves the loop invariant.

### Mode 3: `kinetic-vector` (For Two Pointers, Sliding Windows & Monotonic Stacks)
Directional physical momentum indicates how pointers and bounds move:
- Drag marks, sliding rails, swinging plumb-bobs, or displaced air/dust motes encode the direction of movement.
- A balance beam visibly tipping downward on the right indicates that the right pointer was the one forced to step inward.

### Mode 4: `continuous-narrative` (For Divide & Conquer and Multi-Phase Pipelines)
Like a Renaissance fresco or continuous narrative scroll:
- The room contains 2–3 connected visual beats arranged in a clear eye-path (left-to-right or door-to-arch).
- Beat 1: Splitting / sorting of components.
- Beat 2: Independent recursive resolution.
- Beat 3: The combiner gathering partial results at a single table.

### Graduated implementation echoes in depth

When two or three **sequential code blocks** need distinct retrieval cues, an
optional `implementation_sequence` may place one repeated owner silhouette at
each depth station. The near echo is shortest and narrowest, the optional
middle echo is taller and wider, and the far echo is the full-size owner. Use intrinsic
height and shoulder width ratios relative to that owner's cast sheet, and
make the silhouettes increase on the final plate despite perspective. Each
stage names its exact code lines, a visible state, and the prerequisite that
allows the next stage to begin. Size orders the stages; the props and causal
interaction explain the code. Earlier echoes are still records of completed
work; the final plate has only one active `visible_motion`. For each stage,
ask what the learner can infer before revealing code: a blocked parent beside
a finished child can force post-order, whereas a completed output alone cannot.
Tie a visible wrong early release to the specific edge it would violate. The
final owner must physically operate the decisive prop when the code calls for
an action; show grip, weight, and a real mechanism instead of a prop moving by
magic. One linked hand-and-mechanism action counts as the plate's single motion.

These graduated echoes are the scoped sequential exception in v2.19 §3.3,
**not** its equal-size parallel `minions` beacon for divide and conquer. They
do not imply recursion depth, work complexity, data magnitude, or a new cast
member. Use at most three owner echoes total; the optional §8b Destiny remains
inside the trap door's single peripheral element and never becomes an echo.
Count the owner group once but count the other staged groups normally against
the seven-element cap. For topological sort, the mandated
bicycle assembly stand and Badger's DFS role in v2.19 §5a remain binding;
the echoes can show outer scan/visited, neighbor DFS/post-order, and reversal
without turning the bike into a second graph or using Kahn's queue.

---

## 3. Style & Archetype Modes

To balance mnemonic recall with grounded physical realism, v3.1 supports four Archetype Modes:

```
style_mode: surreal-mnemonic | grounded-physical | dual-layer-posture | hybrid-lore
```

| Mode | Visual Grammar | Best Suited For |
| :--- | :--- | :--- |
| **`surreal-mnemonic`** | The classic Big O City canon: 3:1 chibi proportions, rubbery stretched limbs, floating objects, mute static entities (Mr. Null). | Beginners, visual mnemonists, high-contrast shock recall. |
| **`grounded-physical`** | Believable architecture and ergonomic tools: card-catalog ledgers for hash lookups, interlocking stone masonry for bottom-up DP, brass calipers for two pointers. | Professional developers, architectural purists, technical articles. |
| **`dual-layer-posture`** | Realistic human proportions paired with hyper-expressive mechanical postures and signature hand-held instruments. | Editorial illustrations, storyboards, expressive character art. |
| **`hybrid-lore`** *(Recommended)* | Believable architectural environments containing a single, impossible, rule-bound anomalous mechanism (the Oddity). | The canonical LinearBits production standard. |

---

## 4. Meta-Attributes: Legacy Markers and Physical Work

Retain v2.19 rug stripes for difficulty and the verified environmental growth family. New plates may also show work through tangible physical friction and scale. The physical workload must match the actual variables and implementation:

### 4.1 Time Complexity ($O(1) \to O(n!)$) via Architectural Friction & Energy
- **$O(1)$:** Immediate physical accessibility. A single lever, a keyed hook at hand height, zero traversing effort.
- **$O(\log n)$:** A balanced bisection mechanism. A dividing beam, a centered turnstile, or a binary branching split that halves the search space with each click.
- **$O(n)$:** A continuous, single-stroke linear conduit. A conveyor belt, a straight aisle, or a single unbroken canal traversing the room.
- **$O(n \log n)$:** A tiered cascading sorter. Multi-level sluice boxes or sorting racks where items drop down graded chutes.
- **$O(n^2)$:** An interlocking cross-grid. Every vertical rack physically engages every horizontal beam, showing quadratic work.
- **$O(2^n)$:** Rapidly bifurcating branches. A maze where every doorway splits into two identical doorways at every pace.
- **$O(n!)$:** A factorial kaleidoscope of permutations. An overwhelming lattice of combinatorial pathways.

### 4.2 Natural Clocks (Rate of Consumption)
Natural clocks may show a deadline or consumed resource when the algorithm uses one; they do not replace the v2.19 runtime environment cue:
- A candle burning at a visible rate.
- A water reservoir slowly draining.
- Counterweights tensioned on a clockwork mechanism.

### 4.3 Shell Decoupling
The UI shell states exact difficulty and Big-O text. The room keeps its established rug and environmental markers as redundant memory aids while the focal action explains the algorithmic mechanics.

---

## 5. The Unified §3.7 Inference Engine & The 4 Meta-Families

The 26 formal inference cues from v2.19 are organized into **four Cognitive Meta-Families**. Each family addresses a fundamental category of algorithmic reasoning:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                   THE 4 COGNITIVE INFERENCE FAMILIES                     │
├────────────────────┬────────────────────┬────────────────────────────────┤
│ 1. Resource Limits │ 2. State & Identity│ 3. Concurrency & Dependency    │
│    & Capacities    │    & Mutation      │                                │
├────────────────────┼────────────────────┼────────────────────────────────┤
│ • backpressure     │ • shared-handle    │ • circular-wait (deadlock)     │
│ • pigeonhole       │ • independent-copy │ • exclusive-access (mutex)     │
│ • saturated-bound  │ • undo-checkpoint  │ • all-results-join (barrier)   │
│ • deadline-stop    │ • stale-answer     │ • propagation-lag (consistency)│
│ • partial-batch    │ • consumed-token   │ • order-matters (commutativity)│
│                    │ • dangling-handle  │                                │
├────────────────────┴────────────────────┴────────────────────────────────┤
│ 4. Optimization & Sharing                                                │
│ • cache-carrier (memoization)     • local-recompute                      │
│ • shared-result (single-flight)   • idempotent-press                     │
│ • lazy-work (on-demand)           • overlap-correction (inclusion-excl)  │
│ • fallback-tool (graceful degrad) • conserved-transfer (invariants)      │
│ • signature-collision (hash clash)                                       │
└──────────────────────────────────────────────────────────────────────────┘
```

Every inference cue in a room must state:
1. **The Visible Cause:** What physical interaction is observable.
2. **The Inferred Mechanism:** What underlying computational contract is triggered.
3. **The Code Consequence:** The exact programmatic statement or safeguard.

---

## 6. The 4-Step Causal Deduction Ladder & Counterfactual Simulator

The v3.1 Retrieval Loop extends the v2.19 recall sequence with an Active Causal Deduction Ladder:

```
Visual Paradox ──► Constraint Question ──► Invariant Deduction ──► Code Mapping
 ("What's weird?")      ("Why?")          ("What holds true?")     ("Which line?")
```

### The 4 Steps:
1. **Step 1: The Visual Paradox.**
   *Learner identifies the impossible physical break:* "Water is hovering in separate columns and not spilling into adjacent slots."
2. **Step 2: The Constraint Question.**
   *Learner identifies what governs the paradox:* "What is preventing the water from rising higher or spilling?" $\to$ "The lower of the two boundary heights."
3. **Step 3: The Invariant Deduction.**
   *Learner extracts the mathematical rule:* $\text{waterline} = \min(\text{leftMax}, \text{rightMax})$. Therefore, the interior bar traps $\max(0, \text{waterline} - \text{barHeight})$.
4. **Step 4: The Direct Code Mapping.**
   *Learner writes the exact implementation snippet:*
   ```python
   if left_max < right_max:
       left += 1
       left_max = max(left_max, height[left])
       total += left_max - height[left]
   ```

### The Counterfactual "What-If" Simulator
To ensure the learner didn't merely memorize the picture, every room specifies a **Counterfactual Probe**:
- *"What would happen in this room if the right wall were lowered to height 2 instead of 5?"*
  $\to$ **Answer:** The right boundary becomes the limiting wall; water drains to height 2; the right pointer begins moving instead of the left.

---

## 7. The v3.1 Additive Spec Schema

```yaml
room:
  # Metadata
  problem: string               # Problem slug (e.g. 'trapping-rain-water')
  id: string                    # Canonical problem id
  grammar: v3.1                 # Specification version
  source_room_id: string       # Existing room, when creating a variant
  asset_version: v2            # Additive art version
  publication_state: test | published
  difficulty: Easy | Medium | Hard
  complexity:
    time: string                # e.g. 'O(n)'
    space: string               # e.g. 'O(1)'
    friction_model: string      # Architectural friction mapping

  # Architectural Setting & Modes
  palace_wing: string           # Canonical host wing; variants may inherit from source_room_id
  setting: string               # Setting identifier (e.g. 'pantry-run')
  setting_line: string          # Walkable interior description
  temporal_mode: three-zone-depth | before-after-echo | kinetic-vector | continuous-narrative
  style_mode: hybrid-lore | surreal-mnemonic | grounded-physical | dual-layer-posture

  # Invariant & Causal Inference Engine (First-Class v3.1 Core)
  causal_inference:
    visual_paradox: string      # The impossible oddity demanding explanation
    constraint_question: string # "Why does this paradox occur?"
    invariant_rule: string      # The mathematical/algorithmic invariant
    code_mapping: string        # The exact implementation line
    counterfactual:
      scenario: string          # "What if X changed?"
      consequence: string       # Expected failure or state shift

  # Cast & Action
  anchor:
    technique: string           # Core algorithm (e.g. 'opposing-two-pointers')
    performer: string           # Character id (e.g. 'leo')
    action: string              # The frozen verb
    apparatus: string           # Tools / physical bounds
    expression: string          # Mechanical facial & postural tell

  witness:                      # Optional reaction witness
    performer: string
    reaction: string
    target_of_gaze: string      # Must look at the visual paradox

  visible_motion: string        # One active motion in the frozen instant
  sensory_tells: [string, string] # At least two distinct visible physical signs of sensory experience
  event_effects: []             # Required array; empty when no depicted effect has trace support

  # Data Staging
  data:
    representation: string      # Physical props carrying the numbers
    input_sample: string        # Specific example depicted
    solution_target: string     # Verified answer

  # Depth Staging
  depth_layout:
    foreground: string          # Unprocessed state
    midground: string           # Active invariant pivot
    background: string          # Termination / result

  # Optional, only for two or three sequential implementation phases
  implementation_sequence:
    performer: string           # The same owner in every echo; final echo is full-size
    stages:
      - zone: foreground | midground | background
        height_ratio: number    # Relative to the owner's cast sheet; strictly increasing
        width_ratio: number     # Relative to the owner's cast sheet; strictly increasing
        code_mapping: string    # Exact reference code for this phase
        visible_proof: string   # Physical state that recovers the code
        handoff: string         # Condition for the next phase, or completed result

  # Canonical Trap (Wrong Turn)
  trap:                         # Optional, only when a specific wrong turn remains legible
    wrong_approach: string      # The naive or incorrect turn (e.g. quadratic rescan)
    manifestation: string       # How it is housed behind the ajar boarded door
    broken_condition: string    # New/revised traps: exact staged edge or input condition violated
```

---

## 8. Automated Prompt Generation Engine

In v3.1, authors keep one source of truth for spec facts and compile or reconcile the render prompt from `room:`:

$$\text{RenderPrompt} = \mathcal{C}_{\text{style}}(\text{style\_mode}) + \mathcal{C}_{\text{setting}}(\text{setting}) + \mathcal{C}_{\text{depth}}(\text{depth\_layout}) + \mathcal{C}_{\text{action}}(\text{anchor}) + \mathcal{C}_{\text{oddity}}(\text{causal\_inference}) + \mathcal{C}_{\text{data}}(\text{data})$$

This eliminates copy-paste desynchronization between spec and prompt.

---

## 9. QA & Verification Checklist for Human Inference

A v3.1 room ships only if it passes these tests:

1. [ ] **The 3-Second Paradox Test:** The visual oddity is identifiable within 3 seconds of viewing the image.
2. [ ] **The Causal Inference Test:** A developer unfamiliar with the problem can answer *"Why is this paradox occurring?"* and deduce the invariant without reading documentation.
3. [ ] **The Temporal Flow Test:** Foreground, midground, and far plane clearly represent input $\to$ pivot $\to$ output.
4. [ ] **The Counterfactual Test:** The room's mechanism predictably alters when given a "what-if" change in input values.
5. [ ] **The Mute & Grayscale Test:** The core invariant remains 100% decipherable without text, numbers, or color.
6. [ ] **The Calm Density Test:** Exactly 7 salient elements (maximum 8 with strict exception).
7. [ ] **The Code Recovery Proof:** The spec provides a valid reference implementation where every critical line maps to a visible causal feature in the room.
8. [ ] **The Stage Reading Proof (when used):** The same owner's three silhouettes grow in height and width from near to far; the props prove each code block and its hand-off without adding simultaneous motion or divide-and-conquer semantics.
9. [ ] **The Three Code Pillars & Non-Literal Story Test:** The scene never illustrates the original problem wrapper's cover story or pastes code on a wall; instead, it embeds (1) the major data structure in the foreground container/appliance, (2) the core implementation transition as a natural midground physical inference, and (3) the boundary guard and return harvest in the background stop rule/output plate (§1.4).

---

## 10. The Major Programming Paradigm Visual Paradox Catalog

To make memory rooms immediately recognizable across all software engineering domains, v3.0 maps the core invariants of major programming styles into **canonical visual causal paradoxes**.

### 10.1 Concurrency & Asynchronous Event-Driven Patterns

| Paradigm Pattern | Canonical Visual Paradox | The Constraint Question ("Why?") | Invariant Rule | Direct Code Mapping |
| :--- | :--- | :--- | :--- | :--- |
| **Race Condition & Mutual Exclusion** | **The Split-Turnstile Paradox:** Two identical figures pass through a single-person brass turnstile at the same instant; the spindle blurs into high-frequency vibration, and a counter wheel spins wildly in both directions, projecting floating numeric ghosts. | Why did the counter corrupt instead of registering two clean increments? | Atomic Read-Modify-Write requires serialized access. Parallel threads read stale state concurrently; `counter++` is non-atomic without a mutex lock. | `with mutex:`<br>`    counter += 1`<br>or `atomic.AddInt64(&counter, 1)` |
| **Promises & Futures (`async`/`await`)** | **The Hovering Hollow Wax Seal:** A circular red wax seal hovers in mid-air over a desk, completely hollow in the center. Three spring-loaded levers are tied to it with taut cords, frozen under tension until a mechanical carrier pigeon drops a gold token into the hollow center. | Why are the spring-loaded levers held frozen despite tension, and what will release them? | A Promise represents a pending value. Downstream computations (`.then()`, `await`) are registered callbacks attached to the unresolved handle; execution resumes only upon resolution. | `val = await future_token`<br>or `promise.then(cb)` |
| **Reactive Streams & Backpressure** | **The Expanding Elastic Conduit:** A brass pump feeds lead marbles into a glass pipe. When the downstream sorter jams, the pipe stretches like transparent rubber balloon skin to triple diameter, until the backpressure physically forces the pump piston to a dead halt. | Why didn't the pipe burst, and why did the producer stop pumping? | Backpressure signals the producer to pause production when downstream consumers reach buffer capacity. Prevents out-of-memory crashes. | `channel <- item` *(blocking send when buffer full)* |
| **Deadlock & Circular Wait** | **The Reciprocal Key Lock Paradox:** Two stone gargoyles stand across an iron safe. Gargoyle A holds Key B in its teeth while reaching for Lock A; Gargoyle B holds Key A in its teeth while reaching for Lock B. Both are frozen in mid-reach, draped in cobwebs. | Why can neither gargoyle unlock their door? | Circular wait (Coffman condition): $P_1$ holds $R_1$ and waits for $R_2$; $P_2$ holds $R_2$ and waits for $R_1$. Neither can proceed without yielding. | `lock(min(L1, L2));`<br>`lock(max(L1, L2));` *(strict lock hierarchy)* |

### 10.2 Functional Programming & Immutability

| Paradigm Pattern | Canonical Visual Paradox | The Constraint Question ("Why?") | Invariant Rule | Direct Code Mapping |
| :--- | :--- | :--- | :--- | :--- |
| **Immutability & Structural Sharing** | **The Branching Amber Tree:** A crystalline bonsai tree sits on a table. A craftsman chisels a new red leaf onto one branch. The altered branch instantly sprouts into a brand-new suspended amber bough sharing the original trunk and roots, leaving the original tree 100% pristine. | Why did chiseling the leaf create a new branch rather than altering the old branch? | Persistent data structures are immutable. Modifications produce a new root sharing all unmodified substructures with the prior version ($O(\log n)$ path copying). | `new_tree = update(tree, k, v)`<br>*(original `tree` unchanged)* |
| **Pure Functions & Referential Transparency** | **The Hermetic Echo Chamber:** A hermetically sealed glass bell jar contains a brass prism. A red laser enters from the left and splits into two purple beams on the right. Regardless of external weather, time of day, or room state, the output is identically two purple beams. | Why is the output utterly unaffected by external time, random variables, or prior operations? | Pure functions exhibit referential transparency: $\forall x, f(x) = y$. Identical inputs yield identical outputs with zero observable side effects. | `def f(x):`<br>`    return transform(x)` *(no I/O, no global state)* |
| **Lazy Evaluation & Infinite Streams** | **The Footstep-Unfolding Path:** A hiker steps off a cliff ledge into a bottomless chasm. At the exact millisecond her sole descends, a solid stone paver materializes beneath her shoe. Looking ahead, zero bridge exists; looking behind, past pavers dissolve into mist. | Why does the bridge not exist in advance, and why do previous steps vanish? | Call-by-need (lazy evaluation) computes values only when consumed by the evaluator. Generators (`yield`) maintain $O(1)$ working memory by deferring evaluation. | `def stream():`<br>`    while True: yield compute()` |
| **Monadic Bind / Railway Chaining** | **The Sealed Pneumatic Bypass:** A pneumatic tube runs through three processing stations. If a parcel is defective, a trapdoor opens at Station 1 and shunts it onto a lower bypass rail. It travels under Stations 2 and 3 without touching them, emerging safely in the "None" basket. | Why didn't Station 2 attempt to process the missing parcel and crash the line? | Monadic bind (`Option` / `Result`) short-circuits on failure (`None` / `Err`), bypassing downstream transformations without throwing runtime exceptions. | `result.and_then(step2)`<br>`.and_then(step3)` |

---

## 11. The Expanded 12 Weird Data Structure Appliances (Comedic Whiteboard Reconstructors)

To recreate the core implementation of any problem on a whiteboard without memorizing line-by-line syntax, memory rooms use **bizarre, comedic appliances**. Each appliance represents the exact data structure to instantiate and its physical invariant.

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    THE EXPANDED 12 WEIRD APPLIANCE SUITE                        │
├──────────────────────────┬─────────────────────────────┬────────────────────────┤
│ Data Structure           │ Bizarre Appliance           │ The Comedic Slapstick  │
├──────────────────────────┼─────────────────────────────┼────────────────────────┤
│ 1. Monotonic Stack       │ Spring Ejector Chimney      │ "BOING!" launches weak │
│ 2. Priority Queue / Heap │ Quicksilver Cauldron        │ Smallest bobs like cork│
│ 3. Union-Find (DSU)      │ Magnetic Helium Balloons    │ Yanked by belt to boss │
│ 4. Trie (Prefix Tree)    │ Branching Accordion Hallway │ Rooster knocker crows  │
│ 5. Sliding Window        │ Two-Man Caliper Sled        │ Siren wails, winch pull│
│ 6. Fast & Slow Pointers  │ Tortoise & Caffeinated Hare │ Rear-end steam crash   │
│ 7. Monotonic Deque       │ Double-Ended Trash Chute    │ Kicked back, dumped fr.│
│ 8. Hash / Frequency Map  │ Chattering Monkey Cubbies   │ Chalk paddle in face   │
│ 9. Binary Search         │ Bisecting Guillotine        │ Halving paddle shoves  │
│ 10. Sweep-Line / Events  │ Sunbeam Chronometer         │ Timeline scissor snaps │
│ 11. Bitmask / Bitwise    │ Prismatic Light Gate Array  │ Shutter flaps clatter  │
│ 12. Segment / Tree Index │ Resonant Chime Arbor        │ Ascending pitch cascade│
└──────────────────────────┴─────────────────────────────┴────────────────────────┘
```

### 11.1 Detailed Appliance Specifications & Whiteboard Triggers

#### 1. The Spring-Loaded Ejector Chimney (Monotonic Stack)
- **Primary Use Cases:** Next Greater Element, Daily Temperatures, Largest Rectangle in Histogram.
- **Weird Appliance:** A soot-stained brass vertical chimney with a powerful internal coiled spring beneath a stack of wooden numbered blocks.
- **Slapstick Action:** A newcomer block arrives at the top. If it is taller than the block below, the spring trips with an explosive comical *"BOING!"*, ejecting all smaller blocks out the chimney flue in high arcs through the air, smacking Dex in the forehead before dropping into an output bin. The newcomer then settles heavily onto the remaining larger blocks.
- **The 3-Line Whiteboard Trigger:**
  ```python
  stack = [] # indices of unresolved elements
  while stack and nums[i] > nums[stack[-1]]: # BOING! Eject smaller
      prev = stack.pop(); ans[prev] = i - prev
  stack.append(i) # Newcomer settles into the stack
  ```

#### 2. The Anti-Gravity Quicksilver Cauldron (Min-Heap / Priority Queue)
- **Primary Use Cases:** Top K Elements, Merge K Sorted Lists, Task Scheduler, Find Median.
- **Weird Appliance:** A stone cauldron filled with glowing anti-gravity quicksilver into which heavy iron weights are plunged.
- **Slapstick Action:** Instead of sinking, the *smallest* weight shoots straight up to the liquid surface and bobs like a cork right at Leo’s fingertips. Leo plucks the floating lightweight; the instant it is removed, the next smallest weight erupts to the surface with a loud watery pop.
- **The 3-Line Whiteboard Trigger:**
  ```python
  heapq.heappush(heap, (val, item)) # Plunges into quicksilver
  if len(heap) > k: heapq.heappop(heap) # Excess heaviest sinks out
  min_val, item = heapq.heappop(heap) # Smallest pops up to rim
  ```

#### 3. The Magnetic Helium Balloon Cluster (Union-Find / DSU)
- **Primary Use Cases:** Connected Components, Redundant Connection, Accounts Merge, Graph Valid Tree.
- **Weird Appliance:** Bundles of giant buoyant red helium leader balloons attached to characters via magnetic leather harnesses.
- **Slapstick Action:** When two characters shake hands to merge teams, their balloons click together magnetically. The character holding fewer balloons has their tether violently yanked upward, lifting them off the ground by their belt loop and snapping their string directly to the giant boss balloon of the larger group (Path Compression), leaving both dangling under one single leader balloon.
- **The 3-Line Whiteboard Trigger:**
  ```python
  def find(i): # Path compression: yank string directly to boss
      if parent[i] != i: parent[i] = find(parent[i])
      return parent[i]
  def union(i, j): # Snap smaller cluster to larger boss balloon
      root_i, root_j = find(i), find(j)
      if root_i != root_j: parent[root_i] = root_j
  ```

#### 4. The Branching Accordion Corridor with Rooster Knocker (Trie / Prefix Tree)
- **Primary Use Cases:** Word Search II, Implement Trie, Autocomplete, Prefix Matching.
- **Weird Appliance:** A concertina-style folding wooden corridor where every wall panel has 26 miniature brass letter doors (A to Z).
- **Slapstick Action:** Prof. Quest opens door 'c', enters a mini-room with 26 doors, opens 'a', enters, opens 't'. Door 't' features a brass knocker shaped like a rooster head that crows *"COCK-A-DOODLE-DOO!"*, proving that 'cat' is an authorized dictionary leaf (`is_word = True`).
- **The 3-Line Whiteboard Trigger:**
  ```python
  curr = root
  for char in word: # Step through consecutive letter doors
      curr = curr.children.setdefault(char, TrieNode())
  curr.is_word = True # Rooster knocker crows!
  ```

#### 5. The Wheeled Two-Man Caliper Sled (Sliding Window)
- **Primary Use Cases:** Longest Substring Without Repeating Characters, Minimum Window Substring.
- **Weird Appliance:** A wooden conveyor track straddled by a brass framing sled with two bickering workers: Front Runner (`right`) and Rear Wincher (`left`).
- **Slapstick Action:** Front Runner sprints forward pushing the front bumper, scooping items into a net. Suddenly a spinning red siren flashes with a deafening honk (Window Invalid!). Front Runner freezes in terror while the grumbling Rear Wincher frantically cranks a hand-winch, dragging the rear bumper forward and ejecting items until the siren abruptly shuts off.
- **The 3-Line Whiteboard Trigger:**
  ```python
  l = 0
  for r in range(len(nums)): # Front runner sprints forward
      add_to_window(nums[r])
      while window_invalid(): # Siren wails! Rear wincher cranks
          remove_from_window(nums[l]); l += 1
      max_len = max(max_len, r - l + 1)
  ```

#### 6. The Tortoise & Caffeinated Hare Monorail (Fast & Slow Pointers)
- **Primary Use Cases:** Linked List Cycle, Middle of the Linked List, Happy Number, Find the Duplicate.
- **Weird Appliance:** A circular elevated brass monorail track running through a dusty clock tower.
- **Slapstick Action:** A sleepy tortoise hops 1 railroad tie at a time (`slow = slow.next`). Right behind it, a twitching, espresso-fueled rabbit sprints 2 ties at a time (`fast = fast.next.next`). On a closed track, the rabbit inevitably rear-ends the tortoise with an explosive cartoon puff of steam, tripping the cycle alarm.
- **The 3-Line Whiteboard Trigger:**
  ```python
  slow, fast = head, head
  while fast and fast.next: # Hare sprints 2, Tortoise hops 1
      slow, fast = slow.next, fast.next.next
      if slow == fast: return True # Cartoon crash! Cycle detected
  return False # Hare reached the end of the line
  ```

#### 7. The Double-Ended Trash Chute (Monotonic Deque)
- **Primary Use Cases:** Sliding Window Maximum, Constrained Subsequence Sum.
- **Weird Appliance:** A horizontal metal sorting trough with an open back flap and a motorized front trapdoor.
- **Slapstick Action:** When a heavy new box enters from the back, a mechanical sweeper kicks all smaller boxes out the back flap into a garbage chute. Meanwhile, as the window slides past older items, the front trapdoor drops open and dumps any expired out-of-frame boxes into the incinerator. The box resting at the front is always the undisputed heavyweight champion.
- **The 3-Line Whiteboard Trigger:**
  ```python
  dq = collections.deque() # stores indices
  for i in range(len(nums)):
      while dq and dq[0] <= i - k: dq.popleft() # Expired drops out front
      while dq and nums[dq[-1]] < nums[i]: dq.pop() # Weaklings kicked out back
      dq.append(i); ans.append(nums[dq[0]]) # Front is window maximum
  ```

#### 8. The Chattering Monkey Pigeonhole (Hash / Frequency Map)
- **Primary Use Cases:** Group Anagrams, Subarray Sum Equals K, Two Sum, Longest Consecutive Sequence.
- **Weird Appliance:** A wall of labeled cubbies, each inhabited by an animated clockwork brass monkey holding a mini chalkboard paddle.
- **Slapstick Action:** An item arrives and tosses a walnut into its cubby. The mechanical monkey chatters wildly, draws a chalk tally mark on its paddle, and thrusts the paddle out of the cubby directly into the visitor’s face showing the new frequency count.
- **The 3-Line Whiteboard Trigger:**
  ```python
  counts = collections.defaultdict(int)
  for item in items: # Walnut tossed into cubby
      counts[item] += 1 # Monkey tallies and thrusts paddle
  return [k for k, v in counts.items() if v == target]
  ```

#### 9. The Bisecting Guillotine Caliper (Binary Search)
- **Primary Use Cases:** Binary Search, Search in Rotated Array, Find Minimum, Koko Eating Bananas.
- **Weird Appliance:** A sliding brass caliper spanning a sorted counter with a razor-sharp vertical bisecting blade centered at midpoint index `mid`.
- **Slapstick Action:** Ness touches the midpoint item. If the value is too small (`nums[mid] < target`), the left partition trips a spring-loaded paddle that violently shoves the entire left half of items off the counter with a loud clattering crash into a basement chute. The remaining search space shrinks by 50% in a single split-second stroke.
- **The 3-Line Whiteboard Trigger:**
  ```python
  while l <= r:
      mid = (l + r) // 2
      if nums[mid] == target: return mid
      elif nums[mid] < target: l = mid + 1 # Shove left half off table
      else: r = mid - 1 # Shove right half off table
  ```

#### 10. The Brass Sunbeam Chronometer (Sweep-Line & Interval Scheduling)
- **Primary Use Cases:** Merge Intervals, Non-overlapping Intervals, Meeting Rooms II, Employee Free Time.
- **Weird Appliance:** A long horizontal timeline table crossed by a sliding brass hairline cursor (the Chronometer) rolling left-to-right.
- **Slapstick Action:** Intervals are pinned to the track with green start tags and red end tags. As Bruno pushes the Chronometer cursor forward, overlapping active intervals trip an overhead scissor clamp that snaps shut with a loud *"SNIP!"* (conflict detected) or increments a brass service bell counter (maximum concurrent rooms).
- **The 3-Line Whiteboard Trigger:**
  ```python
  events = [] # (time, +1 for start, -1 for end)
  for start, end in intervals:
      events.append((start, 1)); events.append((end, -1))
  events.sort() # Sweep line rolls left-to-right
  for time, delta in events: active += delta; max_rooms = max(max_rooms, active)
  ```

#### 11. The Prismatic Light Gate Array (Bitmask & Bitwise Manipulation)
- **Primary Use Cases:** Subsets, Single Number, Counting Bits, Can I Win, Minimum Work Sessions.
- **Weird Appliance:** A polished obsidian panel mounting 8 (or 32) spring-loaded brass shutter flaps, each backlit by a focused white sunbeam.
- **Slapstick Action:** Bruno steps on a foot pedal; shutter flaps rapidly snap open (1) or slam shut (0) with sharp ratcheting clacks. A prism lens only focuses light into the receiving cup when the exact bitwise condition aligns (`mask & (1 << i)`), casting a brilliant projected emblem onto the far wall.
- **The 3-Line Whiteboard Trigger:**
  ```python
  # Test bit i
  if mask & (1 << i): pass # Light passes through shutter i
  # Set bit i
  mask |= (1 << i) # Snap shutter i open
  # Toggle bit i
  mask ^= (1 << i) # Flip shutter i state
  ```

#### 12. The Tiered Resonant Chime Arbor (Segment Tree / Fenwick Tree)
- **Primary Use Cases:** Range Sum Query - Mutable, Count of Smaller Numbers After Self, The Skyline Problem.
- **Weird Appliance:** A magnificent bronze pyramidal arbor holding tiers of suspended brass tubular chimes, where each higher-tier chime acoustically spans the exact range of its two child chimes beneath it.
- **Slapstick Action:** Dex strikes a single bottom-tier leaf chime with a mallet. Instantly, an acoustic shockwave shoots straight up through the tree: exactly one parent chime per tier resonates with an ascending musical cascade *"BONG-DONG-PING!"* all the way to the root ($O(\log n)$ updates), while all sibling branches stay completely still and silent.
- **The 3-Line Whiteboard Trigger:**
  ```python
  def update(tree, node, l, r, idx, val):
      if l == r: tree[node] = val; return # Leaf chime struck
      mid = (l + r) // 2
      if idx <= mid: update(tree, 2*node, l, mid, idx, val)
      else: update(tree, 2*node+1, mid+1, r, idx, val)
      tree[node] = tree[2*node] + tree[2*node+1] # Parent chime resonates
  ```

---

## 12. The Palace Wings Architectural Typology (Category-to-Style System)

Every problem category is housed in a distinct **Palace Wing of Big O City**. The architecture, materials, and lighting immediately inform the learner of the problem's algorithmic paradigm.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        THE PALACE WINGS ARCHITECTURAL TYPOLOGY                         │
├───────────────────────┬───────────────────────────┬────────────────────────────────────┤
│ Problem Category      │ Architectural Setting     │ Atmospheric Palette & Mood         │
├───────────────────────┼───────────────────────────┼────────────────────────────────────┤
│ Dynamic Programming   │ Subterranean Stone Vaults │ Amber lamplight, hushed reverence  │
│ Backtracking / DFS    │ Catacomb Maze Tunnels     │ Cold slate, lantern light, suspense│
│ Arrays & Two Pointers │ Sunlit Pantries/Workshops │ Warm timber, brass, sleeves-rolled │
│ Trees & Hierarchies   │ Grand Spiral Stairwells   │ Mahogany, marble, vertical wonder  │
│ Graphs & BFS          │ Arched Bridge Catacombs   │ Teal mist, ripple light, expanse   │
│ Heaps & Pri-Queues    │ Foundry Crucible          │ Bronze embers, quicksilver steam   │
│ Strings & Patterns    │ Tile Weaver's Gallery     │ Crisp studio light, rhythmic click │
│ Greedy Algorithms     │ High-Stakes Trading Floor │ Gold key light, decisive triumph   │
│ Bit Manipulation      │ Obsidian Mirror Crypt     │ Polished basalt, prism lasers      │
│ Distributed Systems   │ Skyway Relay Towers       │ Twilight storm indigo, ozone sparks│
└───────────────────────┴───────────────────────────┴────────────────────────────────────┘
```

### 12.1 Detailed Wing Specifications

1. **Dynamic Programming $\to$ *The Deep Subterranean Stone Vaults***
   - **Architecture:** Ancient vaulted granite archives, massive stone columns, deep recessed alcoves with stacked pigeonholes.
   - **Atmosphere & Palette:** Warm amber lamplight cutting through floating dust motes; quiet, scholarly reverence.
   - **Sensory Telltale:** Built-in stone ledger pigeonholes, tiered foundation blocks stacked upward, loose rolled clipboards.

2. **Backtracking & DFS $\to$ *The Catacomb Maze Tunnels***
   - **Architecture:** Narrow subterranean limestone corridors, low arched ceilings, sudden forking tunnels with rough-hewn stone floors.
   - **Atmosphere & Palette:** Cool slate blue with sharp, flickering orange lantern shadows; held-breath tension.
   - **Sensory Telltale:** Branching dark corridors, chalked white "X" marks on dead-end portals, return footprints leading back.

3. **Arrays & Two Pointers $\to$ *The Sunlit Linear Pantry & Workshop Runways***
   - **Architecture:** Long, straight whitewashed corridors lined with open pine shelving, flat stone floor gutters, and open archways.
   - **Atmosphere & Palette:** Crisp, bright golden daylight streaming from skylights; sleeves-rolled industrious calm.
   - **Sensory Telltale:** One straight midground run of equal-width bins/cubbies, horizontal brass caliper rails, dry raised aisles.

4. **Trees & Hierarchies $\to$ *The Grand Spiral Stairwells***
   - **Architecture:** Multi-story open vertical atriums with sweeping spiral staircases, expansive landings, and high mahogany balustrades.
   - **Atmosphere & Palette:** Airy, vaulted grandeur with cool natural top-light; deep acoustic echoes and contemplative wonder.
   - **Sensory Telltale:** Flights dividing symmetrically at landings, an adult human figure standing at a railing to establish vertical scale.

5. **Graphs & BFS / Shortest Path $\to$ *The Arched Bridge Catacombs***
   - **Architecture:** Massive interconnected Roman brick aqueducts spanning misty underground lagoons, stone piers, and concentric floors.
   - **Atmosphere & Palette:** Soft teal and cyan twilight, damp stone reflections, gentle bioluminescent glow.
   - **Sensory Telltale:** Concentric circular shockwaves frozen in the stone floor emanating from Gigabyte’s landing point; networked archways.
   - **Graph alcove:** An overgrown courtyard or canal lock may extend the aqueduct network when its bridges, gates, and frontier still show the reference graph operation.

6. **Heaps & Priority Queues $\to$ *The Foundry Crucible***
   - **Architecture:** Heavy ironworks and foundry floor with brick smelting arches, overhead pulleys, and boiling stone cauldrons.
   - **Atmosphere & Palette:** Deep furnace bronze, glowing red embers, sizzling steam vents, and intense industrial focus.
   - **Sensory Telltale:** Anti-gravity quicksilver vats where the lightest item floats at the rim; tiered vertical ranking shelves.
   - **Stack/queue alcove:** Brass clockwork or pneumatic workshop machinery may stage a primary stack or queue. Show its LIFO/FIFO operation and omit heap ranking when the reference does not use a heap.

7. **Strings & Pattern Matching $\to$ *The Tile Weaver’s Gallery***
   - **Architecture:** Tall textile and printing workshops with polished hardwood floorboards, floor-to-ceiling multi-pane factory windows.
   - **Atmosphere & Palette:** Bright, rhythmic, crisp studio light; clicking mechanisms and organized serenity.
   - **Sensory Telltale:** Long horizontal brass letter rails holding square ceramic tiles; Buffer sliding a short pattern rail underneath.

8. **Greedy Algorithms $\to$ *The High-Stakes Trading Floor***
   - **Architecture:** Tiered walnut counters with brass weighing scales, velvet-lined sorting bins, and grand bank arches.
   - **Atmosphere & Palette:** Dramatic single-beam golden hour light; sharp electric urgency and triumphant clarity.
   - **Sensory Telltale:** Graded rows of items descending by size or value, with an unmistakable empty gap where the best item was seized.

9. **Bit Manipulation & Math $\to$ *The Obsidian Mirror Crypt & Prismatic Prisms***
   - **Architecture:** Dark polished basalt chambers, geometric wall apertures, quartz prisms, and brass toggle switchboards.
   - **Atmosphere & Palette:** Deep obsidian black with sharp refracted rainbow prism beams and cold silver rim light; mathematical austerity and razor precision.
   - **Sensory Telltale:** Light beams reflecting at 90-degree angles off polished stone mirrors; brass shutter flaps clicking in binary states.

10. **Distributed Systems, Concurrency & Networking $\to$ *The Skyway Relay Towers & Celestial Clock Synchrony***
    - **Architecture:** High aerial suspension gantries connecting open-air granite watchtowers, massive tensioned telegraph cables, swinging synchronized pendulum bobs, and storm signal lanterns.
    - **Atmosphere & Palette:** Twilight storm indigo, electric violet ozone sparks, windblown mist, and high-altitude urgency.
    - **Sensory Telltale:** Heavy copper relay levers, vibrating telegraph cables humming with frequency, glowing vacuum tube capacitors, swinging pendulum synchronization gates.

### 12.2 The Cross-Wing Hybrid Alcove Rule (Handling Multi-Category Problems)

When an algorithmic problem bridges two distinct paradigms (e.g., Tree DP, Bitmask DP, String Sliding Window, or Distributed Consensus on a Graph), authors must not create confusing architectural mishmashes. Instead, apply the **Cross-Wing Hybrid Alcove Rule**:

1. **The Primary Host Wing:** The room is physically grounded in the wing of the primary data structure or governing complexity bottleneck.
2. **The Cross-Wing Alcove / Portal:** The secondary technique is physically staged as an architectural feature—an arched side-alcove, an open balustrade window, or a specialized appliance stationed inside the room.
3. **Canonical Example:** In *Tree Dynamic Programming* (e.g. House Robber III), the room is hosted in the **Grand Spiral Stairwell (Tree Wing)** to establish the parent-child recursion, while the memoized sub-tree values are held in tiered granite wall niches with warm amber dust motes borrowed from the **Subterranean Stone Vaults (DP Wing)**.

---

## 13. The Standardized Sequential Creation Flow for New Rooms

When authoring or generating any new Memory Room, follow this strict 7-step sequence:

```
[1. Category Mapping] ──► [2. Weird Appliance] ──► [3. Visual Paradox]
         │
         ▼
[4. Temporal Depth]  ──► [5. Cast & Slapstick] ──► [6. Trap Door]
         │
         ▼
[7. Spec & Prompt Generation + Linter Audit]
```

1. **Step 1: Palace Wing Assignment:** Map problem category $\to$ Architectural Setting, materials, and lighting palette (§12).
2. **Step 2: Core Invariant & Appliance Selection:** Identify the core data structure or loop pivot. Choose its bizarre appliance from the Expanded 12 Appliances (§11).
3. **Step 3: Invariant-Bound Visual Paradox:** Formulate the impossible oddity. Verify that answering *"Why is this happening?"* recovers the exact code invariant (§1).
4. **Step 4: Temporal Depth Layout:** Stage the physical room in depth: Foreground (unprocessed input), Midground (active decision/pivot), Background (termination/result) (§2).
5. **Step 5: Cast & Slapstick Reaction:** Assign the anchor performer with their mechanical tool/posture, and cast the witness carrying the one reaction face (§3, §8a).
6. **Step 6: The Canonical Trap Door:** For a verified conditional exit, place one cobwebbed ajar door on the near flank with recognizable horned Destiny and an exact, trace-backed clue to the wrong continuation that the exit prevents. Otherwise use the door only for a canonical wrong turn (§8b). Keep the correct result and working pose unobscured.
7. **Step 7: Spec & Prompt Synthesis + Linter Validation:** Emit the YAML specification and execute:
   ```bash
   npm --prefix web run lint-memory-room-inferences
   ```

---

## 14. Visual Cast & Role Prompts for Micro-Apps (Tactile Stop-Motion Puppets)

To render consistent character assets, micro-app avatars, and cast cards, LinearBits strictly employs the **Handcrafted 1:12 Miniature Diorama & Tactile Stop-Motion Aesthetic** with **Mixed Tactile Media**. Generic "Stop-motion miniature" 3D CGI is prohibited, while the established stop-motion puppet chibi proportions remain part of each cast identity. Keep each character's approved face, age, costume, and silhouette from the existing cast art; material changes do not authorize a redesign. Use these canonical prompt specifications:

### 1. Prof. Quest (The Scholar & Explorer)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Prof. Quest: eccentric white-haired explorer with hand-carved wood-grain features, brass explorer goggles on his forehead, a kindly weathered face, tan expedition clothes, and his oversized strapped field backpack visibly behind one shoulder. Warm miniature tungsten light, soft dust motes, rich tactile wood and textile textures. Preserve the original cast sheet's face, silhouette, goggles, and pack.
```

### 2. Dex (The Code Wizard)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Dex: mischievous young code wizard with wild violet yarn hair, round spectacles, and his purple rune-marked coat, rendered with matte polymer clay, stitched miniature fabric, and tiny brass details. Preserve the original cast sheet's face, violet hair, glasses, purple coat, and wizard role. Cool tungsten rim light with visible textile and clay texture.
```

### 3. Ness (The Teen Detective)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Ness: sharp teenage detective with long dark curly spun-wool hair, an alert skeptical face, black detective outfit and boots, and her recognizable gold badge. Render the original cast sheet's face and silhouette in tactile clay and felt. Dramatic cool directional light with warm miniature lantern fill.
```

### 4. Leo (The Boy Wonder)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Leo: wide-eyed eight-year-old boy inventor with sculpted peach polymer clay face, round dark wireframe spectacles resting on a button nose, tousled sandy-blonde felt hair, wearing an oversized olive canvas work jacket with hand-rolled canvas sleeves and tiny working brass wrist buckles, mouth set in determined focus. Soft warm top-diffused studio light, tactile woven canvas and wire textures.
```

### 5. Tya (The Precision Athlete)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Tya: focused small girl with a high ponytail, pink hoodie and recognizable T tee, rendered in matte clay and stitched miniature fabric. Keep her original cast sheet's age, face, ponytail, clothing, and silhouette. Crisp macro studio light with readable textile texture.
```

### 6. Badger (The Algorithmic DFS Owner)
```
[PROMPT] Handcrafted 1:12 scale stop-motion puppet bust, macro 50mm lens photography, shallow depth of field. Badger: anthropomorphic stout European badger miner with needle-felted natural gray and black wool fur over a wire armature, wearing a miniature battered yellow cast-resin mining helmet with a working glowing micro-filament carbide lamp, dark blue denim overalls with micro-stitching and tiny brass buckles, carrying a miniature hand-forged iron pickaxe over one shoulder. Warm subterranean lantern glow, tactile felted fur fibers and weathered denim texture.
```

### 7. Gigabyte (The Algorithmic BFS Owner)
```
[PROMPT] Handcrafted 1:12 scale stop-motion puppet bust, macro 50mm lens photography, shallow depth of field. Gigabyte: chubby teal lizard with soft matte tactile skin, purple dorsal spines, large glossy eyes, and his recognizable glowing green belly plate with a faint falling-dot pattern. Preserve the existing face, round body, and green glow. Cool miniature bounce lighting and visible hand-worked material texture.
```

### 8. Buffer (The Algorithmic String Owner)
```
[PROMPT] Handcrafted 1:12 scale stop-motion puppet bust, macro 50mm lens photography, shallow depth of field. Buffer: wise old green tortoise with round glasses and his familiar gray "BUFFERING…" cap. Preserve his existing face, shell, cap, and gentle posture; he may hold a carved wooden letter tile. Gentle warm workshop window light, tactile shell grain and felt textures.
```

### 9. Destiny (The Canonical Trap Inhabitant)
```
[PROMPT] Handcrafted 1:12 scale stop-motion creature bust, macro 50mm lens photography, shallow depth of field. Destiny: preserve the approved tiny russet trap-door imp with tousled auburn hair, two short rough charcoal horns, two distinct pointed ears, bright amber eyes, one small fang, ragged charcoal vest and trousers, worn boots, and a thin arrow-tipped tail. He peeks from behind a weathered partly open door with a sly, patient expression. Keep both horns and both ears recognizable at published size; faint room-side light catches his face without making him the light source.
```

### 10. Bruno (The Master Craftsman & Heavy Lifter)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Bruno: a Black bald, burly, muscular builder with deep brown skin, a full dark beard, and his familiar black "UNO" tee. Preserve his original broad silhouette, skin tone, warm expression, and protective presence; a miniature leather tool harness may sit over his shoulders. Warm golden workshop key light, rich textile weave and matte clay planes.
```

### 11. Mr. Null (The Mute Sentinel of Null / None)
```
[PROMPT] Handcrafted 1:12 scale stop-motion art bust, macro 50mm lens photography, stark high-contrast lighting. Mr. Null: preserve the original child-sized, mute hole of television static with two blank white missing-pixel eyes. Keep the static silhouette and empty gaze recognizable; a plaster sculpture, cowl, or human face would be a different character. Cold directional light and tactile miniature surroundings frame the absence.
```

### 12. Lumen (The Young Lantern Bearer)
```
[PROMPT] Handcrafted 1:12 scale stop-motion puppet portrait, macro 50mm lens photography, shallow depth of field. Lumen: preserve the existing young lantern bearer with a green cap, layered coat, hooked walking staff, and warm handheld lantern. His child-sized face, clothing, and lantern stay recognizable in stitched miniature fabric, matte clay, and weathered metal. A mechanical firefly would be a separate new character, not a restyle of Lumen.
```

### 13. Ben (The Cheerful Kid Detective)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Ben: preserve Tya's cheerful kid detective friend with a warm grin, dark hair, and familiar navy badge hoodie. His fondness for food may be shown by the canonical pink donut in one hand. Keep his age, round silhouette, badge, and hoodie recognizable in tactile clay and stitched miniature fabric; a bow-tied courier would be a separate character.
```

### 14. Link (The Careful Maker)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. Link: preserve the original boy with goggles, green jacket, and chains clipped at his belt. His age, face, clothing, and calm maker's manner stay recognizable in tactile clay, stitched fabric, and miniature metal links. A seasoned surveyor with a plumb bob would be a separate character.
```

### 15. H (The Steady Detective)
```
[PROMPT] Handcrafted 1:12 scale stop-motion armature puppet bust, macro 50mm lens photography, shallow depth of field. H: preserve the tallest human in the original cast, a strong, protective detective and single father with short dark hair, navy shirt, gold badge, dark trousers, and heavy boots. Keep his established face, badge, height, and calm expression while translating the existing portrait into tactile clay and stitched miniature fabric.
```

---

## 15. Version-2 artwork review rules (additive v3.1 clarification)

This section governs new human-inference **asset variants**. Existing room plates,
character sheets, grammar v2.19 cues, and published choices remain available. A
new plate names its source room, declares `asset_version: v2`, and stays a test
candidate until its input, visible action, cast identity, and code mapping are
reviewed. An additional visual interpretation may teach the same concept; it
does not invalidate the older one. A gallery lists every retained version and
its review state; keep its prompt and source beside the asset.

### 15.1 Character identity takes precedence over material styling

The cast sheets in the asset workstation are the identity references. The §14
prompt blocks propose a **medium** and cannot recast a named character, change
their recognizable costume, or assign them a new technique. For example, Dex
remains the violet-haired, round-spectacled code wizard in his purple coat; a
red-haired welding technician would be a different character. Quest retains
his white-haired explorer outfit, and Ness retains her dark curls, black
detective outfit, and badge. Store a new tactile rendition as `sheet-v2-2026-10-24.png`
beside `sheet.png`; keep both in the cast gallery.

### 15.2 Multiple shapes may express one rule

One algorithmic invariant may have several physical depictions. A long-arm
two-pointer scene and an opposing brass caliper may both express pointer
convergence when the **sorted order, fixed bound, moving bound, and comparison**
are visible. Each image still needs a truthful cause-to-code chain and a guard
against its nearest confusion. Do not require a one-to-one global dictionary
from concepts to shapes, and do not silently relabel an old image with a new
meaning.

### 15.3 Show only supported effects and one active motion

Record `event_effects: [{ event, evidence, effect, counterfactual? }]` when the
reference trace supports a visible resulting state. An empty array is valid.
No beneficial/harmful pair, second affected person, or generic happy/sad
contrast is required. When present, a witness needs a performer, reaction,
evidence, and a target of gaze. In one
kinetic plate, record `visible_motion` and freeze all other mechanisms; put
another step in a separate plate or explain it in the recall prompt. For 3Sum,
the pivot, duplicate stops, and nonmoving pointer jaws can coexist while only
the balance needle moves. An optional trap door appears only when it stays
legible and its wrong turn is specific; if Destiny appears, his horns and
pointed ears must read at published size.

### 15.4 Practical v2 spec and review gate

Add `source_room_id`, `asset_version: v2`, `publication_state: test`,
`visible_motion`, `sensory_tells`, and `event_effects` to the §7 schema. Keep
the required `causal_inference`, `temporal_mode`, `style_mode`, and three depth
zones. The asset sits beside its source room as
`variants/room-human-inference-v2-2026-10-24.png`; its prompt and spec have versioned
names too. The three bounded examples are Two Sum with a hash map (since merged into [its v4 room](memory-room-specs/arrays-two-sum-depth-v4-2026-10-28.md)),
[sorted Two Sum](memory-room-specs/two-sum-sorted-human-inference-v2-2026-10-24.md), and
[3Sum](memory-room-specs/three-sum-human-inference-v2-2026-10-24.md).

Run the inference linter on each named spec, then inspect the actual image at
gallery and published thumbnail sizes. Verify every numeral, index convention,
duplicate state, named cast feature, focal motion, and sensory cue. Keep a
candidate in `test` when the image omits or misstates required evidence; do
not add it to the published room registry merely because it looks finished.
For a current v3.1 spec, `asset_version` and `publication_state` are required.
Standalone specs also declare `palace_wing` using an exact §12.1 title, `setting_line`, catalog
`difficulty`, and verified `complexity.time`, `complexity.space`, and
`complexity.friction_model`. A variant may name `source_room_id` to inherit
its wing and setting, but its own reference method still determines the
runtime claim; write an explicit complexity block whenever the method differs.
For a second-solution variant, name `source_solution_approach_id`, state its
own time, space, and physical friction model, and make each implementation
stage's `handoff` name the condition that permits the next stage. Its
`worked_trace.input` names the example and `worked_trace.three_stages` records
three concrete states rather than repeating stage labels or handoffs.
Write `sensory_tells` as an array of at least two distinct, nonempty descriptions
of visible physical effects, such as a vibrating brass rim and drifting flour
dust. Record one `visible_motion`. Write `event_effects: []` when no depicted
effect has trace support; otherwise each entry needs `event`, `evidence`, and
`effect`, with `counterfactual: true` only for a separately staged wrong turn.

From the repository root, lint a new or revised spec with:

```bash
npm --prefix web run lint-memory-room-inferences -- docs/memory-room-specs/<spec-name>.md
```

The no-argument command selects every spec in the directory by its YAML
`grammar:` field, whatever its filename, and runs in `check:memory-language`
and `check:content`. A `v3.1` spec gets every check above. Legacy specs are
archived references: a `v3.0` spec must declare `publication_state: archived`
(it predates `asset_version` and `publication_state`), and a spec in an older
grammar must also be archived, after which the linter skips it. Only a
`published` v3.1 spec may be served to learners as verified.
The linter checks structure; a reviewer must still verify the reference trace,
the single visible force, actual sensory effects, cast identity, wing, runtime
friction, prompt fidelity, and the plate at full and card size.
