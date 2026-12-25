---
title: "85 lines, two remainders: six blocks in 74 characters"
ref: 2025-04-01
permalink: /2025/04/01/85-lines-two-remainders/
description: "How one gradient, moved by 85 lines on both html and body, draws the six blocks of the April 1, 2025 CSS Battle target."
target: /assets/targets/2025-04-01.png
target_url: https://cssbattle.dev/play/XvTml39fx0hCsxmeIrGk
colors: ["#51a499", "#eac049"]
player: beo
chars: 74
score: 797.59
match: 100
code: |
  <style>*{background:conic-gradient(#51A499,50%,#EAC049 0)85lh;margin:30-50
---

The April 1 target shows six blocks in two colors, like an uneven checkerboard. The top and bottom rows are yellow then teal. The middle row, three times as high, is teal then yellow. Beo writes a single rule, for html and body: the same gradient, the same margin, the same shift of 85 lines. The two boxes don't have the same width, so the same shift puts opposite colors in the same place.

Use **Wide view** to see the two boxes stick out of the canvas, and **Teaching colors** to tell them apart.

{% include animations/2025-04-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                         /* html and body */
  background:
    conic-gradient(#51A499, 50%, #EAC049 0) /* right half teal, left half yellow */
    85lh;                                   /* moved by 1530px */
  margin: 30 -50                            /* each box is 100px wider than the one around it */
```

## How it works

### 1. Two boxes, the same margin twice

The browser adds html, head and body. The `<style>` tag goes into head, and neither of them is displayed. So `*` only counts for html and body.

`margin:30-50` means 30px at the top and bottom, and -50px on the sides. A negative margin makes the box wider: html is 400 + 2 × 50 = 500px wide. body is inside html and takes the same margins again: 500 + 2 × 50 = 600px.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window and body fills html, minus their margins: 300 − 60 = 240px, then 240 − 60 = 180px.

| | x | y | size |
| --- | --- | --- | --- |
| html | -50 to 450 | 30 to 270 | 500 × 240px |
| body | -100 to 500 | 60 to 240 | 600 × 180px |

### 2. A gradient with no blend

A conic gradient turns around the center of the box, clockwise from the top. Here, it is teal for the first half turn and yellow for the second one. The right half is teal, the left half is yellow.

`50%` stands alone between two commas: it is a hint, the place where the blend is halfway. The last color asks for `0`, but it can't come before the hint, so the browser pushes it to 50% too. No room is left for a blend, and the limit is sharp. `#51A499 50%`, with a space in place of the comma, gives the same picture.

### 3. One shift, two remainders

This is the heart of the solution. `85lh` is 85 times the height of a line. In my Chrome, a line is 18px high, so the gradient moves 1530px to the right.

No size is given, so one tile of the gradient is as large as the box, and it repeats. Moving it by a whole tile changes nothing. Only the remainder counts:

- for html, 1530 = 3 × 500 + 30: the tile moves by 30px;
- for body, 1530 = 2 × 600 + 330: the tile moves by 330px.

| | a tile starts at | its middle | what is around x = 230 |
| --- | --- | --- | --- |
| html | -50 + 30 = -20 | -20 + 250 = 230 | yellow, then teal |
| body | -100 + 330 = 230 | 230 + 300 = 530 | teal, then yellow |

At x = 230, html has the middle of a tile, and body has the edge between two tiles. In the middle, yellow gives way to teal. At the edge, it is the other way round.

The other limits are off the canvas. For html, the closest ones are at x = -20 and x = 480. For body, they are at x = -70 and x = 530.

Without `85lh`, both boxes have their limit at x = 200, with the same colors on each side. body can't be told apart from html, and only two blocks are left.

### 4. The rows come from body

The background of html goes to the whole canvas, but its tiles are still measured from the box of html. That is why they are 500px wide and not 400px.

The tiles repeat from top to bottom too, every 240px. It doesn't show: the limit is a vertical line that crosses the whole tile, so it goes on in the next one. The top and bottom edges of html, at y = 30 and y = 270, can't be seen.

body is painted over html, on its own box only, from y = 60 to y = 240. These are the two edges between the rows. The 30px of html count here all the same: they push body down, and the 30px of body are added to them.

On the target, I measure:

| | y | left block | right block |
| --- | --- | --- | --- |
| top row | 0 to 60 | yellow, 230px | teal, 170px |
| middle row | 60 to 240 | teal, 230px | yellow, 170px |
| bottom row | 240 to 300 | yellow, 230px | teal, 170px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One length does two jobs. With `30px` for html and `330px` for body, in a nested `*{background-position:330px`, the same picture takes 102 characters.
- `30px` alone (74 characters) is right for html, but not for body: its 72,000 pixels change. `330px` alone (75 characters) is right for body, but not for html, and 38,400 pixels change.
- The shift has to leave 30 when divided by 500, and 330 when divided by 600. In pixels, 1530 is the first number that does it, and the next one is 4530. `1530px` gives the same picture in 76 characters.
- I tried every whole number from `1lh` to `99lh`: only 85 gives the same picture. With 84 or 86, the limit moves by 18px on every row, and 5,400 pixels change.
- A single value is enough for the position. The other one is then centered, and here it changes nothing.
- A linear gradient draws the same two halves, but it needs an angle. With `linear-gradient(90deg,#EAC049 50%,#51A499 0)`, the same picture takes 81 characters.
- The margins need both values. With `margin:30` (71 characters), html and body are 340px and 280px wide, and 57,000 pixels change. With `margin:0-50` (73 characters), body covers the whole height, only two blocks are left, and 48,000 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 79 characters.
- `85lh` touches the `)`, and `-50` touches the `30`. A space in either place gives the same picture in 75 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 83 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the edges are the same as on the target: at x = 230, y = 60 and y = 240, to the pixel. The image of the target is a JPEG, so its colors are not exact, and all 120,000 pixels differ a little. If I sort each pixel into teal or yellow, whichever is closer, none of them differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,800 pixels change. Adding `px` is not enough: body no longer fills html, its height is 0, and the middle row is gone. 72,000 pixels change. The CSS Battle judge gives the official code a 100% match.
