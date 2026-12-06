---
title: "One tile at two scales: a cross and four corners in 110 characters"
lang: en
ref: 2026-12-05
permalink: /2026/12/05/one-tile-two-scales/
description: "How one background shared by html and body, a 3 × 2 tile in space, zoom:50 and a border-image draw the December 5, 2026 CSS Battle target: a lavender cross and four corner squares on dark purple."
target: /assets/targets/2026-12-05.png
target_url: https://cssbattle.dev/play/VG32AITqWJtICV10YUPG
colors: ["#3a2568", "#9d92c8"]
player: evanliomain
chars: 110
score: 740.2
match: 100
code: |
  <style>*{background:image(#3a2568)0/3px 2px space#9d92c8;*{zoom:50;margin:.2;border-image:image(#9d92c8)4/.8px
---

The December 5 target is dark purple, with a big lavender cross that stops 10px from the edges, and a small lavender square in each corner. I see it the other way round: a lavender block with four dark windows. I draw it with one background for `html` and the `body`. On `html`, a tiny 3 × 2 tile covers the whole canvas. On the `body`, `zoom:50` makes the same tile 150 × 100, and only two fit on each axis: the gap between them is the cross. A `border-image` adds the four corners.

Use **Teaching colors** to tell the two layers of tiles apart: in real colors, they are the same purple.

{% include animations/2026-12-05.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                         /* html and body */
  background: image(#3a2568) 0 / 3px 2px space #9d92c8;
                                            /* a dark 3 × 2 tile, spread with space, over lavender */
  * {                                       /* the body */
    zoom: 50;                               /* every length × 50 */
    margin: 0.2;                            /* 0.2 × 50 = 10px */
    border-image: image(#9d92c8) 4 / 0.8px; /* only the 4 corners, 0.8 × 50 = 40px */
  }
}
```

## How it works

### 1. One rule, two boxes

The page has no doctype, so it runs in quirks mode, where a length can be a plain number: `.2` means 0.2px. The first `*` matches every element, so `html` and the `body` both get the background. The nested `*` matches the elements inside another one: the `body` (and the hidden `head`). Only the `body` gets the zoom, the margin and the border image.

### 2. html: a 3 × 2 tile, everywhere

`image(#3a2568)` is a plain dark purple image with no size of its own. `0/3px 2px` gives it one, 3 × 2 (the size can only come after a position and a slash). `#9d92c8`, at the end, is the background color, under the tiles.

`space` lays as many whole tiles as fit, and spreads what is left between them. Across, 133 tiles take 399px: the last pixel is split into 132 gaps of 0.0076px. Down, 150 tiles take exactly 300px. Nothing shows between the tiles: the whole canvas is dark. With only this first rule, I changed the color to red, and the canvas stayed fully dark.

`html`'s background is used for the whole canvas.

### 3. body: zoom 50

`zoom:50` multiplies every length of the `body` by 50. The margin of 0.2 becomes 10. Quirks mode stretches the `body` to the height of `html`, minus its margins. I measured the `body` at (10, 10), 380 × 280. In its own px, before the zoom, it is only 7.6 × 5.6.

The `body` also gets the background of the first rule, so its tile is 3 × 2 too, zoomed: 150 × 100.

### 4. Two tiles per axis: the cross

Only 2 tiles of 150 fit in 380px, and only 2 tiles of 100 fit in 280px. `space` puts them against the edges of the box, and what is left goes in the middle: 380 − 300 = 80 across, 280 − 200 = 80 down.

I colored the `body`'s tiles red to check: they go from 10 to 160 and from 240 to 390 across, from 10 to 110 and from 190 to 290 down. In the 80px gaps, the `body`'s own background color shows: the lavender `#9d92c8`. That is the cross, from 160 to 240 and from 110 to 190. Around the `body`, the 10px frame is `html`'s dark tiles.

### 5. The corners: border-image

`border-image:image(#9d92c8)4/.8px` uses a plain lavender image as the border image. The `body` has no `border`: the width after the slash, `.8px`, sets the border image area on its own. Zoomed, it is 0.8 × 50 = 40px.

`image()` takes the size of the box, 7.6 × 5.6 in the `body`'s own px. The slice `4` cuts 4px from each side of that image. 4 + 4 = 8 is more than 7.6 and more than 5.6: the edge pieces and the middle are empty. Only the four corner pieces are drawn, each in a 40 × 40 corner of the `body`, over the dark tiles. With a slice of `3`, I got bars along the top and the bottom too, because 3 + 3 = 6 is less than 7.6.

The four squares go from 10 to 50 and from 350 to 390 across, from 10 to 50 and from 250 to 290 down: the corners of the target.

## Golf notes

- One background for two layers. On `html`, the tile covers the canvas; on the `body`, 50 times bigger, it makes the windows. `space` places them against the edges, with no position to compute.
- `zoom:50` gives the 150 × 100 tile from `3px 2px`, and the 10px margin from `.2`. The 3 × 2 tile also has to cover `html` with no visible gap: 0.0076px gaps are fine.
- `image(#3a2568)` is a one-color image, shorter than `linear-gradient(#3a2568,#3a2568)`.
- `border-image` needs no `border`. A slice bigger than half the box keeps only the corners.
- `0/3px 2px`, `space#9d92c8` and `image(#9d92c8)4/.8px` need no spaces, and the rules are not closed.
