---
title: "Two shadows around an unseen box: a viewfinder in 119 characters"
lang: en
ref: 2026-12-26
permalink: /2026/12/26/two-shadows-around-an-unseen-box/
description: "How html, the body and two shifted shadows draw a square between two corners, with a zoom that shortens every number, in the December 26, 2026 CSS Battle target."
target: /assets/targets/2026-12-26.png
target_url: https://cssbattle.dev/play/dSdIrfe4V4DveRxjhZdM
colors: ["#1d3557", "#e63976", "#dce8f2"]
player: evanliomain
chars: 119
score: 728.67
match: 100
code: |
  <body bgcolor=1d3557><style>&{zoom:3.32;margin:22%44q;background:#58b3;box-shadow:-8q -8q 0 1q#1d3557,8q 8q 0 1q#e63976
---

The December 26 target looks like a viewfinder: a navy square between two corners, a navy one at the top left and a pink one at the bottom right, on a very light blue background. I draw it with the two boxes that every page has. The `body` is the square. `html` is the light gap around it, and its two shadows stick out on opposite sides to make the corners.

With **Teaching colors**, you can see the `html` box, which has nothing to show on the canvas.

{% include animations/2026-12-26.html lang=page.lang %}

## The code, spaced out

```css
<body bgcolor=1d3557>        /* navy: the central square */
<style>
& {                          /* html */
  zoom: 3.32;
  margin: 22% 44q;           /* a square of 124 */
  background: #58b3;         /* blue at 20%: the light background */
  box-shadow:
    -8q -8q 0 1q #1d3557,    /* navy corner, up and to the left */
    8q 8q 0 1q #e63976;      /* pink corner, down and to the right */
}
```

## How it works

### 1. html, a square of 124

`&` outside any other rule targets `html`. The canvas is 400 × 300, and the page has no doctype, so it runs in quirks mode: `html` fills the height that its margins leave.

A margin in % is always taken from the width, even at the top and at the bottom. `22%` is 88px, which leaves 300 − 88 − 88 = 124 of height.

The sides use `44q`. One `q` is 0.945px, so `44q` is 41.57px, and the zoom takes it to 138.02px. That leaves 400 − 138.02 − 138.02 = 123.97 of width.

The zoom has no effect on the margin in %: I measured the same height, 124, with and without it. So the two directions are set separately.

### 2. The body, a square of 71

The `body` keeps its default margin of 8px. The zoom takes it to 26.56px on each side. In quirks mode, the `body` also fills the height of `html`: it measures 70.9 × 70.9, centered in `html`. Chrome snaps it to whole pixels, and it is painted from 165 to 235, like the target.

So the central square costs no margin and no size, only its color.

### 3. A background that does two jobs

`bgcolor` paints the `body` navy. Alone, it would paint everything: when `html` has no background, the browser gives the one of the `body` to the whole canvas. I removed `background:#58b3` to check, and the canvas does turn navy.

With `background:#58b3`, the canvas takes the color of `html` instead, and the navy stays inside the `body`.

`#58b3` is short for `#5588bb33`: a blue at 20% opacity. Over the white page, I measured `#dde7f1`. The target is `#dce8f2`: one level off on each channel, and the site scores it 100%.

### 4. Two shadows, two corners

Each shadow is a copy of the 124 square. The first one moves 25.10px up and to the left, and the second one 25.10px down and to the right. A shadow is never painted under its own box, so each square loses the part that `html` covers. What is left is an L.

The fourth value, `1q`, is the spread. It grows the shadow by 3.14px on every side, and it sets the corners with the shift:

| | Calculation | Result | Target |
| --- | --- | --- | --- |
| Thickness of a bar | 25.10 + 3.14 | 28.23px | 28px |
| Gap at the end of a bar | 25.10 − 3.14 | 21.96px | 22px |

The gap is the distance between the end of a bar and the edge of `html`. Two unknowns, two values: the shift and the spread are enough.

The two shadows do cross, but only under `html`, where nothing is painted. Their order does not matter.

### 5. Why 3.32

The zoom multiplies three things at once: the side margins, the default margin of the `body`, and the shadows. With it, `8q` stands for 25px and `1q` for 3px. And 8 × 3.32 gives the margin that the central square needs.

## Golf notes

- No tag for the shapes: `html` and the `body` are enough. `<body>` is only written to carry `bgcolor`.
- `bgcolor=1d3557` needs no `#` and no quotes.
- `22%44q`: a `%` ends a value, so no space is needed.
- `8q` and `1q` are shorter than `25px` and `3px`, thanks to the zoom.
- `1q#1d3557`: the `#` also starts a new value, no space.
- `#58b3` is 5 characters, `#dce8f2` is 7.
- The rule is not closed.

## If you try it at home

The outer edges of the corners do not land on whole pixels: they are up to 0.24px off. In my local Chrome, this gives a slightly soft line of pixels around them. The site scores the code 100%.
