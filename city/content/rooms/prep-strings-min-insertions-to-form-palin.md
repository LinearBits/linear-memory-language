# prep-strings-min-insertions-to-form-palin — Memory Language room prompt

Setting: Low tile room: the rail on the bench, a stepped triangle of small jars on the shelf above, one jar per span.
Anchor: Tya, head twice canon, body half height, fingertip on the inner span's jar, other hand holding the current span's jar beneath the two end tiles the Buffers raise.
Cast: tya
Data staging: the rail m b a d m; the jar triangle on the shelf, one pebble in each diagonal jar, the inner span's jar holding one, the current jar receiving
Impossible moment: The two matching end tiles slide out of the Buffers' grips through the air into Tya's jar, settling on the inner jar's pebbles already inside.
Tone: hushed wonder; cool dim room; the lit jar shelf and rail are the single primary source, slow dust, wide stillness
Complexity cue: O(n^2)
Wrong turn: greedily insert at whichever end mismatches first — it is the LPS length you need, n minus it

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: a low tile room with a stepped triangle of jars on the shelf above the rail / a big-headed small girl with a fingertip on an inner jar, two tortoises raising the span's end tiles / the two matching end tiles flying out of the tortoises' hands into her jar / dp over spans: ends match, inner plus two; else max of dropping either end; answer n minus dp[0][n-1]

Reviewed image keys: memory-scenes/problems/strings/min-insertions-to-form-palin.38c719d55471.webp, memory-scenes/problems/strings/min-insertions-to-form-palin/extended.067163b0f970.webp
