# Simplify Path — visual cue

## Published worked example

Input: /a/./b/../../c/

Output: /c

## Scene specification

Plate Tower directory corridor with six path-component doors and a stack below each.

Components a,.,b,..,..,c produce successive stack states [a], [a], [a,b], [a], [], [c].

The dot keeps the current directory; the two dot-dot steps pop b then a before c enters.

Six separate doors reveal exact stack state after each component.

## Review

The old generic plates did not show the published path. Early drafts had wrong printed states and were rejected; both reviewed images show exact path and six correct states.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
