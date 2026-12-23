---
title: "A dip between two tiles: four squares in 128 characters"
ref: 2026-03-08
permalink: /2026/03/08/a-dip-between-two-tiles/
description: "How html and body share one gradient and one shadow, and how two tiles side by side cut a dip in a yellow square: the March 8, 2026 CSS Battle target."
target: /assets/targets/2026-03-08.png
target_url: https://cssbattle.dev/play/paEsy2KXSXJDYzLhsT5Q
colors: ["#ffeaab", "#7d5e8b", "#e38f66"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:radial-gradient(1q,#FFEAAB 7lh,#7D5E8B)64q 19in;margin:270 20-950;box-shadow:0-30vw#E38F66;*{margin:-120 120
---

The March 8 target shows four squares of 120px on purple: one orange square at the top, and a row of three below it. The middle one is light yellow, and two arcs cut a dip in its bottom edge. Ilya Streltsyn gives html and body the same gradient and the same shadow. The shadows draw the orange squares. The gradient draws the purple, the yellow and the dip.

Use **Wide view** to see how far the two boxes go below the canvas, and **Teaching colors** to tell the two shadows apart.

{% include animations/2026-03-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  background:
    radial-gradient(
      1q,                          /* a circle, much smaller than the disc */
      #FFEAAB 7lh,                 /* yellow up to 126px */
      #7D5E8B                      /* then purple, with a sharp edge */
    )
    64q 19in;                      /* moves the tiles: 60px and 1824px */
  margin: 270 20 -950;             /* html: a box of 360 × 980px */
  box-shadow: 0 -30vw #E38F66;     /* an orange copy, 120px higher */
  * {                              /* body, but not html */
    margin: -120 120               /* a box of 120 × 1220px */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. Two very tall boxes

CSS Battle pages have no doctype, so they are in quirks mode. There, margins work without a unit, and html fills the height of the page, minus its margins. `margin:270 20-950` has three values: 270 at the top, 20 on the sides, −950 at the bottom.

- html: 400 − 2 × 20 = 360px wide, and 300 − 270 + 950 = 980px tall. It goes from y = 270 to y = 1250.
- body: in quirks mode, it fills html, minus its own margins. It is 360 − 2 × 120 = 120px wide, and 980 + 2 × 120 = 1220px tall. It goes from y = 150 to y = 1370.

Only the top of each box is in the canvas: 30px of html, and 150px of body.

### 2. One shadow, three orange squares

`30vw` is 30% of 400px, so 120px. `0-30vw#E38F66` is an orange copy of the box, 120px higher, with no blur. A shadow is never painted under its own box. Only the part that sticks out at the top is left.

| | Box | What is left of the shadow |
| --- | --- | --- |
| html | x = 20 to 380, from y = 270 | 360 × 120, from y = 150 to y = 270 |
| body | x = 140 to 260, from y = 150 | 120 × 120, from y = 30 to y = 150 |

The shadow of body is the top square. The shadow of html is a wide rectangle, and body covers its middle. The left square and the right square remain.

### 3. A disc with a sharp edge

The gradient is a circle with a radius of `1q`, a quarter of a millimeter. The purple has no position, so it should be at the end, at `1q`. But the yellow goes up to `7lh`. In my Chrome, a line is 18px tall here, so that is 126px. A color cannot come before the previous one, so the purple is pushed to 126px too. The two colors change at the same place, and the edge is sharp.

The result is a yellow disc 252px wide, with purple all around.

### 4. The same start, two sizes of tile

The gradient has no size, so its tile has the size of the box, and the disc is in the center of the tile. The tile then repeats in all directions.

body sticks out of html by the same amount at the top and at the bottom. So the two boxes have the same center, (200, 760). `64q 19in` moves both discs by 60.5px to the right and 1824px down, to (260.5, 2584). From there, the other discs are one tile apart:

- For html, a tile is 980px tall. Two tiles up, the disc is at y = 2584 − 2 × 980 = 624.
- For body, a tile is 1220px tall. Two tiles up, the disc is at y = 2584 − 2 × 1220 = 144.

### 5. A purple canvas

The background of html goes to the whole canvas, but its tiles are still measured on the box of html. The disc at y = 624 starts at 624 − 126 = 498, below the canvas. The next one up is at y = −356, and it ends at −230, above the canvas. In between, only purple is left.

I scrolled the page to check: the disc is there, below the canvas.

### 6. Two half tiles, one dip

body paints its own background. Its tiles are only 120px wide, less than half of the disc: each tile shows the middle of the disc, cut on both sides.

`64q` moves them by about half a tile. The box of body, from x = 140 to x = 260, then shows the right half of one tile and the left half of the next one. The centers of the two discs are at x = 140.5 and x = 260.5, almost on the two sides of the box.

- At the sides, the yellow goes down to 144 + 126 = 270, the bottom of the orange squares.
- In the middle, 60px from each center, it stops at 144 + √(126² − 60²) = 254.8.

This is the dip. The two arcs meet at (200.5, 254.8). Below them, body paints purple, the same as the canvas, so its box doesn't show.

### 7. The order of painting

The canvas comes first, then the shadow of html, then the shadow of body, then the background of body. This is why the yellow square covers the middle of the wide orange rectangle. Without the background of body, 14,400 pixels change: the whole middle square is orange.

## Golf notes

- The gradient and the shadow are written once for two elements. body only changes `margin`.
- `19in` is not only short. For body, `604px` gives the same place, because 1824 − 1220 = 604. But the code then takes 129 characters, and the disc of the canvas moves up to y = 384. It starts at y = 258, and it shows at the bottom of the canvas: 2,331 pixels change.
- One tile up instead of two would save one character: with `margin:270 20-894` and `6in`, the code takes 127 characters. The yellow shape is the same, but the disc of the canvas is at y = 384 again, and 2,331 pixels change.
- `-950` is what makes html tall. With `margin:270 20` (124 characters), html is 0px tall. The canvas is white, and 91,480 pixels change.
- `64q` makes the dip. With `0 19in` (126 characters), there is a single arc, lowest in the middle, and 911 pixels change. `60px` takes one more character (129), and 30 pixels change.
- `7lh` replaces `126px`. With `126px`, the same picture takes 130 characters.
- `30vw` replaces `120px`. With `120px`, the same picture takes 129 characters.
- `1q` does two jobs: it makes the gradient a circle, and it puts the purple before the yellow, so the purple needs no position. With `circle` and a `0` after the purple, the same picture takes 134 characters. With the `0` alone (127 characters), the disc becomes an ellipse, and 4,752 pixels change.
- A minus sign or a `#` is enough to separate two values. With the spaces of `20 -950` and `0 -30vw #E38F66`, the same picture takes 131 characters.
- The color is inside `box-shadow`. With `;color:E38F66` instead, the same picture takes 134 characters.
- The colors of the gradient need their `#`. Without the one of `#FFEAAB` (127 characters), the whole `background` is dropped: only the orange is left on white, and 76,800 pixels change.
- `*{` inside `*{` reaches body without its name. With `body{`, the same picture takes 131 characters.
- The end of the code closes everything. With `}}</style>`, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 102 pixels are more than 8 levels away from the target. They are all on the curved edge at the bottom of the yellow shape. In the target, this edge is slightly higher. With `125.5px` instead of `7lh` and `60px` instead of `64q`, 69 of them are left. The CSS Battle judge gives the official code a 100% match.
