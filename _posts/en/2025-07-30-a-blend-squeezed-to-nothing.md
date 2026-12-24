---
title: "A blend squeezed to nothing: a half ring and an L in 144 characters"
ref: 2025-07-30
permalink: /2025/07/30/a-blend-squeezed-to-nothing/
description: "How one gradient shared by html and body, and two shadows, draw the half ring, the bar and the L of the July 30, 2025 CSS Battle target."
target: /assets/targets/2025-07-30.png
target_url: https://cssbattle.dev/play/A0AAj875qBa7MGnH9aJM
colors: ["#48bf7d", "#feff58", "#3e5aa9"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:radial-gradient(1q,#48BF7D,74q,#FEFF58 0 25vw,#48BF7D)0/392q;*{margin:5%95 20%245;box-shadow:-32q 32q#FEFF58,-64q 32q#3E5AA9
---

The July 30 target shows three shapes side by side on a green background, with no gap between them: the left half of a yellow ring, a blue vertical bar and a yellow L. James Whitehead draws a full ring with a gradient on html. body is a green box you can't see. It hides part of the ring, and its two shadows make the bar and the L.

Use **Teaching colors** to tell body and its two shadows apart, and **Wide view** to see the ring of body, which goes past the canvas.

{% include animations/2025-07-30.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and everything inside */
  background:
    radial-gradient(1q,         /* a circle, 1q in radius */
      #48BF7D,                  /* green from the center */
      74q,                      /* a hint, not a color: 69.9px */
      #FEFF58 0 25vw,           /* yellow, up to 100px */
      #48BF7D)                  /* green again */
    0/392q;                     /* tiles 370.4px wide, from the left */
  * {                           /* body */
    margin: 5%95 20%245;        /* 60 × 200px */
    box-shadow:
      -32q 32q#FEFF58,          /* the L, on top */
      -64q 32q#3E5AA9           /* the bar, underneath */
```

## How it works

### 1. Two boxes, one background

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html and body.

`*` matches both, so both get the gradient. The second `*` is inside the first one: it only matches what is inside another element. body gets the margins and the shadows, html does not.

### 2. A hint that leaves no room for the blend

Between two colors, a gradient normally blends. A length alone between two commas, like `74q`, is a color hint: it says where the mix is half done. 1q is 0.945px, so 74q is 69.9px.

The yellow then asks for position `0`. A color can't start before what comes earlier in the list, so it starts at 74q too. The halfway point of the blend is now at its very end. Green stays green for 69.9px, then turns yellow at once.

`#FEFF58 0 25vw` gives the yellow two positions, its start and its end. `25vw` is 25% of the 400px of the canvas: 100px.

The last green has no position, so it goes to the end of the gradient, at 1q. That is before 100px, so it is pushed to 100px. The edge is sharp there too, and everything further out is green.

### 3. A narrower tile moves the ring

The center of a gradient is the center of its tile. `0/392q` puts the first tile on the left and makes it 392q wide, so 370.4px. The center is at x = 185.2. The height stays the one of html, 300px, so the center is at y = 150.

The tile stops about 30px before the right edge of the canvas. The background repeats, and the next tile fills that strip with green. With `no-repeat` added, 9,000 pixels turn white there.

### 4. body hides the right side of the ring

The percentages of a margin are counted on the width, even at the top and at the bottom. `5%` is 20px and `20%` is 80px.

| | calculation | result |
| --- | --- | --- |
| width of body | 400 − 245 − 95 | 60px |
| height of body | 300 − 20 − 80 | 200px |

The height works because the page has no doctype. It is in quirks mode, where body fills the height of the window, minus its margins.

body goes from (245, 20) to (305, 220). It is painted over html, in green. With a see-through body, the right side of the ring comes back, and 4,062 pixels change.

### 5. The ring of body misses it

body has the same gradient, so where is its ring? Its tile is also 370.4px wide, and it starts at x = 245. The center is at 245 + 185.2 = 430.2, and the ring starts 100px before, at x = 330.2. body ends at x = 305. Only the green outside the ring is left.

### 6. Two shadows make the bar and the L

A shadow has the size of its box: 60 × 200px here. It never shows inside the box.

- The yellow one moves 32q, so 30.2px, to the left and down. A strip shows on the left of body, and another one at the bottom: that is the L.
- The blue one moves 64q to the left, so 60.5px, and 32q down. The first shadow of the list is on top, so the yellow hides half of the blue. A bar is left.

The blue bar starts almost at the center of the ring. From there to the right, the bar, the L and body cover the whole ring. Its left half is left.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| half ring | 85 to 185 | 50 to 250 |
| inside of the half ring | 115 to 185 | 80 to 220 |
| blue bar | 185 to 215 | 50 to 250 |
| L, upright part | 215 to 245 | 50 to 250 |
| L, foot | 245 to 275 | 220 to 250 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The hint sets the inner edge of the ring. Without it, `#48BF7D,#FEFF58 0 25vw` (140 characters), the yellow starts at the center, the hole is filled, and 7,768 pixels change.
- The `0` of the yellow repeats the position before it. With `74q` written again, the same picture takes 146 characters.
- `#FEFF58 0 25vw` writes the yellow once for two positions. With `#FEFF58 0,#FEFF58 25vw`, the same picture takes 152 characters.
- `1q` does two jobs: one length gives a circle, and it is so short that the last green needs no position. With `circle` and a `0` after the last green, the same picture takes 150 characters.
- Without `1q,`, and with that `0` (143 characters), the ring is an ellipse, and 4,719 pixels change.
- `0/392q` moves the center of both rings. Without it (138 characters), the ring of html is centered at x = 200, the one of body is centered on body and shows up inside it, and 9,004 pixels change.
- The center can also be written in the gradient, with `1q at 196q`. That takes 146 characters, and 341 pixels change, all on the edges of the ring.
- `5%95 20%245` needs no space after the `%`. With `20 95 80 245`, the same picture takes 145 characters.
- The second `*` stands for body. With `body`, the same picture takes 147 characters.
- `32q` and `64q` are one character shorter than `30px` and `60px`. With the pixels, the code takes 148 characters, and 580 pixels change, all on the edges of the bar and of the L.
- `25vw` is one character shorter than `100px`: the same picture takes 145 characters with it.
- The order of the shadows matters. With the blue one first (144 characters too), it hides the upright part of the L, and 6,231 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 148 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,007 pixels differ from the target. 580 of them are on the edges of the bar and of the L, because 32q and 64q are not whole numbers of pixels: with `30px` and `60px`, these 580 pixels are right. The other 427 are on the edges of the ring, less than 1px away from the curve.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, the tiles too, and 33,068 pixels change. Adding `px` to the margins is not enough: html is 80px high, body has no height, and 32,765 pixels change. The CSS Battle judge gives the official code a 100% match.
