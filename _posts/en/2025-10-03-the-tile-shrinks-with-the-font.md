---
title: "The tile shrinks with the font: four wide bars and six upright ones in 127 characters"
ref: 2025-10-03
permalink: /2025/10/03/the-tile-shrinks-with-the-font/
description: "How one conic gradient, given to html and to a body with a tiny font, draws the ten bars of the October 3, 2025 CSS Battle target."
target: /assets/targets/2025-10-03.png
target_url: https://cssbattle.dev/play/hZkio3ODFpCZbJfiLe92
colors: ["#23384b", "#f0cd48"]
player: selenit
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:conic-gradient(at 106q 40px,#23384B 75%,#F0CD48 0)19%5ch/60%10lh;*{margin:-35 150;rotate:90deg;font:2%/6px'
---

The October 3 target shows ten yellow bars on a navy background. Six of them stand in a row across the middle. Four wide ones lie above and below, on the left and on the right. Ilya Streltsyn draws them all with one gradient, given to html and to body. body has a tiny font and a quarter turn: on it, the same tile is smaller, and its bars stand up.

Use **Teaching colors** to tell what html paints from what body paints, and **Wide view** to see body before it turns.

{% include animations/2025-10-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, body */
  background:
    conic-gradient(
      at 106q 40px,             /* the center, 100px from the left */
      #23384B 75%,              /* three quarters of the turn */
      #F0CD48 0                 /* the last quarter */
    )
    19% 5ch / 60% 10lh;         /* position / size of the tile */
  * {                           /* body */
    margin: -35 150;            /* 100 × 370px */
    rotate: 90deg;              /* 370 × 100px on the screen */
    font: 2% / 6px'             /* smaller ch and lh, for body only */
```

## How it works

### 1. Two boxes, one gradient

The browser adds html, head and body. head and style are not displayed. So two boxes are left, and `*` gives both of them the same background. The nested `*` matches what is inside html: it only changes body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body, before the turn | 150 to 250 | -35 to 335 | 100 × 370px |
| body, after the turn | 15 to 385 | 100 to 200 | 370 × 100px |

html has a background of its own, so that one goes to the canvas. The one of body stays in its box, on top.

### 2. A quarter makes a rectangle

A conic gradient turns around a point, clockwise from the top. Navy goes from 0 to 75% of the turn. Yellow starts where navy stops: the `0` is smaller than 75%, so the browser moves it up to 75%.

The last quarter of the turn is at the top left of the center. The center is 106q from the left of the tile, or 100.2px, and 40px from the top. So each tile has one yellow rectangle in its top left corner, up to 100px wide and 40px high. All the rest is navy.

### 3. On html: four wide bars

The size and the position of the tile are `60%10lh` and `19%5ch`. On html, in my Chrome:

- the width is 60% of 400px: 240px;
- `10lh` is ten times the line height, 18px: 180px;
- 19% is counted on the room that is left, 400 − 240 = 160px: the tile starts at x = 30.4px;
- `5ch` is five times the width of a 0, 8px: the tile starts at y = 40px.

The tile repeats every 240px to the right and every 180px down. The canvas shows four yellow rectangles of 100 × 40px.

### 4. On body: six bars

The margins of 150px leave 400 − 2 × 150 = 100px. The page has no doctype, so it is in quirks mode, and body fills the height of html minus its margins. They are negative here, so they add up: 300 + 2 × 35 = 370px.

`font:2%/6px'` asks for a font of 2% of 16px, or 0.32px. My Chrome does not go that low: it uses 6px. A 0 is then 3px wide, and a line is 6px high.

| | on html | on body |
| --- | --- | --- |
| `60%` | 240px | 60px |
| `10lh` | 180px | 60px |
| `5ch` | 40px | 15px |

The center of the gradient does not move: it is still 100.2px from the left. But the tile is now only 60px wide. Its whole top is yellow, and the tiles touch: the yellow goes from one side of body to the other. The 19% no longer matters.

From top to bottom, there are 15px of navy, then a yellow bar of 40px every 60px. The sixth bar stops 15px before the bottom: 15 + 6 × 40 + 5 × 20 + 15 = 370px.

### 5. A quarter turn

`rotate:90deg` turns body around its center, which is also the center of the canvas. The bars were 100px wide and 40px high. They are now 40px wide and 100px high.

body also paints navy, between its bars and at both ends. With this navy made transparent, no pixel changes: it only covers the navy of the canvas. body goes from y = 100 to y = 200, and the wide bars stay 20px away.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| wide bars | 30 to 130, 270 to 370 | 40 to 80, 220 to 260 | 100 × 40px |
| upright bars | 30 to 70, then every 60px | 100 to 200 | 40 × 100px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background for two boxes. Without the font on body (114 characters), its tile is 180px high, only two upright bars are left, and 24,000 pixels change.
- `10lh` follows the font. With `180px` (128 characters), body has two bars, and 16,000 pixels change. With `60%`, one character shorter, the tile of body is 222px high, and 19,600 pixels change.
- `5ch` follows the font too. With `19%40px` (128 characters), the upright bars are 25px off, and 25,000 pixels change.
- The 40px of the center must not follow the font. With `5ch` there (126 characters), the upright bars are only 15px wide, and 15,000 pixels change.
- `2%` is one character shorter than `6px`, which gives the same picture in 128 characters.
- The line height has to be there. With `font:2%a` (123 characters), a line of body is 8px high, the tile is 80px high, and 15,500 pixels change.
- `106q` is one character shorter than `100px`, which gives the same picture in 128 characters.
- `#F0CD48 0` uses the 75% that comes before. With `75%` written again, the same picture takes 129 characters.
- Without the -35px, `margin:0 150` (125 characters), body is only 300px long. It has five bars, and 24,000 pixels change.
- The second rule is nested. With `}body{`, the same picture takes 130 characters.
- No space after the `)` or after a `%`. With these three spaces, the same picture takes 130 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 131 characters.
- `font` needs a family after the size. A single `'` opens a string, and the end of the code closes it. With `6px a`, the same picture takes 128 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 320 pixels differ from the target. They are all on the left and right edges of the four wide bars. The tile of html starts at 30.4px, and the target has these edges at x = 30, 130, 270 and 370. With `30px 5ch` in place of `19%5ch` (129 characters), my render is identical to the target.

The page must have no doctype. With one, the margins without a unit are ignored and body has no height: the six upright bars disappear, and 24,000 pixels change. Adding `px` is not enough: body still has no height, and I get that same picture without the six bars. The CSS Battle judge gives the official code a 100% match.
