---
title: "One box erases, its shadows draw: a square and a hook in 147 characters"
ref: 2025-10-16
permalink: /2025/10/16/one-box-erases-its-shadows-draw/
description: "How a ring on html, and an empty body with two shadows, draw the square and the hook of the October 16, 2025 CSS Battle target."
target: /assets/targets/2025-10-16.png
target_url: https://cssbattle.dev/play/MV6r17xbvSiWNq3K5knT
colors: ["#b67024", "#3b240c"]
player: gunnar
chars: 147
score: 698.53
match: 100
code: |
  <style>&{border-radius:9in;border:32q solid;margin:0 170 30%70}*{background:#B67024;color:3B240C;*{margin:-80-60 50 0;box-shadow:-3cm 0,0 85q 0-53q
---

The October 16 target shows a dark brown square in the top left corner of an ochre background. A thick hook starts under it, turns to the right in a half circle, and ends with a flat bar that points back to the left, like a G. Gunnar Bittersmann draws a ring with the border of html. Then body, empty and in the color of the background, erases the top of the ring. Its two shadows add the square and the bar.

Use **Teaching colors** to tell the ring, body and the two shadows apart, and **Wide view** to see what goes past the canvas.

{% include animations/2025-10-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  border-radius: 9in;           /* 864px, reduced to 80px */
  border: 32q solid;            /* 30px, in the color of the text */
  margin: 0 170 30%70           /* 160 × 180px */
}
* {                             /* html and body */
  background: #B67024;          /* the canvas, and the color that erases */
  color: 3B240C;                /* the border and the shadows */
  * {                           /* body */
    margin: -80-60 50 0;        /* 160 × 150px, over the top of the ring */
    box-shadow:
      -3cm 0,                   /* the square */
      0 85q 0-53q               /* the bar */
```

## How it works

### 1. html is a box with a border

Outside any other rule, `&` matches html. The left and right margins leave 400 − 70 − 170 = 160px. A margin in % is counted on the width, even at the bottom: 30% of 400 is 120px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 120 = 180px. html goes from x = 70 to x = 230, and from y = 0 to y = 180.

`32q` is 30.24px. In my Chrome, the border is 30px thick. It has no color, so it takes the color of the text. `*` sets that color, `3B240C`: quirks mode accepts it without a `#`.

### 2. The radius is too big

`9in` is 9 × 96 = 864px. Two corners on the same side would need 1,728px, and html is only 160px wide. The browser reduces all the corners by the same factor, until two of them fit in the width: 80px each.

The top and the bottom of html are now half circles, with 20px of straight sides between them. Inside, the radius is 80 − 30 = 50px. The bottom half circle has its center at (150, 100).

### 3. body erases the top

Between the borders of html, 100 × 120px are left. body fills that space, minus its margins, and the negative ones make it bigger:

- on the sides, 100 + 60 = 160px: it sticks out by 60px on the right;
- in height, 120 + 80 − 50 = 150px: it goes up by 80px, and stops 50px above the inside of the border.

body goes from x = 100 to x = 260, and from y = -50 to y = 100. It is painted after html, and it has the color of the canvas. With a see-through body, 5,598 pixels change: the top and the right side of the ring come back.

### 4. The first shadow is the square

`-3cm 0` puts a copy of body 113.4px to the left, from x = -13.4 to x = 146.6. A shadow is not drawn under its own box, so it stops at x = 100, the left side of body. In the canvas, a square of 100 × 100px is left.

This shadow is painted over the border of html. It covers the left side of the ring, down to y = 100, in the same color.

### 5. The second shadow is the bar

`0 85q 0-53q` has four lengths: no shift to the side, 80.3px down, no blur, and a negative spread. The spread takes 50.1px off each side of the copy. The width goes from 160 to 59.8px, and the height from 150 to 49.8px.

This small copy goes from x = 150.1 to x = 209.9, and from y = 80.4 to y = 130.2. Its top is under body, so it is not drawn. The 30px that stick out make the bar. On the right, the bar ends inside the ring.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| square | 0 to 100 | 0 to 100 |
| hook | 70 to 230 | 100 to 180 |
| bar | from 150 to the ring | 100 to 130 |

The bottom of body, at y = 100, is the flat top of the hook, and it is also the bottom of the square.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dark color is written once, for the border and the two shadows. With `#3B240C` in each of the three, and no more `color`, the same picture takes 155 characters.
- `color` does without the `#`: with it, 148 characters for the same picture. `background` needs it: without the `#`, the background is ignored, and 102,731 pixels change.
- `9in` is one character shorter than `80px`, for the same picture. `50%` has the same length as `9in`, but the corners become ellipses, 80px wide and 90px high, and 891 pixels change.
- Without the radius (129 characters), the hook has square corners, and 3,961 pixels change.
- `30%` does without the space that `120` needs before `70`. With `120 70`, the same picture takes 148 characters.
- `32q` is one character shorter than `30px`, for the same picture.
- The first shadow does not need an exact shift. With `-100px` or `-160px`, the picture is the same, in 149 characters. `-3cm` is in between, and two characters shorter.
- Without the first shadow (140 characters), 8,138 pixels change. Without the second one (135 characters), 1,512 pixels change.
- Without the spread, `0 85q` (141 characters), the second shadow is as big as body, and 6,996 pixels change.
- The -60px on the right are needed. With `margin:-80 0 50` (144 characters), body is only 100px wide, and 3,867 pixels change.
- The rule of body is nested in `*{`. With `* *{` after a closed rule, the same picture takes 149 characters.
- The rule of html comes first, because it is the one that has to be closed. Put at the end, it takes two braces before it instead of one, and the same picture takes 148 characters.
- No space in `30%70`, `-80-60` and `0-53q`. With the three spaces, the same picture takes 150 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 158 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 157 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off everywhere. To compare, I give each pixel to the closer of the two colors. In my Chrome (version 159 when this was written), 79 pixels then differ from the target. All of them are on the two curves of the ring, less than 0.5px away from the curve. The straight edges are at the same place.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 35,570 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, and 23,874 pixels change. With a height of 120px on html and of 150px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
