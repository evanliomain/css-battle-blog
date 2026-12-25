---
title: "The second comma belongs to the fallback: four squares and three bars in 117 characters"
ref: 2025-04-07
permalink: /2025/04/07/the-second-comma-belongs-to-the-fallback/
description: "How one conic gradient on html and body, and a variable that holds a height and a color, draw the four squares and three bars of the April 7, 2025 CSS Battle target."
target: /assets/targets/2025-04-07.png
target_url: https://cssbattle.dev/play/Bgmy61ozMHMMmQrOu6Aq
colors: ["#fcebeb", "#8e2c88"]
player: underdude
chars: 117
score: 731.15
match: 100
code: |
  <style>*{background:conic-gradient(at 6vw var(--a,6vw,#fcebeb)75%,#8e2c88 0)9em 9lh/93q;*{--a:9ch,#0000;margin:-48 44
---

The April 7 target shows seven purple shapes in a row, on a very pale pink background. Small squares and tall bars take turns, and they all stand on the same line. Janne Ala-Äijälä paints them with a single conic gradient, given to html and to body. html makes the four squares, body makes the three bars. One variable changes both the height of the shapes and the first color of the gradient.

Use **Teaching colors** to tell html from body, and **Wide view** to see the box of body, which is taller than the canvas.

{% include animations/2025-04-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                           /* html, then body */
  background:
    conic-gradient(
      at 6vw                  /* center: 24px from the left */
      var(--a, 6vw, #fcebeb)  /* html: 24px from the top, then pale pink */
      75%,                    /* up to three quarters of the turn */
      #8e2c88 0               /* the last quarter: the top left corner */
    )
    9em 9lh / 93q;            /* at (144, 162), tiles 87.87px wide */
  * {                         /* body */
    --a: 9ch, #0000;          /* 72px from the top, then transparent */
    margin: -48 44            /* 44px to the right, 48px up */
```

## How it works

### 1. A gradient that paints one corner

A conic gradient turns around a center. It starts at the top and goes clockwise. Here, the first color goes from 0 to 75%, and purple takes the rest. The `0` of the purple is before 75%, so it counts as 75%: the edge is sharp.

The last quarter of the turn is everything above the center and to its left. With a center close to the top left corner, it is a small rectangle in that corner. Its width is 6vw, 6% of the 400px of the canvas: 24px. Its height is the vertical position of the center.

### 2. Two values in one variable

Every box matches the first `*`. The nested `*` only matches what is inside another element: body, but not html. It also matches head and style, but they are not displayed.

In `var(--a,6vw,#fcebeb)`, only the first comma is a separator. Everything after it is the fallback, the second comma included: `6vw,#fcebeb`. On html, `--a` is not set, so the fallback is used. On body, `--a` is `9ch,#0000`. This is what my Chrome computes:

| | gradient | purple corner |
| --- | --- | --- |
| html | `at 6vw 6vw, #fcebeb 75%, #8e2c88 0` | 24 × 24px |
| body | `at 6vw 9ch, #0000 75%, #8e2c88 0` | 24 × 72px |

`9ch` is nine times the width of a 0. In my Chrome, that is 72px. So the variable holds the end of the center, a comma, and the first color. The `75%` that follows is shared.

`#0000` is transparent. body is painted over html, so the squares of html have to show through it.

### 3. Tiles of 87.87px

After the slash, `93q` is the width of the tile: 93 quarters of a millimeter, or 87.87px. The height is not given. A gradient has no height of its own, so the tile takes that of the box: 300px for html, 396px for body.

`9em 9lh` is the position of the first tile. In my Chrome, `9em` is 144px, and `9lh`, nine lines of 18px, is 162px. The background then repeats in both directions.

For html, a corner lands every 87.87px, at y = 162. The next rows are at y = -138 and y = 462, out of the canvas. On the row, the corners at -31.75 and 407.62 are out of the canvas too. Four squares are left.

### 4. The margins move the bars

html has no margin, so its box is the canvas. It is the root of the page, and its background goes to the whole canvas.

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its own margins. The ones at the top and at the bottom are negative, so they add up: 300 + 2 × 48 = 396px. On the sides, 400 − 2 × 44 = 312px. The box of body goes from x = 44 to 356, and from y = -48 to 348.

The position of its background counts from that box:

- 44 + 144 = 188px from the left: 44px after a square, half of the gap between two squares;
- -48 + 162 = 114px from the top: 48px above the squares.

A bar is 48px higher than a square: 72 − 24. So both end on the same line: 162 + 24 = 186, and 114 + 72 = 186.

The background of body stays in its box. The bars before and after the three others would go from 12.25 to 36.25 and from 363.75 to 387.75. That is outside the box, so they are not painted.

### 5. Almost 88px

On the target, the squares are exactly 88px apart, and so are the bars. With 87.87px, each tile drifts by 0.126px. The first tile, the one at 144 or 188, is in the right place:

| | target, left edge | computed | drift |
| --- | --- | --- | --- |
| squares | 56, 144, 232, 320 | 56.13, 144, 231.87, 319.75 | +0.13, 0, -0.13, -0.25 |
| bars | 100, 188, 276 | 100.13, 188, 275.87 | +0.13, 0, -0.13 |

All the squares go from y = 162 to 186, and all the bars from y = 114 to 186.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient is written for two boxes. With a second one on body, in a `background-image`, the same picture takes 159 characters.
- One variable carries two values. With one variable for the height and one for the color, the same picture takes 130 characters.
- The color has to change too. With `--a:9ch` alone (111 characters), the gradient of body has no first color left and is not valid. body paints nothing, and 5,328 pixels change: the three bars.
- Without `--a` on body (103 characters), body is a copy of html, moved and opaque. It hides the four squares and shows three others, and 5,928 pixels change.
- `#0000` is 6 characters shorter than `transparent`. With `#fcebeb` in its place (119 characters), body hides the squares, and 2,376 pixels change.
- `93q` is one character shorter than `88px` or `22vw`. With either of them, the code takes 118 characters.
- `6vw` and `9ch` are one character shorter than `24px` and `72px`. `9em` and `9lh` are two characters shorter than `144px` and `162px`. Each swap gives the same picture.
- The `0` after the purple replaces a second `75%`. With `75%`, the same picture takes 119 characters. With nothing (115 characters), the pink fades into the purple, and 7,624 pixels change.
- The -48px put the shapes on the same line. With `margin:0 44` (115 characters), the bars hang from the top of the squares, and 7,104 pixels change.
- The 44px put the bars between the squares. With `margin:-48 0` (116 characters), four bars cover the squares, and 10,248 pixels change.
- Without a tile width (113 characters), only one square and one bar are left, and 5,496 pixels change.
- The rules are nested. With `* *{` written after the first rule, the same picture takes 119 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 121 characters.
- No space after the closing brackets, in `)75%` and `)9em`. With a space, each one gives the same picture in 118 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 528 pixels differ from the target. They are all in 1px columns, on the left or right edges of the seven shapes. The tops and the bottoms are identical. The width of the tile is the cause: with `88px` in place of `93q`, no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored and html is only 8px high. The tiles are 8px high too: the squares become four stripes from top to bottom, and 32,652 pixels change. Adding `px` is not enough: html has no height left, and the whole canvas is white. The CSS Battle judge gives the official code a 100% match.
