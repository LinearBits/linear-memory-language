# Race Car — visual cue replacement

Source example: target = 6, minimum instructions 5: A A A R A.

## Exact submitted ImageGen prompts

### Generation

```text
Create a wide 16:9 original rounded 3D educational memory-room image for Race Car. EXACT target is position 6, minimum 5 instructions A A A R A. Show one horizontal race-track corridor with clear numbered posts in travel order 0, 1, 3, 7, 6. A glowing path moves forward 0→1→3→7, then reverses direction at overshoot 7 and returns to goal 6. Above path, five separate big command tokens read exactly A A A R A; a result plaque shows 5. Gigabyte, a friendly chubby teal lizard with purple back spines and softly glowing green belly, stands near the reversal; Ben, broad kid in navy hoodie with badge, holding a pink-frosted donut, watches. Hard red rug with three cream stripes, whimsical partition-maze, framed garden steps, door. Large clean markings readable at thumbnail size. No extra track posts, commands, target values, invented acceleration marks, captions, logos or watermark.
```

### Position-order correction

```text
Use case: precise-object-edit. Edit the supplied Race Car memory-room image to correct spatial direction. Arrange five race-track position posts from LEFT to RIGHT by position number: 0, 1, 3, 6, 7. The blue forward path goes from 0 through 1 and 3 to OVERSHOOT post 7 on the far right. Then a single amber reverse arrow goes LEFT from 7 back to TARGET post 6 immediately to its left. Keep the five top command tiles exactly A A A R A and the result plaque 5. Keep teal Gigabyte near the overshoot, Ben with donut, Hard red rug with three cream stripes, room. No extra posts, wrong digits, wrong arrows, added commands, text, captions, logos or watermark.
```

### Skip-over correction

```text
Use case: precise-object-edit. Correct ONLY the illuminated route on the supplied Race Car image. Track posts stay left-to-right 0, 1, 3, 6, 7. Blue acceleration path should show an uninterrupted glowing arc JUMPING FROM post 3 OVER post 6 TO post 7 (the third A); post 6 is passed without stopping. At 7, a single amber reverse arrow points LEFT to goal post 6 for final A. Preserve top instructions A A A R A, result 5, Ben with donut, teal Gigabyte, all post digits, room and rug. No additional arrows suggesting a stop at 6 on the way out. No extra numbers, letters, people or logos.
```
