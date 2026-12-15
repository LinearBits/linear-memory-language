# Object as key — visual cue

## Worked example

Input: {
  "students": [
    {"ID": 1, "Name": "Ana"},
    {"ID": 2, "Name": "Ben"},
    {"ID": 3, "Name": "Cleo"},
    {"ID": 1, "Name": "Ben"}
  ],
  "grades": [
    {"Student": {"ID": 1, "Name": "Ana"}, "Grade": 95},
    {"Student": {"ID": 2, "Name": "Ben"}, "Grade": 80},
    {"Student": {"ID": 4, "Name": "Dan"}, "Grade": 70}
  ]
}

Output: {1,Ana} → 95, {2,Ben} → 80

## Visual specification and review

Show this exact Easy problem input, meaningful intermediate state, and verified output in a legible 16:9 Memory House room. Keep the data and rendered action consistent at full size and thumbnail.

The whole (ID,Name) object is the map key. Four students, three grade rows, and exactly two successful lookups match Learn; (1,Ben) remains unmatched despite sharing ID 1.

The final bitmap was visually checked against the worked example. Misleading drafts and canonical scenes were replaced before approval.
