---
title: "65 lines to move 30px: a cut disc in 84 characters"
ref: 2025-07-07
permalink: /2025/07/07/65-lines-to-move-30px/
description: "How one repeated gradient, shifted by 65lh and 90vh, draws the cut green disc and its margins in the July 7, 2025 CSS Battle target."
target: /assets/targets/2025-07-07.png
target_url: https://cssbattle.dev/play/OUbgAQQpf5Yj5uNzu4lB
colors: ["#48bf7d", "#32295a"]
player: selenit
chars: 84
score: 779.62
match: 100
code: |
  <style>&{background:radial-gradient(at 70%297q,#48BF7D 63.1%,#32295A 63.2%)65lh 90vh
---

The July 7 target shows a big green disc on a dark purple background. It touches the top and left edges of the canvas, and it is cut straight on the right and at the bottom, 30px before the edges. Ilya Streltsyn draws all of it with one gradient on html. The gradient is shifted, and it repeats: the edge of its tile cuts the disc, and its copies fill the two purple margins.

Use **Wide view** to see the copies around the canvas, and **Teaching colors** to tell them apart.

{% include animations/2025-07-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                               /* html */
  background:
    radial-gradient(              /* no size: up to the farthest corner */
      at 70% 297q,                /* center: 280px, 280.6px */
      #48BF7D 63.1%,              /* green up to 250px */
      #32295A 63.2%               /* purple 0.4px further, then everywhere */
    )
    65lh 90vh                     /* position: 1,170px, 270px in my Chrome */
```

## How it works

### 1. A tile as big as the canvas

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, and html fills the window: I measure 400 × 300px. A gradient with no size of its own takes the size of that box. So one tile of the background is 400 × 300px, like the canvas.

The background of html is painted on the whole canvas, and it repeats on all sides.

### 2. An ellipse that is almost a circle

The center is at 70% of the width, which is 280px, and at `297q` from the top. 1q is a quarter of a millimeter, about 0.945px, so 297q is 280.625px.

The code gives neither a shape nor a size. The default is then an ellipse that goes through the farthest corner. Here it is the top left corner, 280px away in one direction and 280.625px in the other. The ellipse keeps these proportions, and each radius is multiplied by √2:

| | horizontal | vertical |
| --- | --- | --- |
| from the center to the far edges | 280px | 280.625px |
| radius of the ellipse (100%) | 395.98px | 396.86px |
| end of the green (63.1%) | 249.86px | 250.42px |
| start of the purple (63.2%) | 250.26px | 250.82px |

The two distances are almost the same, so the ellipse is almost a circle, with a radius of 250px.

### 3. A soft edge, 0.4px wide

Between 63.1% and 63.2%, the green turns into purple. 0.1% of 396px is 0.4px, less than a pixel. A pixel gets a mixed color only when its center falls in this thin band. In my render, 208 pixels have one. With both stops at 63.2%, there is no mixed pixel left, and the edge has hard steps. The edge of the target is smooth too: 245 of its pixels have a mixed color.

### 4. 1,170px to the right is 30px to the left

`65lh 90vh` is the position of the tile. `1lh` is the line height of html, 18px in my Chrome, so 65lh is 1,170px. `90vh` is 90% of the 300px of height: 270px.

The first tile lands far outside the canvas. But the background repeats every 400px across and every 300px down. What counts is where the copies fall:

- 1,170 − 3 × 400 = -30px;
- 270 − 300 = -30px.

So one copy starts 30px to the left of the canvas and 30px above it. Its center is at (250, 250.6). With a radius of 250px, the disc touches the left edge and the top edge.

### 5. Four tiles, one visible disc

That copy ends at x = 370 and y = 270. This is where the disc is cut. Three other copies fill the rest of the canvas:

| copy | x | y | visible size |
| --- | --- | --- | --- |
| the one with the disc | 0 to 370 | 0 to 270 | 370 × 270px |
| on the right | 370 to 400 | 0 to 270 | 30 × 270px |
| below | 0 to 370 | 270 to 300 | 370 × 30px |
| in the corner | 370 to 400 | 270 to 300 | 30 × 30px |

In every tile, the disc starts 30px from the left edge and 30px from the top edge. The disc of the copy on the right starts at x = 400, and the one of the copy below at y = 300. Both are just outside the canvas. In the two margins, my render has only purple pixels.

On the target, I measure the same cuts: the green stops at x = 370 on the right and at y = 270 at the bottom.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `65lh` is one character shorter than `370px`, and `90vh` one shorter than `270px`. Each of these gives the same picture in 85 characters.
- The direct way to write the shift is `-30px -30px`. It gives the same picture in 86 characters.
- Without the position (75 characters), the disc is 30px too far to the right and 30px too low, and it goes up to the edges of the canvas. 35,396 pixels change.
- With `65lh` alone (79 characters), the vertical position is centered. The tile is as high as html, so it does not move up or down, and 22,405 pixels change.
- The repetition makes the margins for free. With `-30px -30px no-repeat` (96 characters), they are white: 20,100 pixels.
- The shape stays the default one. With `circle at` (91 characters), 306 pixels change: 297 on the edge of the disc, and 9 in the last column of the canvas, where the disc of the copy on the right starts to show.
- `297q` is one character shorter than `281px`. With `281px` (85 characters), 242 pixels change.
- `70%` can touch the next value. With a space after it, the same picture takes 85 characters. `280px` needs that space, and takes 87 characters for the same picture.
- The position fits in the `background` shorthand. With `background-position` written apart, the same picture takes 105 characters.
- `&` is html in one character. With `html`, the same picture takes 87 characters. With `*` (84 characters too), body also paints the gradient, inside its 8px margins, and 27,840 pixels change.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 93 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 400 pixels differ from the target. All of them are on the curved edge of the disc, less than 1px away from the curve. The two straight cuts and the margins are identical.

The page must have no doctype. With one, html no longer fills the window: it is only 8px high, and so is the tile. The canvas turns all purple, and 85,364 pixels change. With `html{height:300px}` added, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
