# Merge K Sorted Lists — three household garlands become one

This unpublished room follows Studio's pairwise linked-list merge. It does
not use the heap method of the separate sorted-streams problem. The rings
are reused; no value node is copied.

```yaml
room:
  problem: prep-linked-lists-merge-k-sorted-lists
  id: merge-k-sorted-lists-everyday-depth-v3
  source_room_id: prep-linked-lists-merge-k-sorted-lists
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/merge-k-sorted-lists-everyday-depth-exact-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(N log k)
    space: O(k)
    friction_model: every round walks each ring once through a tiered pairwise sorting rack
  setting: sunlit-linear-craft-workshop
  setting_line: >
    A sunlit neighborhood craft shop has three color-tied family intake
    hooks. Small wooden pegs remember how many rings entered from each hook;
    each family's rings arrived in size order, and those same paper rings now
    hang together on one exit garland. Each ring
    opens and reconnects to the next ring, and its physical size indicates
    order. A two-tier pairing bench remains between intake and exit. The
    workshop is walkable; small numeric tags on source and result rings
    preserve the exact sorted-list trace.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Link checks three source hooks marked by color ties. One
      red peg, two blue pegs, and one green peg preserve the original list
      lengths after their rings move to the exit chain. Red and blue lead
      toward the first pairing jaws; green leads to the later tier.
    midground: >
      Taller Link stands at the two comparison jaws. The blue ring from the
      right-hand source precedes the equal-sized red ring in the exit chain,
      matching the strict less-than branch. The empty brass starter hook
      before the chain is visibly different from its paper rings.
    background: >
      Full-size Link fastens the last green ring at the exit hook after the
      prior blue ring. The paired red-and-blue chain has emptied, so the
      green tail connects without another comparison. The answer begins
      after the temporary starter hook and holds exactly four original
      rings: blue, red, blue, green, in increasing physical size. A separate
      empty-input hook opens Destiny's tiny nil-return hatch.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          if len(lists) == 0 { return nil };
          for len(lists) > 1 { merged := []*ListNode{};
          for i := 0; i < len(lists); i += 2 {
          l1 := lists[i]; var l2 *ListNode;
          if i+1 < len(lists) { l2 = lists[i+1] };
          merged = append(merged, mergeTwo(l1,l2)) }; lists = merged }; return lists[0]
        visible_proof: >
          The red and blue source ties lead to the first pairing jaws while
          green leads to the later tier. The peg marks preserve one, two,
          and one reused nodes from the three input lists.
        handoff: Repeat pairwise merges until one garland remains.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          dummy := &ListNode{}; cur := dummy;
          for a != nil && b != nil {
            if a.Val < b.Val { cur.Next = a; a = a.Next }
            else { cur.Next = b; b = b.Next };
            cur = cur.Next
          }
        visible_proof: >
          A temporary empty hook starts the chain. Only the two current
          front rings face the comparison jaws; the small blue right ring
          is already attached ahead of its equal-size red left twin.
        handoff: The new tail always points at the last reused ring, not a copy.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if a != nil { cur.Next = a } else { cur.Next = b };
          return dummy.Next
        visible_proof: >
          All source hooks are empty; the surviving green tail joins after
          the medium blue ring. The return cord begins just after the
          brass empty hook and has exactly four paper rings.
        handoff: The original nodes form one sorted linked list.
  causal_inference:
    visual_paradox: >
      Three household sources recorded by color ties and pegs become one
      ordered garland without a new ring. The empty starter hook helps build
      it but disappears from the returned chain.
    constraint_question: >
      Why is it enough to compare only two front rings at a time, and why can
      the last untouched tail be attached without further comparisons?
    invariant_rule: >
      Each input list is already sorted. The smaller exposed head is the
      smallest remaining candidate, so relinking it preserves sorted order.
      Once either input is empty, every node left in the other list is already
      in order. Balanced pair rounds touch all N nodes over log k levels.
    code_mapping: >
      if a.Val < b.Val { cur.Next = a; a = a.Next }
      else { cur.Next = b; b = b.Next };
      cur = cur.Next;
      if a != nil { cur.Next = a } else { cur.Next = b };
      return dummy.Next
    counterfactual:
      scenario: What if Link compared a ring hidden behind the front ring of a sorted garland?
      consequence: >
        That hidden ring cannot be taken before its predecessor without
        breaking the chain and possibly placing a larger value first.
  anchor:
    technique: balanced pairwise merge of linked lists with a dummy head
    performer: link
    action: rehook the last surviving sorted tail onto the merged chain
    apparatus: three color-tied intake hooks, grouped count pegs, two-tier pair bench, temporary starter hook, four reused paper rings
    expression: careful relief as the final original rings connect without copies
  witness: null
  data:
    representation: sewn number tabs on the four original rings visibly read 1,1,2,3 after relinking; colors preserve source-list identity
    input_sample: 'A=1, B=1→2, C=3'
    solution_target: '1→1→2→3 (blue B, red A, blue B, green C)'
  visible_motion: only full-size Link fastens the green surviving tail at the exit hook
  sensory_tells:
    - a tiny vibration arc around the metal hook makes its closing click visible
    - curled paper fibers at the ring joint show the hand pressure of rehooking
  event_effects:
    - event: equal-size fronts are compared in the first pair
      evidence: the Go condition uses strict less-than, so equality takes the right branch
      effect: B's first ring attaches before A's first ring
    - event: the left input empties in the last merge
      evidence: the AB chain ends at the medium blue ring before C's largest green ring
      effect: the remaining one-ring C tail attaches directly and the returned head skips the dummy hook
  trap: 'Destiny opens the separate empty-input hook when len(lists)==0 and returns nil before any pairwise merge.'
```
