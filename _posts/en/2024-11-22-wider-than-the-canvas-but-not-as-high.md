---
title: "Wider than the canvas, but not as high: five brown rectangles in 88 characters"
ref: 2024-11-22
permalink: /2024/11/22/wider-than-the-canvas-but-not-as-high/
description: "How html and body, with the same 75px border and a body stretched 2.57 times in width, leave the five brown rectangles of the November 22, 2024 CSS Battle target."
target: /assets/targets/2024-11-22.png
target_url: https://cssbattle.dev/play/MtoB9OoctEEuqYNekfKG
colors: ["#ecd5e4", "#984842"]
player: levito
chars: 88
score: 772.9
match: 100
code: |
  <style>*{margin:0 60;border:80q solid#ECD5E4;background:#984842;*{margin:-45;scale:257%1
---

The November 22 target shows a brown-red rectangle in the center of a pale pink background, and four small ones in the corners. Veit Lehmann draws the pink, not the brown: it is the border of two boxes, one over the other. html stands upright, as high as the canvas but not as wide. body is stretched until it is wider than the canvas, but not as high. The only brown left is where neither of them is, in the corners, and in the hole of body, in the center.

Use **Teaching colors** to tell the two borders apart, and **Wide view** to see how far body goes past the canvas.

{% include animations/2024-11-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  margin: 0 60;                  /* html: 280 × 300px */
  border: 80q solid#ECD5E4;      /* 75px, the pink */
  background: #984842;           /* the brown */
  * {                            /* body */
    margin: -45;                 /* 220 × 240px */
    scale: 257% 1                /* wider, same height */
```

## How it works

### 1. What the target asks for

On the target, I measure:

| | x | y |
| --- | --- | --- |
| center | 110 to 290 | 105 to 195 |
| left corners | 0 to 60 | 0 to 30, 270 to 300 |
| right corners | 340 to 400 | 0 to 30, 270 to 300 |

The big rectangle is 180 × 90px, and the small ones are 60 × 30px.

### 2. html stands upright

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. The first `*` matches both.

The page has no doctype, so it is in quirks mode, where a margin without a unit is read in pixels, and where html fills the height of the window. With 60px on each side, html goes from x = 60 to x = 340, and from y = 0 to y = 300.

`80q` is 75.6px, and Chrome draws a border of 75px. Inside the border, a hole of 280 − 150 = 130px by 300 − 150 = 150px is left.

The background of html doesn't stay in its box: it goes to the whole canvas. So there is brown in the hole, and also on the left and on the right of html, in two bands 60px wide.

### 3. body, with the same border

In quirks mode, body fills the height of its parent too. With `margin:-45`, it goes 45px past the hole of html on each side: 130 + 90 = 220px wide, and 150 + 90 = 240px high.

It has the same 75px border as html, so its own hole is 70 × 90px. body covers the hole of html, and shows its own background in its own hole.

From top to bottom, everything is right: body goes from y = 30 to y = 270, and its hole from y = 105 to y = 195. From left to right, the hole is 70px wide instead of 180px, and the two brown bands go all the way down.

### 4. Stretched in width only

`scale:257%1` is short for `257% 1`: 2.57 times the width, and the same height. body is stretched around its center, x = 200, and its borders with it:

| | before | after | target |
| --- | --- | --- | --- |
| left edge of body | 90 | -82.7 | 0 or less |
| left edge of the hole | 165 | 110.05 | 110 |
| right edge of the hole | 235 | 289.95 | 290 |
| right edge of body | 310 | 482.7 | 400 or more |

The side borders are now 75 × 2.57 = 192.75px wide. They go past the canvas, and cover the two brown bands from y = 30 to y = 270. The top and bottom borders are still 75px high.

### 5. The five rectangles

- **The one in the center** is the background of body, in the hole of its border.
- **The four in the corners** are the background of html, on the canvas. html stops them at x = 60 and x = 340. body stops them at y = 30 and y = 270.

Between the corners, at the top and at the bottom, the pink is the border of html. Everywhere else, it is the border of body.

### 6. Why 257%

One value, `-45`, sets three sizes: the 30px of the corners, the height of the hole and its width. The two heights are right, and the width is what comes out: 70px. The target needs 180 / 70 = 2.5714 times that.

With `256%`, the hole is 179.2px wide, and with `258%`, it is 180.6px. In both cases, 180 pixels differ from the target, as with `257%`, but by up to 64 and 49 levels out of 255. With `257%`, it is 7 levels at most.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border and the background are written once for two boxes. Written again for body, they give the same picture in 131 characters.
- Without the scale (76 characters), 38,700 pixels change. With `scale:257%` (87 characters), body is stretched in height too, it hides the corners, and 32,760 pixels change.
- A rounder scale needs a second margin. With `margin:-45-40;scale:3 1` or `margin:-45-55;scale:2 1`, the hole is exactly 180px wide, and in my Chrome no pixel differs from the target. Both take 89 characters.
- `257%1` needs no space, thanks to the `%`. `2.57 1` gives the same picture in 89 characters.
- The scale has to be on body. In the first rule (88 characters too), it stretches html as well: html fills the width, the corners are gone, and 27,180 pixels change.
- The -45 is exact. With `-44` (88 characters too), 1,128 pixels change. With `0` (86 characters), body has no hole left, and 29,700 pixels change.
- The background of body is needed. With `background:0` for body (101 characters), its hole is see-through: the border of html shows on the two sides, and 4,500 pixels change.
- `80q` is one character shorter than `75px`, which gives the same picture in 89 characters. With `79q`, the border is 74px and 2,268 pixels change. With `81q`, it is 76px and 1,992 pixels change.
- The border needs its unit: with `80` (87 characters), the whole declaration is ignored, and the canvas is all brown.
- Both colors need their `#`, even in quirks mode. Without the one of the brown (87 characters), the background is ignored, and the five rectangles are white. With a space in place of the one of the pink (88 characters too), the border is ignored, and the canvas is all brown.
- The margins have no unit. With `px`, the same picture takes 92 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 90 characters, and 91 with `}body{`.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 98 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 180 pixels differ from the target, by 7 levels out of 255 at most. They are the first and the last column of the big rectangle: its edges are at x = 110.05 and x = 289.95, so these pixels have a little pink in them. With `scale:calc(18/7)1`, no pixel differs from the target.

body goes past the right edge of the canvas, so the page is 483px wide, and it can scroll by 83px. With a 60px monospace font on every element, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored, and 27,400 pixels change. Adding `px` is not enough: html and body no longer fill the height, and 52,200 pixels change. With `box-sizing:border-box;height:100%` for both and `height:240px` for body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
