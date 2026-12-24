---
title: "Three squares under a tilted box, trimmed by body: a faceted V in 136 characters"
ref: 2025-05-18
permalink: /2025/05/18/three-squares-trimmed-by-body/
description: "How three shadows of html, turned by 45°, draw the May 18, 2025 CSS Battle target, and how body, turned by 45° more, cuts them flat."
target: /assets/targets/2025-05-18.png
target_url: https://cssbattle.dev/play/qyEAiuTbG8ej4o7OFmUF
colors: ["#f3ead2", "#c0d6e7", "#d96c7b", "#4c455b"]
player: underdude
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:#F3EAD2;rotate:45deg;margin:-22.5}&{margin:-8 150 208;box-shadow:54q 54q#C0D6E7,76pt 54q#D96C7B,81q 81q 0 26q#4C455B
---

The May 18 target shows a wide V with a flat top, on a beige background. A long dark band makes the left side, a shorter pink band makes the right side, and a pale blue triangle fills the space between them. Janne Ala-Äijälä turns html by 45° and gives it three square shadows, which overlap below it. body, invisible, is turned by 45° more. That makes it upright again, and its bottom side cuts the top of the V.

Use **Teaching colors** to see html and body, which have the color of the canvas, and **Wide view** to see the part of them above the canvas.

{% include animations/2025-05-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html and body */
  background: #F3EAD2;    /* the canvas, and the color that hides */
  rotate: 45deg;          /* html: 45°, body: 45° + 45° = 90° */
  margin: -22.5           /* only for body: 145 × 145px */
}
& {                       /* html */
  margin: -8 150 208;     /* 100 × 100px, centered on (200, 42) */
  box-shadow:
    54q 54q#C0D6E7,       /* pale blue, on top */
    76pt 54q#D96C7B,      /* pink, in the middle */
    81q 81q 0 26q#4C455B  /* dark, at the back, 149.1px wide */
```

## How it works

### 1. A square at the top

There are two boxes: html, and body inside it. `*` styles both, then `&`, which matches html here, replaces the margin of html.

150px on each side leave 400 − 2 × 150 = 100px. For the height, the page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 + 8 − 208 = 100px. html is a square, from y = -8 to y = 92. Its center is at (200, 42).

The background of html goes to the whole canvas. It is not cut to the square, and it does not turn.

### 2. Diagonal shadows

`rotate:45deg` turns html around its center, and its shadows turn with it. For a shadow, "right" now means down and to the right on the screen, and "down" means down and to the left. With two equal values, left and right cancel out, and the shadow goes straight down.

1q is a quarter of a millimeter, 0.945px. 1pt is 1.333px.

| | right | down | size | center on the screen |
| --- | --- | --- | --- | --- |
| blue | 51.02px | 51.02px | 100px | (200, 114.2) |
| pink | 101.33px | 51.02px | 100px | (235.6, 149.7) |
| dark | 76.54px | 76.54px | 149.1px | (200, 150.2) |

### 3. The first shadow is on top

The first shadow in the list is painted over the next ones. Blue is whole, apart from what the boxes hide.

Pink has the same "down" value as blue, and goes 50.3px further to the right. So a strip 50.3px wide sticks out of the blue square: the right side of the V.

### 4. A spread for the long band

The fourth value of the last shadow is its spread. `26q` adds 24.57px on each side: 100 + 2 × 24.57 = 149.1px.

This big square starts less than 1px after the blue one, and it ends within 0.3px of the pink one on the right. On the lower left, it goes 50.1px further than both. That is the dark band. It runs under blue and pink, down to the tip of the V.

### 5. body cuts the top

Without body, the tips of the squares would stick up above the V. body is painted after the shadows of html, in the color of the canvas.

In quirks mode, body fills html. Its margin of -22.5px makes it bigger on every side: 100 + 2 × 22.5 = 145px, with the same center. html has already turned it by 45°, and it turns by 45° itself. At 90°, a square looks upright.

So body goes from x = 127.5 to x = 272.5, and from y = -30.5 to y = 114.5. Its bottom side is the flat top of the V. To see it, I gave body a red background: a red rectangle, 145px wide, goes from the top of the canvas right down to the V.

With a see-through body, 2,950 pixels change: two blue tips show up, as in a heart. There is a notch between them, because a shadow is not painted under its own box, and html is there.

On the target, I measure the whole V from column 94 to column 305, and from row 114 to row 255, blended edge pixels included.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `rotate` for two boxes gives two angles, 45° and 90°. With `rotate` on html only (136 characters too), body stays at 45°: it cuts a V-shaped notch instead of a flat top, and 2,107 pixels change.
- The margin of body is written in `*`, and `&` comes after to replace it on html. With `&` first (136 characters too), html also gets -22.5px, and 18,388 pixels change. With a rule for body, `>*{margin:-22.5}` inside `&`, the same picture takes 139 characters.
- With `margin:0` (132 characters), body is only as big as html. It stops at y = 92, and 2,530 pixels change.
- The order of the shadows matters. Listed the other way round (136 characters too), dark is on top and hides all of blue and almost all of pink: 10,011 pixels change.
- The `0` before `26q` is the blur. Without it (134 characters), `26q` becomes the blur, the dark square is soft and stays small, and 9,437 pixels change. Without the spread, `81q 81q` (130 characters), 5,252 pixels change.
- `q` saves a character each time a length in `px` needs two digits: `54q` or `51px`. With all the shadow values in whole px, `51px 51px`, `101px 51px` and `77px 77px 0 25px`, the code takes 143 characters. The values are rounded, so 1,004 pixels change.
- No space before the three `#`. With them, the same picture takes 139 characters.
- The margins have no unit: quirks mode reads them as pixels.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,065 pixels differ from the target. All of them touch an edge between two colors. The flat top is one row lower: it starts at row 115, and at row 114 on the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 34,455 pixels change. Adding `px` is not enough: html no longer fills the height, and 22,456 pixels change. The CSS Battle judge gives the official code a 100% match.
