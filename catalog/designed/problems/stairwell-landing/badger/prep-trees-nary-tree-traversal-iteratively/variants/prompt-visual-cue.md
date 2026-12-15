# prep-trees-nary-tree-traversal-iteratively — visual cue

## Worked example

Input: nodes [{1:[1,2,3]}, {2:[4,5]}, {3:[]}, {4:[]}, {5:[]}, {6:[]}], where children are zero-based indices

Output: [1, 2, 5, 6, 3, 4]

## Visual specification and review

The board has root 1 with ordered children 2, 3, 4; 2 has children 5, 6. It shows stack instruction 'push 4, 3, 2' and exact preorder result 1→2→5→6→3→4 in both views. The distinct parent and expanded images were inspected at full size against the published example.
