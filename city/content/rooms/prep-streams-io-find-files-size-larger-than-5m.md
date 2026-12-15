# prep-streams-io-find-files-size-larger-than-5m — Memory Language room prompt

Setting: File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.
Anchor: Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.
Cast: link
Data staging: root/small.txt is 1 KiB and root/medium.dat is 3 MiB, both rejected; root/big.bin is 6 MiB and root/huge.zip is 10 MiB, both accepted.
Impossible moment: The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.
Tone: warm triumph; Warm room light with the input, active state, and output legible at thumbnail scale.
Complexity cue: O(entries)
Wrong turn: Read each file's bytes to learn how big it is — the directory entry already carries the size.

Render as one coherent, traversable Memory Language room. Follow the public grammar for character identity, beacon, data, lighting, difficulty, complexity, and trap placement. Keep all shown numerals legible and preserve the entire staged example.

Recall: File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray. / Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip. / The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards. / walk filesystem entries, skip directories, keep file Size()>5*1024*1024, then sort matches to [root/big.bin,root/huge.zip]

Reviewed image keys: memory-scenes/problems/streams-io/large-files/extended.6e56fcbadf16.webp
