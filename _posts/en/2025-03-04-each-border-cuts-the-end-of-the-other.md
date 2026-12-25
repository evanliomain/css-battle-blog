---
title: "Each border cuts the end of the other: a bow tie in 113 characters"
ref: 2025-03-04
permalink: /2025/03/04/each-border-cuts-the-end-of-the-other/
description: "How see-through side borders, two pale borders on html and an unclosed circle() on body draw the green bow tie of the March 4, 2025 CSS Battle target."
target: /assets/targets/2025-03-04.png
target_url: https://cssbattle.dev/play/qYCZPHqcpqQMeoSqhCfR
colors: ["#4a9a86", "#ebf6f0"]
player: eguiluz
chars: 113
score: 736.25
match: 100
code: |
  <style>*{background:#4a9a86}&{border:82Q solid#0000;border-block:25vw solid#ebf6f0;*{margin:-34;clip-path:circle(
---

The March 4 target shows a green bow tie on a very pale green background. Two triangles come from the left and right edges of the canvas, a horizontal band joins them, and a disc sits in the middle, a little taller than the band. David Eguiluz draws the background instead: everything starts green, and the pale parts are the top and bottom borders of html. The side borders are transparent. In each corner, the two borders share the room along a slanted line, and these lines are the slanted sides of the bow tie. body, cut into a circle, makes the disc.

Use **Teaching colors** to see the transparent borders and body, which is green on green.

{% include animations/2025-03-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* { background: #4a9a86 }             /* html (so the canvas) and body */
& {                                   /* html */
  border: 82Q solid#0000;             /* four transparent borders, 77px */
  border-block: 25vw solid#ebf6f0;    /* top and bottom: 100px, pale */
  * {                                 /* body */
    margin: -34;                      /* 34px bigger on each side */
    clip-path: circle(                /* the biggest centered disc that fits */
```

## How it works

### 1. Two boxes, all green

The code is a single style tag. The browser adds html, head and body, and puts the tag in head. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` gives both of them the green background. The one of html goes to the whole canvas.

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, where html fills the height of the window. Its borders are included: html stays at 400 × 300px, whatever their thickness.

### 2. Transparent borders on the sides

A `Q` is a quarter of a millimeter, or 0.945px. `82Q` is 77.48px, and Chrome rounds a border down to a whole pixel: 77px.

`#0000` is a transparent black. The green of the canvas shows through. These borders can't be seen, but they take up room: 400 − 2 × 77 = 246px are left between them.

### 3. Pale borders at the top and at the bottom

`border-block` replaces the top and bottom borders. `25vw` is 25% of the 400px of the canvas: 100px. In the middle, 300 − 2 × 100 = 100px are left. This is the band, from y = 100 to y = 200.

### 4. The corners make the slants

In a corner of the box, two borders meet. Each one stops on the line that goes from the outer corner to the inner corner. With two borders of the same thickness, this line is at 45°. Here one is 100px thick and the other 77px, so the line at the top left goes from (0, 0) to (77, 100).

The pale border is on one side of this line. The transparent border is on the other side, so it stays green. The same thing happens in the four corners: the two pale borders become trapezoids, and the sides of the canvas become the triangles of the bow tie.

### 5. body sticks out of html

The nested `*` matches everything inside html. Of all that, only body is displayed. In quirks mode, body fills the height of html, minus its own margins. Here they are negative, so they add up:

- width: 246 + 2 × 34 = 314px;
- height: 100 + 2 × 34 = 168px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| inside of its borders | 77 to 323 | 100 to 200 | 246 × 100px |
| body | 43 to 357 | 66 to 234 | 314 × 168px |

### 6. A circle with nothing in it

The code stops on `circle(`. When the code ends, the browser closes everything that is still open, so this is `circle()`. Without a radius, the circle goes from the center to the closest side of the box. The closest sides of body are the top and the bottom, 168 ÷ 2 = 84px away. The disc has a radius of 84px, and its center is the center of the canvas, (200, 150).

### 7. The disc covers the pale borders

body is painted after html, borders included. The disc has the green of the canvas, so inside the band it can't be seen. It only shows where it covers the pale borders: it goes 34px above the band and 34px below.

On the target, I measure:

| | |
| --- | --- |
| band | y from 100 to 200 |
| disc | y from 66 to 234, radius 84px |
| slanted sides | from the corners of the canvas to the band, which they reach 77 to 78px away from the sides |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `border` for the four sides, then `border-block` for two of them. With `border-inline` and `border-block`, the same picture takes 120 characters. Starting with the pale border, `border:25vw solid#ebf6f0;border-inline:82Q solid#0000`, it takes 114.
- `border-block` has to come second. Placed first (113 characters too), it is replaced by the transparent borders, all the pale green is gone, and 59,123 pixels change.
- The transparent borders are needed for the slants. Without them (91 characters), the pale borders are two full rectangles, and 15,757 pixels change.
- The two thicknesses are needed too. With 100px everywhere and only the color changed, `border:25vw solid#0000;border-block-color:#ebf6f0` (110 characters), the slants are at 45°, and 5,116 pixels change.
- `#0000` lets the green of the canvas through. With `#4a9a86` for the side borders, the code takes 115 characters.
- `*` gives the green to html and to body at once. With the background on `&` only (111 characters), body is transparent, the disc is gone, and 6,791 pixels change.
- `circle(` needs no radius: body already has the right height. With `circle(84px`, the same picture takes 117 characters.
- With `border-radius:50%` instead (113 characters too), body is an ellipse of 314 × 168px, and 6,505 pixels change. body has to be a square then: with `margin:-34 39`, the same picture takes 116 characters. `clip-path` only needs one margin.
- Without the margin (102 characters), body keeps the 8px margin of the browser. The disc has a radius of 42px, it stays inside the band, and 7,067 pixels change.
- The second `*` is nested, so it doesn't match html. With `}*{` (113 characters too), html is moved and cut into a circle as well, and 44,945 pixels change. With `}*>*{`, the same picture takes 115 characters.
- `82Q` is one character shorter than `77px`, and `25vw` one shorter than `100px`. Each of these gives the same picture in 114 characters.
- The margin has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 115 characters.
- No space before the `#` of the borders. With one of them, the same picture takes 114 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,232 pixels differ from the target, 905 of them by more than 3 levels out of 255. All of them are on the edge of the disc or on the slanted sides, less than 1px away. The colors and the horizontal edges of the band are the same.

The page must have no doctype. With one, the margin without a unit is ignored, html no longer fills the height, and 63,139 pixels change. Adding `px` is not enough: body has a height of 0, and 65,102 pixels change. With `height:168px` on body as well, the same picture comes back. The CSS Battle judge gives the official code a 100% match.
