# Find top K tweet words in a recent window — visual cue

## Worked example

Input: cat@3 dog@6 cat@7 fox@9 cat@10 dog@12 · now=10, win=5, k=2

Output: [cat, dog]

## Visual specification and review

Show this exact Medium problem input, meaningful intermediate state, and verified output in a legible 16:9 Memory House room. Keep the data and rendered action consistent at full size and thumbnail.

The time-window filter is a timestamp predicate before frequency counting. Exact six events, active [5,10], cat2/dog1/fox1, alphabetical tie and k=2 give [cat,dog].

The final bitmap was visually checked against the worked example. Misleading drafts and canonical scenes were replaced before approval.
