---
title: "9% of 9%: a square with nine holes in 93 characters"
ref: 2025-01-13
permalink: /2025/01/13/9-percent-of-9-percent/
description: "How one rule, applied to html and then to body with a font of 9% each time, draws the blue background and the square with nine holes of the January 13, 2025 CSS Battle target."
target: /assets/targets/2025-01-13.png
target_url: https://cssbattle.dev/play/T2KQerrE4TWYy3XN24xH
colors: ["#587795", "#e8ad6d"]
player: jrojko
chars: 93
score: 764.86
match: 100
code: |
  <style>*{margin:35 60;background:radial-gradient(#587795 78em,#E8AD6D 0)50%/63q 60px;font:9%°
---

The January 13 target shows a pale orange square in the middle of a gray-blue background. Nine round holes, in three rows of three, let the background color through. Juraj Rojko writes a single rule, for html and body. Its font size is 9%, and body takes 9% of the 9% of html. The same gradient then gives a plain blue on html, and nine small discs on body.

Use **Teaching colors** to tell the blue of html from the blue of body.

{% include animations/2025-01-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  margin: 35 60;           /* html: 280 × 230px, body: 160 × 160px */
  background:
    radial-gradient(
      #587795 78em,        /* blue up to 112px on html, 10px on body */
      #E8AD6D 0            /* then orange, at once */
    )
    50%                    /* one tile in the center */
    / 63q 60px;            /* a tile: 59.5 × 60px */
  font: 9% °               /* 1.44px on html, 0.13px on body */
```

## How it works

### 1. The same margin twice

The browser adds html, head and body. The `<style>` tag goes into head, and neither of them is displayed. `*` matches all the elements, so two boxes are left: html, and body inside it. They get exactly the same declarations.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels. html fills the height of the window, minus its margins, and body fills html in the same way. The margin of 35px counts twice at the top and twice at the bottom, and the one of 60px twice on each side:

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 340 | 35 to 265 | 280 × 230px |
| body | 120 to 280 | 70 to 230 | 160 × 160px |

The canvas is 100px wider than it is high. The margins take 4 × 60 = 240px from the width and 4 × 35 = 140px from the height, which is 100px less. So body is a square.

### 2. 9% of 9%

A font size in percent is measured on the font of the parent. The rule is the same for both boxes, but they don't start from the same size:

| | font size | `78em` |
| --- | --- | --- |
| html | 9% of 16 = 1.44px | 112.3px |
| body | 9% of 1.44 = 0.13px | 10.1px |

These sizes are tiny, but there is no text to read. For both boxes, my Chrome reports a font size of 6px, its minimum. The em still follows the real size: in the computed gradient, I read 112.32px on html and 10.1088px on body.

`font` also needs a font name. Here, it is `°`, the degree sign. No font has to exist under that name: the declaration only has to be valid.

### 3. One gradient, two pictures

`#587795 78em` is blue from the center up to 78em. The `0` of the orange is before that, and a color can't come before the previous one. So the orange starts at 78em too, and the edge is sharp.

A tile is 63q wide. 1q is a quarter of a millimeter, or 0.945px, which makes 59.5px. It is 60px high. Its corners are 42px away from its center.

- On html, the blue goes up to 112px. It fills the tile, corners included, and the orange never shows.
- On body, the blue stops at 10px. It leaves a small disc in the middle of an orange tile.

A radial gradient is an ellipse by default, with the proportions of its tile. This tile is nearly square, so the ellipse is nearly a circle.

### 4. A blue canvas

The background of html goes to the whole canvas, beyond its box. It is made of many tiles, but they are all plain blue. With the rule on html alone, all 120,000 pixels of my render are `#587795`: there is no seam between the tiles.

So the holes are not real holes. They are blue discs, painted in the same color as the canvas.

### 5. Nine tiles, only one whole

`50%` centers one tile across body. The second value is missing, and it is then centered as well. This tile goes from x = 170.2 to x = 229.8, and from y = 120 to y = 180.

There are 50.2px left on each side of it, and 50px above and below. This is not enough for another tile, but the background repeats anyway, and body cuts the tiles that stick out. Their centers are inside, 20px away from the edge of body. The discs have a radius of 10px, so they stay whole.

This is what I measure:

| | target | my render |
| --- | --- | --- |
| square, x | 120 to 280 | 120 to 280 |
| square, y | 70 to 230 | 70 to 230 |
| centers of the discs, x | about 140, 200, 260 | 140.5, 200, 259.5 |
| centers of the discs, y | about 90, 150, 210 | 90, 150, 210 |
| radius of the discs | 10px | 10.1px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule does everything. With the blue on both boxes and a nested rule for the gradient of body, `*{margin:35 60;background:#587795;*{background:radial-gradient(#587795 10px,…`, the font is not needed anymore, but the code takes 105 characters. 288 pixels change, all on the edges of the discs.
- With `10px` in place of `78em` (93 characters too), both boxes get the small discs. The whole canvas is orange with blue dots, and 87,202 pixels change.
- The percent is what makes the two sizes. With a fixed size, `font:1q °` (94 characters), both boxes have the same em. The discs fill all the tiles, everything is blue, and 22,852 pixels change.
- The 9% has to be small, and the 78em big. `9em` with `font:26%°` (93 characters too) gives body discs of nearly the same size, but only 37px on html. The corners of its tiles stay orange, small diamonds appear on the canvas, and 3,036 pixels change.
- The percent could be on body only: `7em` and a nested rule, `*{font:9%°`. The same picture takes 94 characters.
- The name `°` counts as one character. A letter or an opening quote gives the same picture, in 93 characters too. Without a name (92 characters), the declaration is not valid: everything is blue, and 22,852 pixels change.
- The `%` ends the number, so the name can touch it. With a space, `9% °`, the same picture takes 94 characters. With `font-size:9%`, it takes 97.
- `63q` is one character shorter than `60px`. With `60px 60px` (94 characters), 408 pixels change, all on the edges of the discs.
- With `60px` alone as the size (89 characters), the tile takes the height of body. The nine discs become three tall ellipses in a row, and 3,752 pixels change.
- `50%` covers both directions. With `0` in its place (91 characters), the discs stay at the same height but move 9px to the right, and 3,612 pixels change.
- The `0` after the orange makes the sharp edge. Without it (91 characters), the discs are blurred, and 22,852 pixels change.
- The margins have no unit. With `px`, the same picture takes 97 characters.
- No space after the `)` of the gradient. With it, the same picture takes 94 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 102 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 516 pixels differ from the target. All of them are on the edges of the nine discs, about 1px away from the circles at most. The edges of the square are identical.

The page must have no doctype. With one, the margins without a unit are ignored, the square disappears, and 22,852 pixels change. Adding `px` is not enough: body is empty, it no longer fills the height, and the canvas stays all blue. The CSS Battle judge gives the official code a 100% match.
