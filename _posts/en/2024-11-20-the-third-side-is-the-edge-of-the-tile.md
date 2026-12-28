---
title: "The third side is the edge of the tile: a square with a folded corner in 111 characters"
ref: 2024-11-20
permalink: /2024/11/20/the-third-side-is-the-edge-of-the-tile/
description: "How one conic gradient in body, moved down by half its height, draws the green sheet and the folded corner of the November 20, 2024 CSS Battle target."
target: /assets/targets/2024-11-20.png
target_url: https://cssbattle.dev/play/stIYm7ptRtZ4ND5kWPpl
colors: ["#fade8b", "#3f7331", "#61a74e"]
player: selenit
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:#FADE8B;margin:25 50;*{background:conic-gradient(#3F7331 12.5%,#0000 0 25%,#61A74E 0)0 25vw
---

The November 20 target shows a green square on a pale yellow background. Its bottom right corner is folded: a dark green triangle, then nothing. Ilya Streltsyn draws the whole sheet with one conic gradient in body. The gradient only makes two sides of the triangle. It is then moved down by half its height, and the edge of its tile makes the third side.

Use **Teaching colors** to tell the two copies of the gradient apart, and **Wide view** to see the parts that stick out of body.

{% include animations/2024-11-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  background: #FADE8B;      /* the canvas */
  margin: 25 50;            /* twice: body is 200 × 200px */
  * {                       /* body */
    background:
      conic-gradient(
        #3F7331 12.5%,      /* dark green for 45° */
        #0000 0 25%,        /* transparent up to 90° */
        #61A74E 0)          /* light green for the rest */
      0 25vw                /* 100px down */
```

## How it works

### 1. The same margins, twice

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it. The first `*` matches both. Each one gets margins of 25px at the top and bottom, and 50px on the sides.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window and body fills html, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 50 to 350 | 25 to 275 | 300 × 250px |
| body | 100 to 300 | 50 to 250 | 200 × 200px |

body has the place and the size of the sheet. On the target, the light green goes from x = 100 to x = 300, and from y = 50 to y = 250.

The nested `*` matches what is inside html, so body. It only replaces the background: body keeps its margins. The yellow of html goes to the whole canvas.

### 2. One turn of colors

A conic gradient turns around the center of its image, clockwise, starting from the top. The percentages are parts of a turn:

| color | from | to |
| --- | --- | --- |
| dark green | 0 | 45° |
| transparent | 45° | 90° |
| light green | 90° | 360° |

The image is as big as body, 200 × 200px. Without the `0 25vw`, its center is at (200, 150), and the first two colors share the top right quarter. At 45°, the line between them goes right to the corner of the square. The dark part is a triangle with its corners at (200, 150), (200, 50) and (300, 50).

This triangle already has the shape and the size of the one on the target. But it is 100px too high.

### 3. Why turning is not enough

`from 90deg` would turn the gradient, and put the first two colors in the bottom right quarter. I tried it, without the position: 5,000 pixels change. The line between the two colors always starts from the center, so it goes from (200, 150) to (300, 250). On the target, the diagonal goes the other way, from (300, 150) to (200, 250). It cuts the corner off and never touches the center of the sheet.

### 4. Down by half a tile

`0 25vw` is the position of the background: 0 to the right, and 25% of the 400px of the canvas downwards, so 100px. That is half the height of the image. The center of the gradient is now at (200, 250), on the bottom edge of body.

The triangle moves with it. Its corners are now at (200, 250), (200, 150) and (300, 150), as on the target.

### 5. The copy above fills the top

A background repeats by default. The moved tile goes from y = 150 to y = 350, and body only shows its upper half. Above it, another copy goes from y = -50 to y = 150, and body only shows its lower half. The lower half of the gradient, from 90° to 270°, is all light green. It fills the top of the sheet, 200 × 100px.

The edge between the two tiles is at y = 150. On the left, it does not show: light green meets light green. On the right, it is the top side of the dark triangle. Its three sides come from three places:

- the left side is the start of the gradient, at 0;
- the diagonal is the stop at 12.5%;
- the top side is the edge of the tile.

I can put the center in the same place without moving the tile, with `at bottom` in the gradient and no position. The dark green is then no longer stopped at y = 150. It goes on up to the top of body, and 10,000 pixels change.

### 6. The corner is not painted

The transparent part is the other half of the bottom right quarter. What shows there is the yellow of html. The corner looks cut off, but body is still a full square.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `margin:25 50` serves both boxes. With the margins on body only, `&{background:#FADE8B;*{margin:50 100;`, the same picture takes 112 characters.
- The two backgrounds need two rules. With everything in a single `*` (97 characters), html gets the gradient too and paints it on the whole canvas: 68,150 pixels change.
- The second rule is nested. Written after the first one, `}* *{`, the same picture takes 113 characters.
- `#0000` is transparent black. With the yellow written a second time in its place, the same picture takes 113 characters.
- A `0` after a color puts it right where the one before ends, because a stop can never go back. With `12.5%` and `25%` written again, the same picture takes 117 characters.
- Without the `0` of `#0000` (109 characters), the dark green fades out little by little in the corner, and 4,950 pixels change. Without the `0` of the light green (109 characters), it is the light green that comes little by little, and 29,923 pixels change.
- `25%` is two characters shorter than `90deg`, which gives the same picture in 113 characters. `12.5%` is as long as `45deg`.
- The decimal of `12.5%` matters. With `12%` (109 characters), 357 pixels change, and 257 with `13%` (109 characters).
- `25vw` is one character shorter than `100px`, which gives the same picture in 112 characters.
- The position can't be `0 50%` (110 characters). The image is as big as body, so a percentage moves nothing: 20,000 pixels change.
- No space between the `)` and the position. With it, the same picture takes 112 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 121 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 100 pixels differ from the target, one per row of the triangle. They are all on the diagonal, and their centers are exactly on the line. My Chrome paints them dark green, and on the target they are yellow. With `12.49%` in place of `12.5%`, no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored and body has no height: the sheet disappears, and 35,050 pixels change. Adding `px` is not enough: body still has no height, and the same 35,050 pixels change. The CSS Battle judge gives the official code a 100% match.
