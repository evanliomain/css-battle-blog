---
title: "Four boxes with no size: four white squares and their black bands in 108 characters"
ref: 2025-09-26
permalink: /2025/09/26/four-boxes-with-no-size/
description: "How four boxes of 0 × 0px, two shadows and one rotate draw the four white squares and black bands of the September 26, 2025 CSS Battle target."
target: /assets/targets/2025-09-26.png
target_url: https://cssbattle.dev/play/4rn3OujQguFV5FpcmH0f
colors: ["#4763b1", "#ffffff", "#000000"]
player: beo
chars: 108
score: 742.9
match: 100
code: |
  <dl><p><style>*{background:#4763B1;margin:37.5%50%;rotate:90deg;box-shadow:15vw 64q 0 5ch#FFF,15vw 5pc 0 5ch
---

The September 26 target shows four white squares, two by two, on a blue background. Each one has a black band on one side: top, right, bottom, left. The bands turn around the center. Beo puts four boxes one inside the other, all of them 0 × 0px, right in the center of the canvas. Only their shadows show: a white square over a black one. Each box adds a quarter turn, so each pair of shadows lands in a different place.

Use **Teaching colors** to see which box draws which square.

{% include animations/2025-09-26.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                           /* two boxes, one inside the other */
<style>
* {                               /* html, body, dl and p */
  background: #4763B1;            /* the one of html fills the canvas */
  margin: 37.5%50%;               /* html: 150px and 200px, the others: 0 */
  rotate: 90deg;                  /* on top of the turn of the parent */
  box-shadow:
    15vw 64q 0 5ch#FFF,           /* the white square, on top */
    15vw 5pc 0 5ch                /* the black one, 19.53px lower */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. dl goes into body, p goes into dl, and the `<style>` tag ends up inside p. head and style are not displayed. Four boxes are left: html, body, dl and p.

### 2. No width, no height

A margin in % is counted on the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas:

- top and bottom: 37.5% of 400 = 150px;
- left and right: 50% of 400 = 200px.

The left and right margins take 2 × 200 = 400px, the whole width. The top and bottom ones take 2 × 150 = 300px, the whole height. html is 0 × 0px, at (200, 150), the center of the canvas.

The three other boxes have a parent that is 0px wide. 37.5% and 50% of 0 give 0: their margins are all 0. They are also 0 × 0px, on the same point.

These boxes have a background, but no surface to paint it on. Only the one of html is of use: it goes to the whole canvas.

### 3. Shadows make the squares

A shadow has the size of its box, plus its spread on every side. The spread here is `5ch`, five times the width of a 0. In my Chrome, that is 40px. The box is empty, so the shadow is all spread: 0 + 2 × 40 = 80px on each side, a square of 80 × 80px.

Without the spread, the shadows are 0 × 0px too, and the canvas is all blue.

### 4. The white one hides most of the black one

Both shadows are moved by `15vw`, 15% of 400 = 60px, to the right. They are not moved down by the same length:

- the white one by `64q`. A q is a quarter of a millimeter, 0.945px, so that is 60.47px;
- the black one by `5pc`. A pc is 16px, so that is 80px.

The first shadow of the list is painted on top. The white one hides the black one, except at the bottom, where 80 − 60.47 = 19.53px stick out. That is the band. The black shadow has no color in the code: it takes the color of the text, black.

### 5. The quarter turns add up

`rotate:90deg` turns each box around its own center. The four boxes are on the same point, so everything turns around the center of the canvas. A box takes the ones it contains along, and the turns add up:

| | total turn | white square, x | white square, y | band |
| --- | --- | --- | --- | --- |
| html | 90° | 100 to 180 | 170 to 250 | on the left, x = 80 to 100 |
| body | 180° | 100 to 180 | 50 to 130 | at the top, y = 30 to 50 |
| dl | 270° | 220 to 300 | 50 to 130 | on the right, x = 300 to 320 |
| p | 360° | 220 to 300 | 170 to 250 | at the bottom, y = 250 to 270 |

The positions are the ones I measure on the target. p has made a full turn, so its shadows are where the code puts them: to the right and down.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The margins in % are only worth something on html. In pixels, `margin:150 200` is one character shorter (107), but the other boxes get these margins too, and 44,085 pixels change. With `;*{margin:0` added at the end to cancel them, the same picture takes 118 characters.
- dl and p have to be one inside the other. `<p><p>` is one character shorter (107), but the second p closes the first one. They are side by side, with the same total turn: the bottom right square and its band are gone, and 8,080 pixels change. With `<p><dl>` (108 characters), dl closes p, and the same 8,080 pixels change.
- The order of the shadows matters. With the black one first (108 characters too), it hides most of the white one, and 19,520 pixels change.
- `64q` is one character shorter than `60px`, for 0.47px more. `5pc` is one shorter than `80px`: with `80px`, the same picture takes 109 characters.
- `5ch` is one character shorter than `40px`, and it is there twice. With `40px`, the same picture takes 110 characters.
- The black shadow has no color. With `#000` at the end, the same picture takes 112 characters.
- `rotate:90deg` is a property of its own. With `transform:rotate(90deg)`, the same picture takes 119 characters.
- The background is in the rule of the four boxes, even if only html needs it. In a rule of its own, `}&{background:#4763B1` at the end, the same picture takes 110 characters.
- No space after the `%`, nor before the `#` of the white shadow. With either one, the same picture takes 109 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 640 pixels differ from the target. They make eight lines of 80 pixels, two per white square: the edge along the band, and the edge on the opposite side. They come from the 0.47px of `64q`: the white squares are moved a little too far towards their band, and Chrome mixes the two colors on these edges. With `60px` in place of `64q` (109 characters), no pixel differs.

A doctype changes nothing here: with `<!doctype html>` in front of the code, I get the same picture. The CSS Battle judge gives the official code a 100% match.
