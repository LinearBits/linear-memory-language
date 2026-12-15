# Unique Paths — visual cue replacement

Source example: a 3 by 3 right/down grid has 6 paths. Labels show previous row [1,2,3] and final row [1,3,6]; jars are empty so pebble counts cannot contradict the labels.

## Exact submitted ImageGen prompts

### Generation

```text
Use case: scientific-educational
Asset type: wide 16:9 Big O City memory-room visual cue for Unique Paths.
Primary request: The worked example is a 3 by 3 grid with right/down moves only, giving 6 routes. In a farmhouse larder, a horizontal row of three answer jars represents the final grid row. Their large labels read 1, 3, 6 from left to right. A translucent row above shows the previous row's counts 1, 2, 3. At the final jar, one stream of three pebbles flows from the left result 3 and another stream of three from the above result 3 into the final 6. This depicts the one-row update dp[col] += dp[col-1] while keeping the previous-row value until used.
Subject: Tya, a fully clothed pink-hoodie character, calmly builds the final answer. Her head/chest is compact and her long grounded legs are about three times taller than the waist-to-crown part. A fully clothed white-haired explorer steadies a crate in the background.
Scene: shallow larder bins along whitewashed wall, warm amber Medium rug with exactly two cream border stripes, small framed garden steps, boarded door at edge.
Style: polished rounded 3D animated educational still, wide eye-level composition, large legible counts.
Exact visible numerals: final-row jar labels 1, 3, 6; translucent previous-row labels 1, 2, 3. No other text or numbers.
Constraints: The only final answer is 6; the path grid is 3 by 3. No diagonal arrows, no extra routes, no wrong jar counts, no captions, logos or watermarks.
```

### Remove contradictory pebble counts

```text
Use case: precise-object-edit
Edit target: the supplied Unique Paths memory-room image.
Change only the contents of the six labeled glass jars. Remove all stationary pebbles from inside every jar, leaving each glass jar empty and transparent, because the printed number plaques alone encode the path counts. Replace the two pebble streams into the bottom-right jar with two thin golden light ribbons, one from the upper jar labeled 3 and one from the lower jar labeled 3, converging on the final jar labeled 6.
Keep every printed number exactly: upper row 1, 2, 3 and lower row 1, 3, 6. Preserve Tya, the white-haired explorer, farmhouse larder, amber rug, framed steps, lighting and camera. Do not add text, numbers, stones, jars or characters.
```

### Bottom-up proportion correction

```text
Use case: precise-object-edit
Edit target: the supplied Unique Paths memory-room image.
Change only Tya, the pink-hoodie character beside the numbered jars. Reduce her head, chest and upper torso to about half their height while keeping her waist, long grounded legs, pink hoodie, bun hairstyle, face, hands and pebble-placing pose recognizable. Her waist-to-shoe legs should look about three times taller than her waist-to-crown upper body, showing bottom-up DP.
Preserve all exact numerical labels: upper row 1, 2, 3; lower row 1, 3, 6. Keep all six jars empty and transparent, the two thin gold arcs converging at 6, the white-haired explorer, farmhouse larder, amber rug, framed steps and lighting. No pebbles, extra numbers, words, jars or people.
```
