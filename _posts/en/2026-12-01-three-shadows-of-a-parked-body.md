---
title: "Three shadows of a parked body: a 7 in a square in 103 characters"
lang: en
ref: 2026-12-01
permalink: /2026/12/01/three-shadows-of-a-parked-body/
description: "How a body parked off the left edge and three box-shadows draw the December 1, 2026 CSS Battle target: a navy 7 in a yellow square, with one tag and no style element."
target: /assets/targets/2026-12-01.png
target_url: https://cssbattle.dev/play/47nRNMqhS0WnfqCHUX9W
colors: ["#b0bfda", "#dcd281", "#323a6f"]
player: gabriele19
chars: 103
score: 749.87
match: 100
code: |
  <body bgcolor=B0BFDA text=DCD28 style=margin:50+88%50-92;box-shadow:182q+5vw+0-5vw,2in+0#323A6F,267q+0>
---

The December 1 target is a 200 × 200 square on a lavender background. It is yellow, with a navy 7 in it: a band along the top and a column a little right of the middle. Gabriele's solution is a single `<body>` tag. Its margins push the body almost entirely off the left edge of the canvas, as a 140 × 200 box. Three box-shadows copy that box to the right: a yellow one, a navy one on top of it, and a smaller yellow one on top of both. The 7 is what the last copy leaves of the navy one.

Use **Wide view** to see the body, and **Teaching colors** to tell the three shadows apart.

{% include animations/2026-12-01.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=B0BFDA            /* background #b0bfda: it paints the whole canvas */
  text=DCD28                /* text color #dcd280: used by shadows with no color */
  style=
    margin: 50 +88% 50 -92; /* body 140 × 200, from x = -92 to 48 */
    box-shadow:
      182q 5vw 0 -5vw,      /* 1st, on top: 172px right, 20px down, 20px smaller: yellow block */
      2in 0 #323A6F,        /* 2nd: 192px right: navy */
      267q 0                /* 3rd, at the bottom: 252.3px right: yellow */
>
```

## How it works

### 1. One tag, in quirks mode

There is no doctype, so the page is in quirks mode. The code needs it twice. Numbers with no unit in `margin` are read as px. And the empty body is stretched to the height of the window, minus its margins.

I checked with `<!doctype html>` in front: the margin is dropped (the body keeps its default 8px), and the body is 0px tall.

The `style` attribute has no quotes, so its value ends at the first space. The code has none. In `50+88%50-92`, the `+` and the `-` start new values: `+88%` is just 88% with a sign, and `-92` is a negative number.

### 2. A body off the canvas

`margin:50+88%50-92` is four values: 50px on top, 88% on the right, 50px at the bottom, −92px on the left. A percentage margin is a share of the width of the parent: 88% of 400 = 352px. The body is 400 − 352 + 92 = 140px wide, from x = −92 to 48. It is 300 − 50 − 50 = 200px tall, from y = 50 to 250.

I measured it in Chrome: a 140 × 200 box at (−92, 50), with margins of 50px, 352px, 50px and −92px.

The body paints nothing itself. `bgcolor=B0BFDA` sets its background, but `html` has none, so the body's background is used for the whole canvas. Without `bgcolor`, the canvas is white.

### 3. Colors in attributes

`text=DCD28` sets the color of the body. The old HTML color parser pads a value like this one on the right with zeros, to a multiple of 3 digits: `DCD28` becomes `DCD280`, then `#dcd280`. Chrome reports `rgb(220, 210, 128)`. The target is #dcd281, one away on the blue.

Two of the shadows have no color, so they use `currentColor`, which is that color. Without `text`, those two shadows are black.

### 4. Three shadows, from the bottom up

A box-shadow is a copy of the box, moved by its offsets and grown or shrunk by its spread on every side. With several shadows, the first one is painted on top and the last one at the bottom. The units: 1Q is a quarter of a millimeter, 0.945px; 1in is 96px; 1vw is 4px on a 400px wide canvas.

- `267q+0`, the last one: 267Q = 252.3px to the right. A yellow 140 × 200 rectangle, from x = −92 + 252.3 = 160.3 to 300.3.
- `2in+0#323A6F`: 2in = 192px to the right. A navy 140 × 200 rectangle, from x = 100 to 240, over the yellow one. The yellow now only shows from x = 240 to 300.
- `182q+5vw+0-5vw`, the first one: 182Q = 172px to the right, 5vw = 20px down, and a spread of −5vw = −20px. The copy is 40px smaller in each direction: 100 × 160. It goes from (100, 90) to (200, 250).

I rendered each shadow alone. They cover exactly these rectangles: x from 100 to 200, 100 to 240 and 160.3 to 300.3.

### 5. The 7

The yellow block covers the bottom left of the navy rectangle. The navy left visible is a 140 × 40 band from (100, 50) to (240, 90), and a 40 × 160 column from (200, 90) to (240, 250): the 7. Right of it, the yellow of the last shadow shows from x = 240 to 300.

So one box sets every size. The navy rectangle and the right yellow one are the body itself, 140 × 200. The yellow block is the body minus 20px on every side.

A box-shadow is never painted under its own box. Here the body is far to the left, from x = −92 to 48, and every copy is moved more than 140px to the right. Nothing of the drawing is under the body.

## Golf notes

- One tag, no `<style>`: the colors are attributes and the CSS is in an unquoted `style`, with `+` where a space would be.
- `88%` and `352` are both 3 characters, but `%` ends the value, so `88%50` needs no separator. With `352`, the margin is `50+352+50-92`, and the code is 104 characters. It renders the same.
- `-92` needs no separator either: the minus sign starts a new value.
- `text=DCD28` colors two shadows. The fifth digit is left out: the parser adds a 0, which gives #dcd280 instead of #dcd281.
- The units are picked for length: `182q` is 171.97px in 4 characters, `2in` is 192px in 3, `267q` is 252.28px in 4. Offsets in px would be `172px` and `252px`, one character more each.
- `5vw` is still needed for 20px. The quirks rule for numbers with no unit does not cover `box-shadow`: with `172+20+0-20`, `192+0` and `252+0`, the shadows are dropped.
- The spread `-5vw` makes the third rectangle from the same box, with no second element.

## If you try it at home

In my local Chrome, the right edge of the square lands at x = 300.28, and the yellow block ends at x = 199.97. The pixels of those two columns are a little blended (344 pixels). The site scores the code 100%.
