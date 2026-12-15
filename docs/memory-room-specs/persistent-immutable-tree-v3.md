# Memory Room — Persistent Immutable Tree (`func-persistent-segment-tree`) — v3.0 Human Inference

> **Grammar Standard:** [Memory Room Grammar v3.0 Human Inference](../memory-room-grammar-v3-human-inference.md)  
> **Problem:** Persistent Data Structure / Path Copying · Hard · Functional Programming · Time: $O(\log n)$ per update · Space: $O(\log n)$ per version

---

## Room Specification (YAML)

```yaml
room:
  problem: persistent-tree
  id: func-persistent-segment-tree
  grammar: v3.0
  publication_state: archived
  difficulty: Hard
  complexity:
    time: O(log n)
    space: O(log n)
    friction_model: "branching crystal crystallization: only log(n) ancestors cloned; original tree remains 100% frozen in time"

  setting: vault-corridor
  setting_line: >
    Crystalline subterranean stone archive with an ancient branching mineral bonsai tree
    resting on a central stone dais, an illuminated revision timeline running along the
    left stone wall, and a receding colonnade leading to an ancient vaulted reading chamber.
  temporal_mode: before-after-echo
  style_mode: hybrid-lore

  depth_layout:
    foreground: >
      A brass revision logbook lying open on a low pedestal, displaying version labels
      v0, v1, v2, each with a single glowing golden pointer line reaching toward the tree.
    midground: >
      The central mineral bonsai tree. Root v0 stands in polished green jade. A craftsman
      has just affixed a new ruby leaf to node 4. Instantly, an ethereal amber bough
      has crystallized above it, copying only the three direct ancestor nodes up to a new
      amber root v1, while sharing all unmodified jade subtrees with root v0.
    background: >
      A high vaulted library chamber illuminated by natural shafts of light, where past
      scholars read undisturbed from older versions without noticing the update.

  causal_inference:
    visual_paradox: >
      Attaching a single ruby leaf did not change the green jade tree at all. Instead,
      a ghostly amber bough spontaneously materialized in mid-air, duplicating only the path
      of 3 nodes from the leaf to a new floating root v1, while its untouched side branches
      physically fuse right back into the original green jade tree.
    constraint_question: >
      Why did the system spawn 3 new amber nodes instead of mutating the existing jade branch,
      and why are both roots (v0 and v1) simultaneously accessible?
    invariant_rule: >
      Immutability guarantees that existing versions are never mutated in place. An update
      allocates only O(log n) new nodes along the path to the root (path copying), reusing
      all unmodified subtrees by reference, preserving full historical persistence.
    code_mapping: >
      def update(node, l, r, idx, val):
          new_node = Node(node.val + val, node.left, node.right) # Path copy
          if l == r: return new_node
          mid = (l + r) // 2
          if idx <= mid:
              new_node.left = update(node.left, l, mid, idx, val)
          else:
              new_node.right = update(node.right, mid + 1, r, idx, val)
          return new_node
    counterfactual:
      scenario: >
        What if an imperative scholar touches the green jade root v0 to query an ancient historical value?
      consequence: >
        Root v0 answers with its original, unmutated pre-update sum; the ruby leaf on root v1
        is completely invisible along v0's navigation pointers.

  anchor:
    technique: path-copying-persistence
    performer: prof-quest
    action: >
      Prof. Quest holds a chisel an inch from the newly sprouted ruby node, staring in wonder
      as the amber bough connects back into the jade trunk without scratching it.
    apparatus: jeweler's chisel and magnifying monocle
    expression: >
      hushed wonder: brows arched high, mouth open in soft awe, monocle catching the amber gleam

  witness:
    performer: link
    reaction: >
      satisfied calm: leaning against the stone dais, arms folded, holding a ring of versioned
      brass seals [v0, v1] with a calm nod
    target_of_gaze: the twin roots v0 and v1

  data:
    representation: jade and amber mineral nodes connected by carved branch conduits
    input_sample: "tree of size N=8, update index 4 by +5"
    solution_target: "version v1 created with 3 new nodes, v0 intact"

  trap:
    wrong_approach: in-place-mutation-destructive
    manifestation: >
      In a dim side alcove, a fractured jade tree lies completely shattered into rubble
      where a chisel struck the trunk, destroying all historical records—the destructive
      in-place mutation failure.
```

---

## 4-Step Causal Deduction Walkthrough

1. **Step 1: Visual Paradox ("What's impossible?")**  
   Modifying one leaf causes a new branch to float into existence in amber, copying only 3 nodes, while the original jade tree remains completely untouched.
2. **Step 2: Constraint Question ("Why?")**  
   We must preserve the entire history ($v_0$) while recording $v_1$, without duplicating all $N$ nodes of the tree.
3. **Step 3: Invariant Deduction ("What holds constant?")**  
   Only ancestors on the path from the modified leaf to the root are affected. Unchanged subtrees are shared ($O(\log N)$ memory instead of $O(N)$ full clone).
4. **Step 4: Implementation Code Recovery**  
   ```python
   class Node:
       def __init__(self, val, left=None, right=None):
           self.val = val
           self.left = left
           self.right = right

   def update_persistent(prev_node: Node, l: int, r: int, pos: int, delta: int) -> Node:
       # Path copying: allocate new node sharing unchanged children
       curr = Node(prev_node.val + delta, prev_node.left, prev_node.right)
       if l == r:
           return curr
       mid = (l + r) // 2
       if pos <= mid:
           curr.left = update_persistent(prev_node.left, l, mid, pos, delta)
       else:
           curr.right = update_persistent(prev_node.right, mid + 1, r, pos, delta)
       return curr
   ```
