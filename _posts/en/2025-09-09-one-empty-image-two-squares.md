---
title: "One empty image, two squares: a QR code in 137 characters"
ref: 2025-09-09
permalink: /2025/09/09/one-empty-image-two-squares/
description: "How a double border on three empty images, and one shadow of html, draw the QR code of the September 9, 2025 CSS Battle target."
target: /assets/targets/2025-09-09.png
target_url: https://cssbattle.dev/play/Gk3nzMSKdjcAWWyWXq7d
colors: ["#142032", "#00b1d4"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
  <img><img><img><style>&{background:#142032;color:0B1D4;margin:30%30%70 170;box-shadow:32q 32q;*{margin:-130;*{border:32q double;margin:50
---

The September 9 target looks like a small QR code, in cyan on midnight blue. A frame with a square in the middle sits in three corners, and a thick L fills the fourth one, in the bottom right. Gunnar Bittersmann puts three empty images on the page. One double border on each of them draws both the frame and the square. The L is the shadow of html, with the corner of html missing.

Use **Teaching colors** to tell html, body, the images and the shadow apart, and **Wide view** to see the boxes that go past the canvas.

{% include animations/2025-09-09.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>                 /* three images with no source: 0 × 0px */
<style>
& {                             /* html */
  background: #142032;          /* the canvas */
  color: 0B1D4;                 /* #00b1d4, for the borders and the shadow */
  margin: 30%30%70 170;         /* 110 × 110px */
  box-shadow: 32q 32q;          /* the L */
  * {                           /* body */
    margin: -130;               /* 370 × 370px: two images per line */
    * {                         /* the images */
      border: 32q double;       /* 30px: line, gap, line */
      margin: 50                /* 160px from one image to the next */
```

## How it works

### 1. One border, two squares

The images have no source, so their content is 0 × 0px. Only the border is left. `32q` is 30.24px, and in my Chrome the border is 30px thick. Each image is a square of 2 × 30 = 60px.

`double` cuts these 30px in three: a line of 10px, a gap of 10px, a line of 10px. The outer lines make the frame. The inner lines go around a content with no size, so they touch each other and fill a square of 20 × 20px. The gap lets the background through.

### 2. A color with 5 digits

The border and the shadow have no color of their own, so they take the color of the text, `0B1D4`. The page has no doctype, so it is in quirks mode, where `color` accepts a hex color without its `#`. This one has only 5 digits. In my Chrome, the computed color is `rgb(0, 177, 212)`, which is `#00b1d4`: the missing 0 is added at the start.

### 3. html is a small box in the middle

Outside any other rule, `&` matches html. A margin in % is counted on the width, even at the top: 30% of 400 is 120px. The margins leave:

- 400 − 170 − 120 = 110px in width;
- 300 − 120 − 70 = 110px in height, because in quirks mode html fills the height of the window, minus its margins.

### 4. body makes the images wrap

In quirks mode, body fills html too, minus its own margins. They are negative, so body grows by 130px on each side: 110 + 2 × 130 = 370px.

With its margins, an image takes 50 + 60 + 50 = 160px. Two of them fit in 370px, three do not. The third one goes to the next line, 160px lower. The place at the end of that line stays empty, and that is where the L goes.

The -130px also set the position. body starts at 170 − 130 = 40px from the left and 120 − 130 = -10px from the top. With the margin of 50px, the first image is at (90, 40).

| | x | y | size |
| --- | --- | --- | --- |
| html | 170 to 280 | 120 to 230 | 110 × 110px |
| body | 40 to 410 | -10 to 360 | 370 × 370px |
| image 1 | 90 to 150 | 40 to 100 | 60 × 60px |
| image 2 | 250 to 310 | 40 to 100 | 60 × 60px |
| image 3 | 90 to 150 | 200 to 260 | 60 × 60px |

### 5. The shadow of html is the L

`32q 32q` puts a sharp copy of html 30.24px to the right and 30.24px down. A shadow is not drawn under its own box. So the part of the copy that is behind html is missing, and only a strip on the right and a strip at the bottom are left.

It is not the background that hides this part. Without the background, the canvas turns white, and the inside of html is white too, not cyan.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| right strip of the L | 280 to 310 | 150 to 260 | 30 × 110px |
| bottom strip of the L | 200 to 310 | 230 to 260 | 110 × 30px |

The L ends at x = 310, like the second image, and at y = 260, like the third one.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `double` draws the frame and the square in one go. With `solid` (136 characters), the gaps are filled, and 3,600 pixels change.
- `0B1D4` is one character shorter than `00B1D4`, and two shorter than `#00B1D4`, for the same picture. With a `#`, five digits do not work: with `#0B1D4` (138 characters), the shapes are black, and 13,121 pixels change.
- `background` needs its `#`. Without it (136 characters), the canvas is white, and 107,160 pixels change.
- The cyan is written once, for the borders and the shadow. With `#00B1D4` in both, and no more `color`, the same picture takes 139 characters.
- `<img>` is longer than `<a>`, but its margins push the neighbours in every direction. With three `<a>` (131 characters), the boxes are 78px high, the third one stays on the first line, outside the canvas, and 10,240 pixels change.
- `30%30%` does without the spaces that `120 120` needs. With `120 120 70 170`, the same picture takes 139 characters.
- The two last margins of html are needed. With `margin:30%30%` (131 characters), html is 160 × 60px, everything is out of place, and 18,891 pixels change.
- Without the margin of body (125 characters), body is only 94px wide. The images are one under the other, and 12,008 pixels change.
- In the border, `32q` is one character shorter than `30px`, for the same picture.
- The rules are nested. With `*{`, `img{` and `&{` side by side, in this order, the same picture takes 139 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 145 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 281 pixels differ from the target. All of them are on the outer edges of the L: 30.24px is not a whole number of pixels, so these edges are slightly blended. With `30px 30px` for the shadow (139 characters), my render is identical to the target.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 29,471 pixels change. Adding `px` and the `#` is not enough: html is only 68px high, the third image is 4px lower, and 7,253 pixels change. With a height of 110px on html and a `line-height:0` on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
