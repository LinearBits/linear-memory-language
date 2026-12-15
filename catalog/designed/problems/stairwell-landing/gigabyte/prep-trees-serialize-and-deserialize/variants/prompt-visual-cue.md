# prep-trees-serialize-and-deserialize — visual cue

## Worked example

Input: tree=[1,2,3,null,null,4,5]

Output: "1,2,3,#,#,4,5,#,#,#,#"

## Visual specification and review

The board shows root 1 children 2,3; 2 has two # missing slots; 3 has children 4,5; 4 and 5 each have two # slots. The exact BFS token stream is 1,2,3,#,#,4,5,#,#,#,# and the board says it rebuilds the same tree. The distinct parent and expanded images were inspected at full size against the published example.
