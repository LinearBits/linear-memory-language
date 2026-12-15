# Memory Room — Bounded Producer-Consumer Queue (`sys-concurrency-bounded-queue`) — v3.0 Human Inference

> **Grammar Standard:** [Memory Room Grammar v3.0 Human Inference](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Bounded Blocking Queue / Backpressure · Medium · Concurrency & Systems · Time: $O(1)$ amortized per op · Space: $O(K)$ capacity

---

## Room Specification (YAML)

```yaml
room:
  problem: bounded-blocking-queue
  id: sys-concurrency-bounded-queue
  grammar: v3.0
  publication_state: archived
  difficulty: Medium
  complexity:
    time: O(1)
    space: O(K)
    friction_model: "elastic hydraulic limit: physical backpressure halts input stroke when capacity K is reached"

  setting: workshop-bench
  setting_line: >
    Pneumatic brass machine workshop with a heavy wooden workbench in the midground,
    an overhead pneumatic intake chute, a central transparent elastic glass conduit,
    and an outflow conveyor rolling toward a sunlit packing archway.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A brass hopper loaded with shiny lead spheres awaiting entry into the system;
      one lead sphere sits directly under the producer's cocked brass piston.
    midground: >
      A transparent cylindrical conduit containing exactly K=3 lead spheres. The tube
      is visibly ballooning outwards like taut rubber, swelling to double diameter under
      hydraulic pressure. The physical bulge wedges against the producer's piston arm,
      halting it in mid-stroke.
    background: >
      A sorting turnstile at the far exit archway where a consumer worker slowly lifts
      one sphere at a time onto a rolling wooden track bathed in warm light.

  causal_inference:
    visual_paradox: >
      The central glass conduit does not crack or shatter under pressure; instead, it swells
      elastically like rubber, and its physical ballooning bulge wedges directly under the
      producer's piston lever, freezing the lever motionless in mid-air despite the worker's full weight.
    constraint_question: >
      Why is the producer's lever frozen in mid-stroke, and what will allow it to move again?
    invariant_rule: >
      The queue has a hard capacity bound K=3. When len(queue) == K, the producer thread must
      block on a condition variable (`not_full.wait()`), halting production until the consumer
      removes at least one item and signals availability (`not_full.notify()`).
    code_mapping: >
      while len(self.queue) == self.capacity:
          self.not_full.wait()
      self.queue.append(item)
      self.not_empty.notify()
    counterfactual:
      scenario: >
        What if the consumer at the far archway grabs a lead sphere from the exit turnstile?
      consequence: >
        The conduit count drops from 3 to 2; the elastic bulge instantly snaps back to its normal
        cylindrical diameter; the wedge disengages; the producer's piston lever plunges downward,
        safely admitting exactly one new lead sphere.

  anchor:
    technique: condition-variable-backpressure
    performer: dex
    action: >
      Dex (the technician) stands with both boots off the ground, putting his entire body weight
      onto the brass intake lever; the lever remains suspended in mid-air, blocked by the bulged conduit.
    apparatus: overhead cocked brass piston wedged against the swelled elastic glass conduit
    expression: >
      straining exertion: jaw set, teeth gritted, brows angled down, eyes fixed on the swollen conduit

  witness:
    performer: tya
    reaction: >
      calm appraisal: standing at the downstream conveyor with hand poised over the exit release valve,
      observing the pressure gauge with steady eyebrows
    target_of_gaze: the bulging elastic conduit

  data:
    representation: lead spheres in a transparent graduated conduit
    input_sample: "capacity K=3, incoming stream of items [A, B, C, D...]"
    solution_target: "producer blocked at item 4 until item 1 is consumed"

  trap:
    wrong_approach: unbounded-queue-out-of-memory
    manifestation: >
      A recessed side alcove behind a shattered door reveals a fractured iron pipe overflowing
      with thousands of spilled marbles burying the floor—the catastrophic OOM crash of an unbounded queue.
```

---

## 4-Step Causal Deduction Walkthrough

1. **Step 1: Visual Paradox ("What's impossible?")**  
   A glass pipe swells like a balloon and physically locks a heavy mechanical lever mid-stroke despite a person's full body weight.
2. **Step 2: Constraint Question ("Why?")**  
   The pipe holds exactly 3 spheres. It cannot hold 4 without bursting. Downstream consumption hasn't occurred.
3. **Step 3: Invariant Deduction ("What holds constant?")**  
   Queue size is invariant: $0 \le \text{count} \le K$. Producers cannot enqueue when $\text{count} = K$; consumers cannot dequeue when $\text{count} = 0$.
4. **Step 4: Implementation Code Recovery**  
   ```python
   class BoundedBlockingQueue:
       def __init__(self, capacity: int):
           self.capacity = capacity
           self.queue = collections.deque()
           self.lock = threading.Lock()
           self.not_full = threading.Condition(self.lock)
           self.not_empty = threading.Condition(self.lock)

       def enqueue(self, element: int) -> None:
           with self.not_full: # The wedged lever
               while len(self.queue) == self.capacity:
                   self.not_full.wait()
               self.queue.append(element)
               self.not_empty.notify()

       def dequeue(self) -> int:
           with self.not_empty: # The exit turnstile
               while len(self.queue) == 0:
                   self.not_empty.wait()
               item = self.queue.popleft()
               self.not_full.notify() # Deflates the bulge
               return item
   ```
