# prep-design-design-tic-tac-toe — visual cue

## Worked example

Input: {
  "n": 3,
  "moves": [
    {"row": 0, "col": 0, "player": 1},
    {"row": 1, "col": 0, "player": 2},
    {"row": 0, "col": 1, "player": 1},
    {"row": 1, "col": 1, "player": 2},
    {"row": 0, "col": 2, "player": 1}
  ]
}

Output: [0, 0, 0, 0, 1]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Player 1 marks (0,0); Player 2 marks (1,0); Player 1 marks (0,1); After (1,1), (0,2) wins row 0. The distinct parent and expanded images were inspected at full size against the published example.
