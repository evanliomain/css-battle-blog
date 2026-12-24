---
title: "Four boxes shaped by their margins: four frames in 133 characters"
ref: 2025-12-30
permalink: /2025/12/30/four-boxes-shaped-by-their-margins/
description: "How html, body and two empty paragraphs become the four frames of the December 30, 2025 CSS Battle target, with one border and three margins."
target: /assets/targets/2025-12-30.png
target_url: https://cssbattle.dev/play/OT43VySYioPTTSLrga9X
colors: ["#f8d2d1", "#5aa4b7"]
player: nicktheromaniancoder
chars: 133
score: 712.6
match: 100
code: |
  <p><p><style>*{background:#F8D2D1;border:5vw solid#5AA4B7;margin:90 75%90 40;*{margin:-20-280-20 240;p{height:20;margin:90 80-310-180
---

The December 30 target shows four teal frames on a pale pink background: two upright ones on the left and on the right, two flat ones at the top and at the bottom. Nick makes each frame with one element: html, body and two empty paragraphs. They all share the same border. Their margins alone give their positions and their widths.

Use **Teaching colors** to see which element draws which frame, and **Wide view** to see the point above the canvas where the last frame starts from.

{% include animations/2025-12-30.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two empty paragraphs */
<style>
* {                             /* html, body and both p */
  background: #F8D2D1;
  border: 5vw solid #5AA4B7;    /* 20px */
  margin: 90 75% 90 40;         /* html: the left frame */
  * {
    margin: -20 -280 -20 240;   /* body: the right frame */
    p {                         /* the bottom and the top frames */
      height: 20;
      margin: 90 80 -310 -180;
```

## How it works

### 1. Four elements, one border

The page shows four elements: html, body, and two p, one after the other, in body. The `<style>` tag ends up inside the second p, but it is not displayed.

The outer `*` matches all of them, so they all get the same background and the same border. `5vw` is 5% of the width of the window: 20px.

The rules are nested, and each level replaces the margin of the level above:

- the outer `*` sets the margin of html;
- the nested `*` needs an element inside another one. It matches body, and the p too;
- the `p` inside it comes last, and wins for both p.

I measure these boxes, borders included:

| | x | y | size | hole |
| --- | --- | --- | --- | --- |
| html | 40 to 100 | 90 to 210 | 60 × 120 | 20 × 80 |
| body | 300 to 360 | 90 to 210 | 60 × 120 | 20 × 80 |
| first p | 140 to 260 | 200 to 260 | 120 × 60 | 80 × 20 |
| second p | 140 to 260 | 40 to 100 | 120 × 60 | 80 × 20 |

The four frames never overlap.

### 2. html, on the left

No width is written anywhere. A block takes the width that its margins leave. For html, `75%` is 75% of the 400px of the window: 300px. With 40 on the left, 400 − 40 − 300 = 60px are left.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 90 − 90 = 120px.

### 3. body, on the right

body is placed inside html, in a hole of only 20 × 80px, from x = 60 to x = 80. Its margins take it out of there.

- The left margin of 240 puts its left edge at 60 + 240 = 300.
- The right margin of -280 moves its right edge 280px past the hole: 80 + 280 = 360.
- The margins of -20 at the top and at the bottom make it stick out of the hole by 20px on each side. In quirks mode, body fills the height of html: 80 + 20 + 20 = 120px.

So body has the same size as html, 260px further right.

### 4. The first p, at the bottom

The hole of body goes from x = 320 to x = 340, and starts at y = 110. The first p starts from there.

- On the left, -180 pulls its edge to 320 − 180 = 140.
- On the right, 80 brings its edge back to 340 − 80 = 260. The p is 120px wide.
- At the top, 90 moves it down to 110 + 90 = 200.

The p is empty, so its height has to be written: 20px, plus the two borders, make 60px.

### 5. The second p, at the top

Both p have the same rule. What separates them is the bottom margin of the first one, -310. The first p ends at y = 260. The next one would start 310px higher, at y = -50, above the canvas. Its own top margin of 90 brings it down to y = 40.

The first p in the code is therefore the bottom frame, and the second one the top frame.

### 6. The background

The background of html covers the whole canvas, not only its box. The three other boxes are filled with the same pink, so the inside of the frames looks empty.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- html and body are free: they exist without any tag. Only two `<p>` are written, 6 characters. With a single one (130 characters), the top frame is missing, and 5,600 pixels change.
- The border and the background are written once, for the four boxes. With the background on html only, `&{background:#F8D2D1}*{…`, the same picture takes 135 characters.
- `75%` is one character shorter than `300`, because no space is needed after the `%`. With `90 300 90 40`, the same picture takes 134 characters.
- With a width for html, `margin:90 40;width:20` (136 characters), the p get this width too. They are 60px wide instead of 120, and 6,400 pixels change.
- The minus signs replace the spaces, in `-20-280-20` and in `80-310-180`. With the four spaces, the same picture takes 137 characters.
- The bottom margin of the p does the work of a second rule. With 0 instead of -310 (131 characters), the second p starts at y = 350, below the canvas, and html and body are 340px high. 13,600 pixels change.
- `height:20` makes the hole of the flat frames. Without it (123 characters), the p are 40px high and have no hole. 9,600 pixels change.
- `5vw` is one character shorter than `20px`. With `20px`, the same picture takes 134 characters.
- No unit in the margins and the height: quirks mode reads them as pixels. With `px`, a space is needed again before each minus sign, and the same picture takes 161 characters.
- The rules are nested. With `}*>*{` for body and `}p{` for the p, the same picture takes 135 characters. With `}body{`, it takes 136.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 144 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins and the height are ignored, and 60,896 pixels change. With the `px` added, 8,000 pixels still change: html and body no longer fill the height, and are only 40px high. With `height:80px` for both as well, the picture is the same as the target again. The CSS Battle judge gives the official code a 100% match.
