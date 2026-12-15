# prep-trees-nary-tree-distance-of-two-nodes — visual cue

## Worked example

Input: nodes [{1:[1,2,3]}, {2:[4,5]}, {3:[]}, {4:[6]}, {5:[7]}, {6:[]}, {7:[]}, {8:[]}], a=8, b=7; children are zero-based indices

Output: distance 5

## Visual specification and review

Exactly eight labeled nodes appear: 1 children 2,3,4; 2 children 5,6; 4 child 7; 5 child 8. The highlighted path is 8→5→2→1→4→7, LCA 1, with 3+2=5 edges. The distinct parent and expanded images were inspected at full size against the published example.
