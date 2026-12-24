---
title: "The gap of the border draws the frame: a dome on a U in 120 characters"
ref: 2025-05-12
permalink: /2025/05/12/the-gap-of-the-border-draws-the-frame/
description: "How one gradient on html and body, and a double border in the color of the canvas, draw the dome, the U and the bar of the May 12, 2025 CSS Battle target."
target: /assets/targets/2025-05-12.png
target_url: https://cssbattle.dev/play/segN2y7Cmpmhoes3iWgY
colors: ["#30383f", "#ed6a9d"]
player: selenit
chars: 120
score: 727.45
match: 100
code: |
  <style>*{margin:50-5-30;background:radial-gradient(1q,#30383F,95q,#ED6A9D)0-95q;*{border:double 45vw#ED6A9D;border-top:0
---

The May 12 target shows a dark gray dome on a bright pink background. It sits on a large U-shaped frame, and a vertical bar goes down from its middle. Ilya Streltsyn gives the same background to html and to body: on html it draws the dome, on body it is plain gray. A pink `double` border then covers most of body. Its gap leaves the U, and its inside leaves the bar.

Use **Teaching colors** to tell the two boxes and the two lines of the border apart, and **Wide view** to see where the boxes end.

{% include animations/2025-05-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 50-5-30;              /* 50px, -5px on the sides, -30px */
  background:
    radial-gradient(
      1q,                       /* a circle */
      #30383F, 95q,             /* gray up to 95q (89.76px) */
      #ED6A9D                   /* then pink, with no fade */
    ) 0-95q;                    /* moved up by one radius */
  * {                           /* body only */
    border: double 45vw#ED6A9D; /* 180px: a line, a gap, a line */
    border-top: 0               /* open at the top */
```

## How it works

### 1. One margin, two boxes

There is no element in the code, only the html and body that the browser adds. `*` gives them the same margins: 50px at the top, -5px on the sides, -30px at the bottom. The page has no doctype, so it is in quirks mode, where html and body both fill the height they are given.

- html: 400 + 2 × 5 = 410px wide, 300 − 50 + 30 = 280px high;
- body, inside html: 410 + 2 × 5 = 420px wide, 280 − 50 + 30 = 260px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | -5 to 405 | 50 to 330 | 410 × 280px |
| body | -10 to 410 | 100 to 360 | 420 × 260px |

The top margins add up: body starts at y = 100, where the dome of the target ends and the frame begins.

### 2. A gradient with no fade

In `radial-gradient(1q,#30383F,95q,#ED6A9D)`, the first `1q` is the size of the gradient: a circle with a radius of a quarter of a millimeter, 0.945px. The `95q` stands alone between two colors. It is a hint: the place where the mix of the two colors is halfway.

The pink has no position, so it should be at the end of the gradient, at 1q. But a position can't be smaller than the one before it, so the pink is pushed to 95q too. The hint and the pink are at the same place. The gray stays plain up to there, and the pink starts at once.

The result is a sharp disc with a radius of 95q, which is 89.76px. With a normal stop, `#30383F 95q,#ED6A9D`, no pixel changes, and the length is the same.

### 3. The dome, on html

The background of html goes to the whole canvas, but the image is still placed from the html box. The center of that box is at x = 200 and y = 50 + 280 / 2 = 190.

`0-95q` is two values, `0` and `-95q`: the image moves up by 89.76px. The center of the disc arrives at y = 100.24, about the top of body. Only the upper half stays visible, because body covers the rest.

The image repeats every 280px. The top of the next disc is at y = 290.47, inside the canvas, but body covers it too.

### 4. The same background, plain gray on body

A background image is sized from the inside of the border. In body, the borders leave 420 − 2 × 180 = 60px in width and 260 − 180 = 80px in height. So the gradient makes tiles of 60 × 80px.

The corners of such a tile are √(30² + 40²) = 50px from its center. That is less than 89.76px, so the tile is all gray: the pink never shows. The tiles repeat under the whole border, and body is a plain gray box. The position no longer matters there: with `0 0` on body, no pixel changes.

### 5. The gap of the border

`45vw` is 45% of the 400px of the canvas: 180px. `double` cuts it into three equal parts of 60px: a line, a gap, a line. The background of the box shows in the gap.

The two lines are pink, like the canvas. From the outside to the inside of body, on the left:

| | x | color |
| --- | --- | --- |
| outer line | -10 to 50 | pink |
| gap | 50 to 110 | gray |
| inner line | 110 to 170 | pink |
| inside | 170 to 230 | gray |

The same parts follow at the bottom: the inner line from y = 180 to 240, the gap from 240 to 300. The outer line starts at y = 300, below the canvas. That is why the frame goes down to the bottom edge.

`border-top:0` opens the box. The gap becomes a U, and the inside, 60 × 80px, touches the dome: it is the bar.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dome | 110 to 290 | 10 to 100 |
| frame | 50 to 350 | 100 to 300 |
| hollow of the frame | 110 to 290 | 100 to 240 |
| bar | 170 to 230 | 100 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `double` draws a frame and a bar with one border. With `solid` (119 characters), the frame disappears, and 34,800 pixels change.
- The background is on `*`, so body gets its gray for free. With the background on html only, `*{margin:50-5-30}&{background:…` (122 characters), body is see-through. The frame disappears, the top of the next disc shows at the bottom, and 34,342 pixels change.
- `1q` makes the gradient a circle. With `radial-gradient(#30383F 95q,#ED6A9D 0)` (119 characters), it is an ellipse in the shape of the box. The dome is flatter, and 4,200 pixels change. With `circle,` added in front, the same picture takes 126 characters.
- The `95q` between the colors holds the disc. Without it (116 characters), the disc shrinks to a dot with a radius of 1q, and 52,262 pixels change.
- `95q` is one character shorter than `90px`, and it is there twice. With `90px` in both places, the code takes 122 characters, and 242 pixels change on the edge of the dome.
- Without the position (115 characters), the top of the disc is at y = 100.24, under body. The dome disappears, and 12,662 pixels change.
- `45vw` is one character shorter than `180px`, which gives the same picture in 121 characters.
- `border-top:0` comes after the full border. Before it (120 characters too), the top side comes back, and 55,250 pixels change. With `border:double#ED6A9D;border-width:0 45vw 45vw`, the same picture takes 127 characters.
- The -5px on the sides put the frame in the right place. With `50 0-30` (120 characters too), body is 400px wide, the bar is only 40px wide, and 8,400 pixels change.
- The -30px at the bottom give body its height. With `margin:50-5` (117 characters), body is only 180px high, as much as its border. There is no room left for the gradient, and 39,628 pixels change.
- `50-5-30` needs no space: the minus sign is enough to start a new number. With spaces, the same picture takes 122 characters. With units, `50px -5px -30px`, it takes 128.
- The border is only for body. With one rule for everything (118 characters), html gets the border too, and 54,471 pixels change.
- The nested `*` is shorter than a second rule. With `}* *{`, the same picture takes 122 characters, and with `}body{`, 123.
- No space before the `#` of the border color. With one, the same picture takes 121 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 359 pixels differ from the target. All of them are on the edge of the dome, less than 1.2px away from a circle with a radius of 90px. The frame and the bar are identical. With `90px` instead of `95q` in both places, 151 pixels still differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 54,406 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 180px high, and 45,782 pixels change. The CSS Battle judge gives the official code a 100% match.
