---
title: "A box 6px wider than the canvas: three discs and two bands in 107 characters"
ref: 2025-07-15
permalink: /2025/07/15/a-box-6px-wider-than-the-canvas/
description: "How one box, its shadow and one tiled gradient draw the three discs and the two bands of the July 15, 2025 CSS Battle target."
target: /assets/targets/2025-07-15.png
target_url: https://cssbattle.dev/play/z2KAKTtg7X5PYRuGJTSn
colors: ["#2f5a76", "#f5bb60"]
player: h_blierzt
chars: 107
score: 744.26
match: 100
code: |
  <stylE>&{margin:30-3;box-shadow:2in 0 0 57q#F5BB60;background:-8%/32%radial-gradient(1q,#F5BB60,5vh,#2F5A76
---

The July 15 target shows three small orange-yellow discs in a row on a petrol blue background. Two bands of the same color run along the top right and the bottom right. H_Bliertz draws everything with html alone. Its shadow makes the two bands, and a gradient that repeats makes the three discs. html is a bit wider than the canvas, so that 32% of its width is almost exactly the gap between two discs.

Use **Wide view** to see the whole shadow and the discs that fall outside the canvas, and **Teaching colors** to tell the shadow from the discs.

{% include animations/2025-07-15.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                                /* html */
  margin: 30-3;                    /* 30px, then -3px: 406 × 240px */
  box-shadow: 2in 0 0 57q#F5BB60;  /* 192px to the right, 53.86px bigger */
  background:
    -8%/32%                        /* position / width of the tile */
    radial-gradient(
      1q,                          /* a circle, 0.945px in radius */
      #F5BB60,
      5vh,                         /* a hint: 15px */
      #2F5A76
```

## How it works

### 1. A box wider than the canvas

`&`, outside any other rule, matches html. `30-3` is read as two numbers, 30 and -3: 30px at the top and at the bottom, -3px on the sides.

- Width: 400 + 2 × 3 = 406px. html goes from x = -3 to x = 403.
- Height: the page has no doctype, so it is in quirks mode, where html fills the height of the window minus its margins. That is 300 − 2 × 30 = 240px, from y = 30 to y = 270.

### 2. A shadow that sticks out

The shadow has the size of html, then two values change it:

- `2in` is 192px. The shadow moves to the right.
- `57q` is the spread, 53.86px. The shadow grows by that much on each side.

Its left edge is at -3 + 192 − 53.86 = 135.14px. It goes from y = -23.86 to y = 323.86, past the top and the bottom of the canvas. On the right, it ends at x = 648.86, far outside.

### 3. html cuts its own shadow

The shadow of a box is never painted under that box. Everything between y = 30 and y = 270 is cut out, and html covers the full width of the canvas. Only two strips are left, above and below html.

This is not the background hiding the shadow. Without any background, the middle of the canvas is white, and the two bands are still in the same place.

| target | x | y | size |
| --- | --- | --- | --- |
| top band | 135 to 400 | 0 to 30 | 265 × 30px |
| bottom band | 135 to 400 | 270 to 300 | 265 × 30px |

### 4. A tile of 32%

In `-8%/32%`, the size comes after the slash. There is only one value, so it is the width: 0.32 × 406 = 129.92px. The height is automatic. A gradient has no height of its own, so the tile takes the one of html, 240px.

`-8%` is the horizontal position. A percentage applies to the room left next to the tile: 406 − 129.92 = 276.08px. The tile moves by -0.08 × 276.08 = -22.09px from the left edge of html, so it starts at x = -25.09. The vertical position is not written, so it is centered, and since the tile is as tall as html, it starts at y = 30.

### 5. A hint that makes a sharp disc

The gradient is a circle with a radius of `1q`, 0.945px, at the center of the tile. The yellow is at the center, and the blue should come at 0.945px.

`5vh`, alone between the two colors, is a color hint: it tells where the middle of the blend is. 5% of 300px is 15px, further than the blue. In a gradient, nothing can come before what is written earlier, so the blue is pushed to 15px too. The hint and the blue are at the same place. There is no room left for a blend: the yellow stays plain up to 15px, then the blue starts at once.

I checked it by writing the two stops in full, `#F5BB60 15px,#2F5A76 15px`: not a single pixel changes.

### 6. Three discs in the canvas

The background of html goes to the whole page, and the tile repeats in both directions. In a row, the centers are 129.92px apart:

| disc | center in the code | center on the target |
| --- | --- | --- |
| 1 | 39.87 | 40 |
| 2 | 169.79 | 170 |
| 3 | 299.71 | 300 |

They are all at y = 150, 30px wide. The next one would be at x = 429.62, outside the canvas. The rows above and below are 240px away, at y = -90 and y = 390: outside too.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The -3 gives the tile its width. With `margin:30 0` (107 characters too), 32% is only 128px, the discs and the bands move, and 720 pixels change.
- With `margin:30` alone (105 characters), html leaves 30px on each side. The shadow shows along the right edge too, and 12,012 pixels change.
- No space before the minus sign. With `30 -3`, the same picture takes 108 characters.
- `2in` is two characters shorter than `192px`: with `192px`, the same picture takes 109 characters.
- The third value of the shadow, the 0 for the blur, has to stay. With `2in 0 57q` (105 characters), 57q becomes the blur, the bands turn blurry and 16,460 pixels change.
- `1q` does two jobs. A single length makes the gradient a circle, and it is so small that the hint always comes after it. With the stops alone, `radial-gradient(#F5BB60 5vh,#2F5A76 0` (106 characters), the shape is an ellipse as stretched as the tile, and 1,986 pixels change. With `circle,` in front, the same picture takes 113 characters.
- Without the hint (103 characters), the discs shrink to a dot, and 2,238 pixels change.
- `5vh` is one character shorter than `15px`: with `15px`, the same picture takes 108 characters.
- A `%` needs no space before the next word. With a pixel width, `/130px radial-gradient(…` takes 110 characters, and 180 pixels change on the edges of the discs.
- The position and the size come before the gradient, so its parenthesis is never closed. With `)-8%/32%` at the end, the same picture takes 108 characters.
- The margins have no unit: quirks mode reads them as pixels. With `30px -3px`, the same picture takes 112 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 285 pixels differ from the target:

- 60 are on the left edge of the two bands, in the column x = 135. The shadow starts at 135.14 instead of 135. With `54px` in place of `57q` (108 characters), these 60 pixels match.
- 225 are on the edges of the discs, 75 on each, less than 1px away from the circle.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 36,584 pixels change. Adding `px` is not enough: html is still 8px high, and 39,246 pixels change. The CSS Battle judge gives the official code a 100% match.
