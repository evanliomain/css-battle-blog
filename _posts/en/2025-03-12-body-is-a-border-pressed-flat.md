---
title: "body is a border pressed flat: two cut rings in 135 characters"
ref: 2025-03-12
permalink: /2025/03/12/body-is-a-border-pressed-flat/
description: "How one border on html and body, pressed flat by scale on body, cuts the two rings of the March 12, 2025 CSS Battle target."
target: /assets/targets/2025-03-12.png
target_url: https://cssbattle.dev/play/ArHpZSqmCgf7UeYqmnaz
colors: ["#bfe33a", "#5a9f48"]
player: pindaros
chars: 135
score: 710.47
match: 100
code: |
  <style>*{background:radial-gradient(1q,#BFE33A 5pc,#5A9F48 0 30vw,#BFE33A)90q/118%;border:32q solid#BFE33A;margin:-30 85;*{scale:8 .085
---

The March 12 target shows two darker green rings on an acid green background. They sit side by side, like two links of a chain, and go past the left and right edges. A vertical slit and a horizontal slit cut each ring in four. Pindaros draws the rings with a repeated gradient. The slits are the borders of html and body, in the color of the background. The one of body is stretched and pressed flat, to lie across the canvas.

Use **Teaching colors** to see the borders, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-03-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body inside it */
  background:
    radial-gradient(
      1q,                       /* a circle, and sharp edges */
      #BFE33A 5pc,              /* the hole: 80px */
      #5A9F48 0 30vw,           /* the ring, up to 120px */
      #BFE33A                   /* acid green all around */
    )
    90q/118%;                   /* 85px to the right, 200.6px wide */
  border: 32q solid#BFE33A;     /* 30px, the color of the background */
  margin: -30 85;
  * {                           /* body */
    scale: 8 .085               /* 8 times wider, and pressed flat */
```

## How it works

### 1. Two boxes, the same rule

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches both. They get the same background, the same border and the same margins. The second `*` is inside the first one: it matches what is inside another element. Of the two boxes, that is only body. So body is scaled, and html is not.

`32q` is 30.24px, and the browser draws the border 30px thick.

| | x | y | size |
| --- | --- | --- | --- |
| html | 85 to 315 | -30 to 330 | 230 × 360px |
| inside of html | 115 to 285 | 0 to 300 | 170 × 300px |
| body, before the scale | 200 to 260 | -30 to 330 | 60 × 360px |
| body, after the scale | -10 to 470 | 134.7 to 165.3 | 480 × 30.6px |

The page has no doctype, so it is in quirks mode. There, html and body fill the height, minus their margins. The margins are negative here, so html is higher than the canvas: 300 + 2 × 30 = 360px.

### 2. One image, one ring

The gradient is a circle with sharp edges:

- acid green up to `5pc`, which is 80px;
- darker green up to `30vw`, which is 30% of 400px: 120px;
- acid green after that.

`1q` is the radius of the gradient, about 0.9px. A single length makes a circle. It also sets where the last color goes. That color has no position, so it would be at 100%, at 0.9px. This is before 120px, so it is moved to 120px, and the edge is sharp.

### 3. The image repeats every 200.6px

`118%` is the width of the image: 118% of the inside of html, so 200.6px. The height is not given, and the image takes the whole 300px. The center of the ring is at y = 150.

`90q` is 85.04px, counted from the inside of the border, at x = 115. The image starts at x = 200, the middle of the canvas.

The background of html goes to the whole canvas, and the image repeats. The copy on the left goes from x = -0.6 to x = 200. Two images cover the 400px.

A ring needs 240px, and its image is only 200.6px wide. Both sides of each ring are cut. The two rings meet at x = 200, in a V at the top and another one at the bottom, around y = 84 and y = 216.

### 4. html cuts the vertical slits

The border has the color of the background. The left side of html goes from x = 85 to x = 115, and the right side from x = 285 to x = 315. Each one goes through the middle of a ring. The top and the bottom of the border are outside the canvas.

### 5. body cuts the horizontal slit

The inside of html is 170px wide, and the margins of body take 2 × 85 = 170px. Nothing is left for the inside of body. Its left border and its right border touch, and make a band 60px wide. Its own gradient is hidden under them.

This band is vertical, and its center is at (230, 150). `scale:8 .085` works from the center: the width becomes 60 × 8 = 480px, and the height 360 × 0.085 = 30.6px. The band now lies across the whole canvas, from x = -10 to x = 470.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| vertical slits | 85 to 115, 285 to 315 | 85 to 115, 285 to 315 |
| horizontal slit | 134.7 to 165.3 | 135 to 165 |
| centers of the rings, in x | 99.7 and 300.3 | 99.7 and 299.7 |
| radii of the rings | 80 and 120 | 80.2 and 120.2 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule makes the three slits. `*{` for body is three characters shorter than `body{`, which gives the same picture in 138 characters. With `}* *{` after the first rule, the same picture takes 137 characters.
- The scale must be on body only. With the scale on html too (133 characters), the vertical slits are gone, and 11,666 pixels change. Without any scale (120 characters), body stays a vertical band between x = 200 and x = 260, and 9,544 pixels change.
- The 8 is needed to reach the left edge. With `scale:7 .085` (135 characters), body starts at x = 20, and 640 pixels change.
- `1q,` does two jobs in three characters. Without it (132 characters), the gradient is an ellipse, and the last edge is blurred: 49,174 pixels change. With `circle,` (139 characters), the rings are round, but still blurred outside, and 33,246 pixels change.
- The dark green is written once, with two positions, and `0` means "where the previous color stops". With `#5A9F48 5pc 30vw`, the same picture takes 137 characters.
- The -30px make the image as high as the canvas. With `margin:0 85` (133 characters), the image is only 240px high, other rings come in at the corners, and 7,096 pixels change.
- Without `/118%` (130 characters), the image is 170px wide, the rings are too close, and 17,156 pixels change.
- `5pc` is one character shorter than `80px`, `30vw` one shorter than `120px`, and `32q` one shorter than `30px`. Each of these gives the same picture in 136 characters.
- `90q` is one character shorter than `85px`, and `118%` one shorter than `200px`. These two are not exact: with `85px`, 952 pixels change, and with `200px`, 1,354. All of them are on the edges of the rings.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 139 characters.
- `.085` has no 0 before the dot, and there is no space before the `#` of the border. Each of the two saves a character.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,060 pixels differ from the target, and 649 of them by a single level out of 255. 800 are on the two rows at the edges of the horizontal slit, which is 0.3px too thick on each side. The 1,260 others are on the curves of the rings, less than 1px away from them. The vertical slits are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 40,545 pixels change. Adding `px` is not enough: html is only 60px high, and most of the canvas is white. With `margin:-30px 85px;height:300px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
