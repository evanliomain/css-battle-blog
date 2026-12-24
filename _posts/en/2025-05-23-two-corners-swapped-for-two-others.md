---
title: "Two corners swapped for two others: four green Ls in 126 characters"
ref: 2025-05-23
permalink: /2025/05/23/two-corners-swapped-for-two-others/
description: "How one dashed border on html, body and p draws the four green Ls of the May 23, 2025 CSS Battle target."
target: /assets/targets/2025-05-23.png
target_url: https://cssbattle.dev/play/qm1K1YMTq2lxmoVHc6C1
colors: ["#bfe33a", "#5a9f48"]
player: evan_combs
chars: 126
score: 720.37
match: 100
code: |
  <p><style>p{margin:280-360}*{margin:30 80;width:160;height:160;background:#BFE33A;border:#5A9F48 40px dashed;*{margin:-200 120
---

The May 23 target shows four green Ls on an acid green background, at the four corners of a square. Two of them follow the corners of the square, like a frame would. The two others are half a turn around. Evan gives the same dashed border to html, body and p. On html, it draws four Ls, but two of them are the wrong way around. body and p then each cover one of these with a corner of their own.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see how far body and p go past the canvas.

{% include animations/2025-05-23.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* the third box */
<style>
p { margin: 280-360 }             /* down and to the left */
* {                               /* html, body and p */
  margin: 30 80;                  /* html: in the center */
  width: 160;
  height: 160;
  background: #BFE33A;            /* the canvas, and the color that hides */
  border: #5A9F48 40px dashed;    /* four Ls */
  * {                             /* body */
    margin: -200 120              /* up and to the right */
```

## How it works

### 1. Three boxes of the same size

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` matches all three. Each one is 160px wide and high, plus 40px of border on every side: 160 + 2 × 40 = 240px.

| | x | y |
| --- | --- | --- |
| html | 80 to 320 | 30 to 270 |
| body | 240 to 480 | -130 to 110 |
| p | -80 to 160 | 190 to 430 |

The margins of html, 80px on the left and 30px at the top, put it in the center of the canvas: 80 + 240 + 80 = 400, and 30 + 240 + 30 = 300.

### 2. Two dashes per side

In my Chrome, each dash is 80px long, twice the thickness of the border. A side starts with a dash and ends with a dash. On 240px, there is room for two of them, and 80px are left for the gap in the middle.

I measured the top side of boxes of other widths, with the same border:

| side | dashes | gaps |
| --- | --- | --- |
| 160px | the whole side | none |
| 200px | 2 × 80px | 40px |
| **240px** | **2 × 80px** | **80px** |
| 280px | 3 × 80px | 2 × 20px |

So 240px gives exactly what the target needs: 80px of green, 80px of nothing, 80px of green.

### 3. The dashes meet at the corners

Two sides meet at each corner, and both have a dash there. The horizontal one is 80 × 40px, the vertical one 40 × 80px, and they share the 40 × 40px square of the corner. Together, they make an L. When I give each side its own color, the two dashes split that square along its diagonal.

html alone gives four Ls, one per corner. On the target, I measure four Ls of 80 × 80px too, at the same places:

| | x | y | corner of a box |
| --- | --- | --- | --- |
| top left | 80 to 160 | 30 to 110 | top left, from html |
| top right | 240 to 320 | 30 to 110 | **bottom left**, from body |
| bottom left | 80 to 160 | 190 to 270 | **top right**, from p |
| bottom right | 240 to 320 | 190 to 270 | bottom right, from html |

### 4. body covers the top right corner

The nested `*` needs an element inside another one: it matches body, not html. Its margins replace `30 80`.

Inside the border of html, the content starts at (120, 70). The margin of 120px moves body to x = 120 + 120 = 240, and the one of -200px moves it to y = 70 − 200 = -130. The bottom left corner of body lands right on the top right corner of html.

body is painted after html. Its border draws the new L. In the notch of this L, its background hides what is left of the L of html.

### 5. p covers the bottom left corner

p is inside body, so it starts from the content of body, at (280, -90). It has to cross the whole picture: 280px down and 360px to the left. It gets to x = 280 − 360 = -80 and y = -90 + 280 = 190. Its top right corner lands on the bottom left corner of html.

The nested `*` matches p too. But `p` is a tag name, and it counts more than `*`. So `p{margin:280-360}` wins, even though it is written first.

### 6. The six other corners stay outside

body and p have three more corners each, and none may show. body stops at x = 480, so its two right corners start at x = 480 − 80 = 400, the right edge of the canvas. Its top left corner stops at y = -130 + 80 = -50. On the other side, the left corners of p stop at x = -80 + 80 = 0, the left edge. Its bottom right corner starts at y = 430 − 80 = 350.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The size, the background and the border are written once, for three boxes. body and p only change their margins.
- All three boxes are needed. Without the rule of p (109 characters), p gets the margins of body and leaves the canvas. The bottom left L of html comes back, and 3,200 pixels change. Without the nested rule (108 characters), body keeps `30 80`, body and p land elsewhere, and 18,800 pixels change.
- The background has two jobs: it paints the canvas, and it hides two corners. With the background on html only, `&{background:#BFE33A}*{…` (128 characters), the Ls of html show in the notches of the two others. The top right and bottom left corners become full squares, and 3,200 pixels change.
- `dashed` is one character longer than `solid`, but it opens the sides. With `solid` (125 characters), 21,600 pixels change.
- The color comes first in the border, so it needs a space after it. In `#5A9F4840px` (125 characters), Chrome doesn't find a color: the whole border is lost, and the 19,200 pixels of the four Ls with it.
- The width and the height keep the dashes in place. Without the width (116 characters), 15,680 pixels change. Without the height (115 characters), 17,600 pixels change.
- The rules are nested. With `}*>*{` for body, the same picture takes 128 characters. With `}body{`, it takes 129.
- No space in `280-360`: the minus sign is enough. With a space, the same picture takes 127 characters.
- The sizes and the margins have no unit: the page has no doctype, so it is in quirks mode, which reads them as pixels. With `px`, the same picture takes 143 characters. The space has to come back in `280px -360px`.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: its background is mostly `#bfe33b` instead of `#bfe33a`. So in my Chrome (version 159 when this was written), all 120,000 pixels differ, but none by more than 10 levels out of 255. When I give each pixel of the target the closer of the two colors, no pixel differs: every edge is at the same place.

The page must have no doctype. With one, the sizes and the margins without a unit are ignored, and 75,450 pixels change. With `px` everywhere, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
