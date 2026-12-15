# prep-trees-longest-path-with-different-adjacent-characters — visual cue

## Worked example

Input: parent=[-1,0,0,1,1,2], s='abacbe'

Output: 3 nodes

## Visual specification and review

Exactly six indexed letter nodes appear: 0:a with children 1:b and 2:a; 1:b with children 3:c and 4:b; 2:a with child 5:e. The valid path 0:a→1:b→3:c is highlighted, while same-letter edges 0:a–2:a and 1:b–4:b are crossed out. The result reads 3 nodes. The distinct parent and expanded images were inspected at full size against the published example.
