# prep-design-find-servers-that-handled-most-number-of-requests — visual cue

## Worked example

Input: k=3, arrival=[1,2,3,4,5], load=[5,1,4,3,2]

Output: [1]

## Visual specification and review

Both the parent and expanded design displays show the published input and output. The expanded display traces: Arrivals [1,2,3,4,5], loads [5,1,4,3,2]; Requests 0..3 go to servers 0,1,2,1; The final request drops: all are busy; Counts [1,2,1] → busiest [1]. The distinct parent and expanded images were inspected at full size against the published example.
