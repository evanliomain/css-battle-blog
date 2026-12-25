---
title: "The ring goes off on a tangent: a blue 6 in 115 characters"
ref: 2024-12-21
permalink: /2024/12/21/the-ring-goes-off-on-a-tangent/
description: "How one radial gradient, read with two font sizes, and a turn of 45° draw the ring and the straight bar of the December 21, 2024 CSS Battle target."
target: /assets/targets/2024-12-21.png
target_url: https://cssbattle.dev/play/B3vyJ5qdX51ml7949Dxa
colors: ["#ea9a52", "#435998", "#ea9a53"]
player: jrojko
chars: 115
score: 733.67
match: 100
code: |
  <style>*{background:radial-gradient(1q,#EA9A52 6.8ex,#435998 0 5pc,#EA9A53);*{margin:3 185 186;rotate:45deg;font:0'
---

The December 21 target looks like a blue 6 on an orange background: a ring, and a straight bar that leaves its top left and goes up to the right. Juraj Rojko draws the ring on html and the bar on body, with a single gradient for both. The bar is as thick as the ring, and it is placed so that its two sides graze the two circles. The curve goes straight, and you can't see where one shape ends and the other begins.

Use **Teaching colors** to tell html from body.

{% include animations/2024-12-21.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  background:
    radial-gradient(
      1q,                  /* a circle */
      #EA9A52 6.8ex,       /* orange up to 48.8px, or 0 on body */
      #435998 0 5pc,       /* blue up to 80px */
      #EA9A53);            /* orange beyond */
  * {                      /* body only */
    margin: 3 185 186;     /* 30 × 111px */
    rotate: 45deg;         /* around its own center */
    font: 0'               /* on body, 1ex = 0 */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it only matches what is inside another element: of the two boxes, that is body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given. Here is what I read:

| | x | y | size | font size | 6.8ex |
| --- | --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 16px | 48.8px |
| body, before the turn | 185 to 215 | 3 to 114 | 30 × 111px | 0px | 0px |

### 2. A ring on html

`ex` is the height of a small x. In my Chrome, with the default font, it is 7.18px on html. So the gradient is orange up to 48.8px from the center, blue up to `5pc`, or 80px, then orange again. The center is the one of the canvas, at (200, 150).

`1q` is a quarter of a millimeter, 0.945px. It is the radius of the gradient, but the ring is much larger: positions in px, ex or pc can go past it. Here, it only does two things:

- a single length asks for a circle, not an ellipse;
- the last orange has no position, so it would be at the end of the radius, 0.945px. It can't come before the blue, so the browser moves it to 80px. Blue stops there and orange starts there, with no fade.

### 3. No hole on body

body has the same gradient, centered on its own box. `font:0'` sets its font size to 0, so 6.8ex is 0 too, and the hole is gone. `5pc` does not depend on the font: the blue still goes up to 80px. The corners of body are 57.5px away from its center, so the last orange never shows there. I checked it with green in place of the two oranges, on body only: no pixel changes.

`font` needs a size and a font name. The apostrophe opens an empty name, and the end of the file closes it.

Without `font:0'`, body has a hole of 48.8px, wider than its box. It only stays blue at its two ends, and its orange cuts into the ring.

### 4. The sides of the bar graze the ring

`rotate:45deg` turns body around its own center, at (200, 58.5). This point is 91.5px above the center of the ring. Once turned, the bar goes up to the right, and the line through its middle passes 91.5 × cos 45° = 64.7px away from the center of the ring. The bar is 30px thick, 15px on each side of this line:

| | bar | ring |
| --- | --- | --- |
| inside | 64.7 − 15 = 49.7px | 48.8px |
| outside | 64.7 + 15 = 79.7px | 80px |

The two sides of the bar are almost tangent to the two circles: less than 1px is missing. That is why the ring seems to unroll into a straight line.

### 5. The end that hides

The bottom end of the bar is square, and it has to fit in the ring. After the turn, its two corners are at (171.4, 108.4) and (150.1, 87.1). They are 50.5px and 80.2px away from the center of the ring:

- the first one is just past the hole, so nothing sticks out inside;
- the second one is on the outer edge, to within 0.2px.

The end is blue on blue, and it disappears. The other end stays square, at the top right.

### 6. On the target

| | x | y |
| --- | --- | --- |
| ring, outside | 120 to 280 | 70 to 230 |
| ring, inside | 150 to 250 | 100 to 200 |
| bar, top corner | | 9 |
| bar, right corner | 249 | |

The radii are 50 and 80px. The orange is `#ea9a52` everywhere, inside and outside the ring.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `;font:0'` costs 8 characters and saves a second background. Without it (107 characters), body keeps the hole, and 2,990 pixels change. With `background:#435998` on body in its place, and a hole of `53q`, the code takes 124 characters.
- The hole has to follow the font. `50px` is one character shorter (114), but body has a hole too, and 3,422 pixels change.
- The apostrophe matters. With `font:0` alone (114 characters), the declaration is dropped, and 2,990 pixels change. With `font:0 a`, the same picture takes 116 characters, and with `font-size:0`, 119.
- `1q` is shorter than `circle`, and the last orange needs no position. With `circle` (119 characters), the blue fades out up to the corners of the canvas, and 97,763 pixels change. It needs a `0` after the last orange, and then the same picture takes 121 characters.
- Without `1q,` (112 characters), the hole is an ellipse, the blue fades out, and 103,726 pixels change. With a radius of `0` (114 characters), everything is orange.
- The `0` after `#435998` stands for a second `6.8ex`. With `6.8ex`, the same picture takes 119 characters. With nothing (113 characters), the orange turns to blue little by little, and 14,970 pixels change.
- `5pc` is one character shorter than `80px`, which gives the same picture in 116 characters.
- Three values are enough for the margin: 185 is used on the left and on the right. The top and the bottom set the length of the bar and its place. With `3 185` (111 characters), the center of body goes down to the center of the ring, and 5,438 pixels change.
- `rotate:45deg` is on body only. Without it (102 characters), the bar stays upright, and 2,841 pixels change. With `50grad`, the same angle takes one character more.
- `#EA9A53` is one level of blue away from `#EA9A52`, for the same length. With `#EA9A52` twice, the background outside the ring has exactly the color of the target.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 117 characters. With `body{` in place of the second `*{`, it takes 118.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 121 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 126 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 98,322 pixels differ from the target. For 97,319 of them, it is by a single level out of 255: this is the orange outside the ring. The 1,003 others are on the edges:

- 427 around the hole, which has a radius of 48.8px in my Chrome and 50px on the target;
- 240 on the outer edge of the ring, less than 1px away from it;
- 336 on the edges of the bar, less than 1px away too.

In my Chrome, the two circles have no smoothing, and those of the target do.

The hole depends on the default font. With Arial on html, still at 16px, its radius is 56.4px, and 2,439 pixels change. With the default font at 20px, it is 61px, and 4,056 pixels change.

The page does not scroll. It must have no doctype. With one, the margins without a unit are ignored, and 35,028 pixels change. Adding `px` is not enough: body has no height, html is only 186px high, and 32,828 pixels change. With `height:111px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
