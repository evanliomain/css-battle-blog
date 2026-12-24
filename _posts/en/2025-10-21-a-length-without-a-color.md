---
title: "A length without a color: four half discs in 100 characters"
ref: 2025-10-21
permalink: /2025/10/21/a-length-without-a-color/
description: "How one tiled gradient, shared by html and a body turned around, draws the four half discs of the October 21, 2025 CSS Battle target."
target: /assets/targets/2025-10-21.png
target_url: https://cssbattle.dev/play/JbFsn74UUaRTxB4KiRIN
colors: ["#4763b1", "#7dddeb"]
player: ludvig
chars: 100
score: 754.22
match: 100
code: |
  <STYLE>*{*{margin:0-50%0 200;scale:-1}background:10px/25%radial-gradient(1q at 0,#4763B1,5lh,#7DDDEB
---

The October 21 target shows four indigo half discs in a row on a light blue background. The two on the left bulge to the right, the two on the right bulge to the left, and the two in the middle touch. Ludvig gives the same tiled gradient to html and to body, then turns body around. In that gradient, a length stands alone between the two colors: it sets the size of the discs.

Use **Wide view** to see the half of body that goes past the canvas, and **Teaching colors** to tell the half discs of html from those of body.

{% include animations/2025-10-21.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                           /* html, and everything inside it */
  * {                         /* body, not html */
    margin: 0-50%0 200;       /* from x = 200 to x = 600 */
    scale: -1                 /* turned around its center */
  }
  background:
    10px/25%                  /* tiles of 100 × 300px, from x = 10 */
    radial-gradient(
      1q at 0,                /* tiny circle, center on the left edge */
      #4763B1,
      5lh,                    /* 90px in my Chrome, with no color */
      #7DDDEB
```

## How it works

### 1. Two boxes, one background

There is no tag for the content, so two boxes are left: html and body. `*` matches both. The `*` nested inside it only matches elements that have a parent, so not html. Both boxes get the background. Only body gets the margin and the scale.

The page has no doctype, so it is in quirks mode: html fills the 400 × 300px of the canvas, and body fills the height of html.

### 2. `10px/25%`: a position and a size

Before the slash comes the position, after it the size. Each has only one value, for the horizontal axis:

- the position is 10px from the left, and the vertical one falls back to the center;
- the width is 25% of the box, so 0.25 × 400 = 100px. The height is automatic, and a gradient then takes the full height of the box: 300px.

The background repeats, so there is a new tile every 100px: at x = 10, 110, 210 and 310. A tile is as high as the box, so there is only one row.

### 3. `1q at 0`: a center on the edge

The gradient is a circle with a radius of 1q, a quarter of a millimeter, so 0.945px. `at 0` puts its center on the left edge of the tile. The vertical position is missing again, so it is the middle: y = 150.

The tile cuts the circle along its left edge. Only the right half can show.

### 4. `5lh`: a length without a color

`5lh` is five times the height of a line. In my Chrome, a line is 18px high here, so 5lh is 90px.

A length alone between two colors is a color hint. It says where the blend reaches its halfway point. With a radius of 200px in place of `1q`, that is what I see: a soft gradient, with the average of the two colors 90px from the center.

Here, the circle stops at 0.945px, well before the hint. A gradient never goes backwards, so the light blue is pushed out to 90px too. The halfway point is then at the very end of the blend. The indigo stays plain for 90px, then the light blue starts at once. The result is a half disc, 90px wide and 180px high.

Without the hint, there is no disc left: only 8 pixels are not light blue.

### 5. body moves right and turns around

The left margin is 200px. The right margin is -50% of the width of html, so -200px. The width of body is 400 − 200 + 200 = 400px, the same as html. Its tiles are 100px wide too.

body goes from x = 200 to x = 600, and its center is at x = 400. `scale:-1` flips it in both directions around that center. The box lands on itself, but its half discs now bulge to the left. The flip from top to bottom does not show, because the picture of body is the same in both directions.

### 6. Two half discs out of four

Each box has four half discs:

| | x of the half discs | visible |
| --- | --- | --- |
| html | 10 to 100, 110 to 200 | yes |
| html | 210 to 300, 310 to 400 | no, body covers them |
| body | 200 to 290, 300 to 390 | yes |
| body | 400 to 490, 500 to 590 | no, off canvas |

The light blue of body is opaque, so nothing of html shows under it. The second half disc of html ends at x = 200, and the first of body starts there: they touch.

On the target, all four go from y = 60 to y = 240, and I measure the same x positions as in the table.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `1q` is there because the circle must be smaller than `5lh`. With `circle` (104 characters), the blend is soft and 119,992 pixels change. To get the discs back with `circle`, I need `#4763B1 5lh,#7DDDEB 0`, and the same picture takes 106 characters.
- With `5lh` as the size of the circle, `5lh at 0,#4763B1 100%,#7DDDEB`, the same picture takes 102 characters.
- `5lh` is one character shorter than `90px`: the same picture takes 101 characters with it.
- `at 0` has a single value. With `at 0 0` (102 characters), the center goes to the corner of the tile, and 68,248 pixels change. Without `at 0` (95 characters), the discs are whole and overlap, and 20,176 pixels change.
- Without the 10px, `0/25%` (97 characters), all the half discs move by 10px, those of html to the left and those of body to the right. 14,384 pixels change.
- `scale:-1` flips both axes, but one is enough here. `scale:-1 1` gives the same picture in 102 characters, and `rotate:180deg` in 105.
- Without `scale:-1` (91 characters), the four half discs all bulge to the right, and 9,200 pixels change.
- `-50%` keeps body 400px wide. With `margin:0 0 0 200` (99 characters), body is 200px wide, its tiles are 50px wide and the discs overlap: 8,600 pixels change. With a fixed tile width, `75pt`, that margin works, but the same picture takes 101 characters.
- `%` lets the next value follow without a space, in `0-50%0` and in `25%radial-gradient`. A minus sign needs no space before it either. With the spaces, the same picture takes 103 characters.
- The background comes last, after the nested rule, so its parenthesis and its brace stay open. With the background first, it needs `);` and the same picture takes 101 characters.
- Nesting is short too. With `* *{…}` and `*{…}` side by side, the same picture takes 102 characters.
- The left margin has no unit: quirks mode reads it as pixels. With `200px`, the same picture takes 102 characters.
- Nothing is closed at the end. With `)}</STYLE>` added, the same picture takes 110 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 602 pixels differ from the target. All of them are on the round edges, less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, 59,328 pixels change. Adding `px` to the margin is not enough: html then has no height, and the whole page is white. The CSS Battle judge gives the official code a 100% match.
