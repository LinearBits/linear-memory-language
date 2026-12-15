# Memory Room — Daily Temperatures (`prep-monotonic-stack-daily-temperatures`) — v3.0 Human Inference

> **Grammar Standard:** [Memory Room Grammar v3.0 Human Inference](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Daily Temperatures / Next Greater Element · Medium · Monotonic Stack · Time: $O(n)$ · Space: $O(n)$

---

## Room Specification (YAML)

```yaml
room:
  problem: daily-temperatures
  id: prep-monotonic-stack-daily-temperatures
  grammar: v3.0
  publication_state: archived
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: "spring-loaded mechanical stack: every element pushed once, popped once across n steps"

  setting: workshop-bench
  setting_line: >
    Foundry laboratory with a central brick furnace bench, a tall vertical soot-stained brass
    chimney stack with an exposed glass observation panel, a foreground numbered input runway,
    and a sunlit cooling archway in the far background.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A brass temperature runway along the floor tile displaying heavy iron thermal blocks
      [73, 74, 75, 71, 69, 72, 76, 73] with aligned day index markers [0, 1, 2, 3, 4, 5, 6, 7].
    midground: >
      The vertical brass Ejector Chimney stack. The stack holds pending colder days (indices 3 and 4
      with temps 71° and 69°). As block 72° (day 5) drops into the top flue, an explosive coiled spring
      trips inside with a loud cartoon "BOING!", violently ejecting block 69° out the top into an arc.
    background: >
      An orderly wooden rack of finished day-gap chalkboards bathed in light from the cooling archway,
      recording days-to-wait values [1, 1, 4, 2, 1, 1, 0, 0].

  causal_inference:
    visual_paradox: >
      Dropping a hotter 72° iron block into the top of the chimney causes an internal brass spring
      to trip with a deafening "BOING!", violently launching the smaller 69° block into the air
      in a high arc, smacking Dex right in his safety goggles before clattering into output bin 4
      with a chalked distance tag "1 day".
    constraint_question: >
      Why did the chimney violently eject the 69° block the moment the 72° block arrived, while
      75° remained safely seated at the bottom?
    invariant_rule: >
      The chimney enforces strict monotonic decreasing order from bottom to top. An arriving element
      hotter than the top (72° > 69°) violates the invariant, triggering a while-loop pop that computes
      the elapsed waiting time (current_day - prev_day = 5 - 4 = 1).
    code_mapping: >
      while stack and temperatures[i] > temperatures[stack[-1]]:
          prev_day = stack.pop()
          ans[prev_day] = i - prev_day
      stack.append(i)
    counterfactual:
      scenario: >
        What if the incoming block were 68° instead of 72°?
      consequence: >
        68° is colder than 69°. The internal spring does not trip; zero blocks are ejected;
        68° quietly stacks on top of 69°, and the scan proceeds without any wait-time calculation.

  anchor:
    technique: monotonic-stack
    performer: dex
    action: >
      Dex stands on a stepstool feeding iron block 72° into the chimney flue with heavy tongs;
      his head is thrown back and his mouth is an 'O' of shock as the ejected 69° block flies
      past his forehead.
    apparatus: vertical brass Ejector Chimney with coiled spring and glass inspection slit
    expression: >
      startled shock: eyes wide behind soot-stained goggles, knees buckled, tongs still gripping thin air

  witness:
    performer: ness
    reaction: >
      amused smirk: standing at the output bin with a clipboard, effortlessly catching the flying
      69° block with one gloved hand and chalking "1" onto slot 4
    target_of_gaze: the airborne ejected block

  data:
    representation: numbered iron thermal blocks on a floor runway and inside the chimney
    input_sample: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]"
    solution_target: "[1, 1, 4, 2, 1, 1, 0, 0]"

  trap:
    wrong_approach: nested-quadratic-scan
    manifestation: >
      In a shadowy side recess behind a cobwebbed boarded door, horned Destiny is seen
      laboriously holding two giant rulers, rescanning every single day forward one-by-one—the
      sluggish O(n²) quadratic search.
```

---

## 4-Step Causal Deduction Walkthrough

1. **Step 1: Visual Paradox ("What's weird?")**  
   Dropping a 72° block into a chimney causes a coiled spring to violently launch the smaller 69° block into the sky.
2. **Step 2: Constraint Question ("Why?")**  
   The chimney stack only tolerates strictly decreasing temperatures. When a hotter block arrives, all colder blocks must be ejected.
3. **Step 3: Invariant Deduction ("What holds constant?")**  
   The stack maintains indices of unresolved days in monotonic decreasing temperature order. An incoming hotter day resolves the waiting time for all colder unresolved days at the top of the stack.
4. **Step 4: Implementation Code Recovery**  
   ```python
   def dailyTemperatures(temperatures: list[int]) -> list[int]:
       n = len(temperatures)
       ans = [0] * n
       stack = [] # Chimney: stores indices of colder days waiting for warmth

       for curr_day, temp in enumerate(temperatures):
           # "BOING!" Eject any colder days that found their next warmer day
           while stack and temp > temperatures[stack[-1]]:
               colder_day = stack.pop()
               ans[colder_day] = curr_day - colder_day # Record waiting gap
           stack.append(curr_day) # Newcomer settles into the chimney

       return ans
   ```
