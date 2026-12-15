# Find files size larger than 5M — visual cue

## Published worked example

Input: small.txt 1 KiB; big.bin 6 MiB; medium.dat 3 MiB; huge.zip 10 MiB

Output: [root/big.bin,root/huge.zip]

## Scene specification

File-storage stairwell with a strict SIZE > 5 MiB gate, four file cards, and a sorted accepted tray.

root/small.txt is 1 KiB and root/medium.dat is 3 MiB, both rejected; root/big.bin is 6 MiB and root/huge.zip is 10 MiB, both accepted.

Badger checks each file size against >5 MiB while Link confirms the accepted paths are sorted big.bin then huge.zip.

The strict gate crosses out the 1 KiB and 3 MiB cards and opens only for the 6 MiB and 10 MiB cards.

## Review

The prior generic sacks did not show any file paths or size test. Both reviewed bitmaps preserve the published classifications and sorted paths; MiB labels are exact equivalents of the byte values.

Both parent and distinct spatial extension were inspected against the published input, intermediate state, output, and cast before approval.
