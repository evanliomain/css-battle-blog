---
title: "One gradient, two tiles: a quarter on a disc in 110 characters"
lang: en
ref: 2026-12-14
permalink: /2026/12/14/one-gradient-two-tiles/
description: "How one radial gradient shared by html and body, zoom:5 counted twice and a tile placed with 46%90vh/81px 800% draw the December 14, 2026 CSS Battle target: a slate quarter disc on an orange disc."
target: /assets/targets/2026-12-14.png
target_url: https://cssbattle.dev/play/COFnmhXEA8srGbDzyA6f
colors: ["#2f434e", "#cf6939", "#f8b140"]
player: evanliomain
chars: 110
score: 740.2
match: 100
code: |
  <style>*{*{margin:3 5}zoom:5;background:46%90vh/81px 800%radial-gradient(1q,#2f434e 6px,#cf6939 0 25px,#f8b140
---

The December 14 target is a big orange disc on a yellow-orange background, with a slate quarter disc on top. The quarter fills a 150 × 150 square in the middle of the disc, and its center is the square's bottom-right corner. I draw both with one radial gradient, given to `html` and to the `body`. `zoom:5` counts twice on the `body`, so the same gradient is 5 times bigger on `html` and 25 times bigger on the `body`. The background's position and size are chosen so that its center lands in the middle of the canvas on `html`, and on the corner of the `body`.

**Teaching colors** show the two layers apart: in real colors, the `body`'s orange and the disc's orange are the same.

{% include animations/2026-12-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body (and the hidden head) */
  * {                        /* the body */
    margin: 3 5;             /* × 25 = 75 125: a 150 × 150 box */
  }
  zoom: 5;                   /* html × 5, body × 5 × 5 = 25 */
  background: 46% 90vh / 81px 800%   /* tile position / tile size */
    radial-gradient(1q,      /* a circle */
      #2f434e 6px,           /* dark core */
      #cf6939 0 25px,        /* orange ring */
      #f8b140);              /* yellow beyond */
}
```

## How it works

### 1. One zoom, counted twice

The page has no doctype, so it runs in quirks mode, where a length can be a plain number: `margin:3 5` means 3px and 5px. The first `*` matches every element, so `html` and the `body` both get `zoom:5` and the background. The `body` sits inside `html`, and zooms multiply: the `body` is drawn at 5 × 5 = 25.

The nested `*` matches only elements inside another one: the `body` (and the hidden `head`). Its margins become 3 × 25 = 75 and 5 × 25 = 125. In quirks mode, the `body` also fills the height of `html`, minus its margins. I measured it at (125, 75), 150 × 150. In its own px, before the zoom, it is 6 × 6.

### 2. A circle measured in px

`radial-gradient(1q, …)` gets a single size, so its shape is a circle. The size itself, 1Q (about 0.94px), does not matter here: every stop is in px, and a px stop is a distance from the center, wherever the circle ends. Dark up to 6px, orange from 6 to 25px (the `0` starts the orange where the dark stops), then yellow to the end.

Without `1q`, the gradient would be an ellipse shaped like the tile. I removed it to check: the canvas showed tall, narrow ellipses.

On `html`, the zoom of 5 makes the core 30 and the ring 125: an orange disc of radius 125, with a dark core of radius 30 that the `body` will hide. I rendered `html` alone: the disc goes from 75 to 325 across and from 25 to 275 down.

### 3. Why in the middle: html's tile

The gradient is drawn in a tile, and its center is the center of that tile. `81px 800%` is the tile size: 81px across, and 800% of the box's height down. `html` is 80 × 60 in its own px (400 × 300 divided by 5), so the tile is 81 × 480, or 405 × 2400 on the canvas.

`46% 90vh` is the tile's position. Across, a percentage places the tile at 46% of the free space: 0.46 × (80 − 81) = −0.46, which is −2.3 on the canvas. The tile goes from −2.3 to 402.7, and its center is at 200.2.

Down, `90vh` is 270px (I replaced it with `270px` and got the same image), and the zoom makes it 1350. The tile starts below the canvas. But a background repeats: the copy above it runs from 1350 − 2400 = −1050 to 1350, and its center is at −1050 + 1200 = 150. That is the copy we see. With `no-repeat`, I got a blank canvas.

### 4. The same background on the body, 25 times bigger

The `body` gets the same background, on its own 6 × 6 box. Its tile is 81 × 48 (800% of 6), or 2025 × 1200 on the canvas.

Across: 0.46 × (6 − 81) = −34.5, or −862.5 on the canvas. The center is at −862.5 + 1012.5 = 150 from the box's left edge: its right edge, x = 275.

Down: 270 × 25 = 6750. Five tiles of 1200 make 6000, so a tile starts at 750 and the copy above starts at −450. Its center is at −450 + 600 = 150 from the box's top: its bottom edge, y = 225.

The radii are 25 times bigger too: the dark core is 6 × 25 = 150. Centered on the corner (275, 225), it fills a quarter of the box, from (125, 225) to (275, 75): the quarter disc. I colored the `body`'s orange red to check: the dark arc starts at x = 145 on the row y = 150, the point of a circle of radius 150 around (275, 225).

### 5. What the body hides

`html`'s dark core, radius 30 around the middle, is inside the `body`'s box, from 125 to 275 across and from 75 to 225 down: it never shows. Outside the quarter, the `body` is orange up to 25 × 25 = 625px from its corner, more than the whole box. That orange is the disc's orange, so the box has no visible edge.

## Golf notes

- One background for two boxes. The percentages weigh the same on both boxes, but the px and `vh` lengths grow with the zoom: × 5 on `html`, × 25 on the `body`. Mixing them, across and down, lets one position and one size put the center in two different places.
- `zoom:5` on `*` gives the `body` a zoom of 25 for free. The 150 × 150 box comes from `margin:3 5` alone, with no `width`, `height` or border.
- The `body`'s dark core is the quarter: no `border-radius`. The gradient's center sits on its corner.
- `1q` is the shortest way to make the gradient a circle.
- The gradient is the last thing in the code: the parenthesis and the rules are not closed. `46%90vh/81px 800%radial-gradient` needs no spaces either.
