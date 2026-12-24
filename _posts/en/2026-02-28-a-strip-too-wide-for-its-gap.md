---
title: "A strip too wide for its gap: a blue funnel in 99 characters"
ref: 2026-02-28
permalink: /2026/02/28/a-strip-too-wide-for-its-gap/
description: "How a border-image paints only two dark corners, and how space leaves the stem empty: the February 28, 2026 CSS Battle target."
target: /assets/targets/2026-02-28.png
target_url: https://cssbattle.dev/play/j71b0sGNWQqWkoG5d8uX
colors: ["#0098d1", "#2f434e"]
player: selenit
chars: 99
score: 755.69
match: 100
code: |
  <style>&{background:#0098D1;border-image:radial-gradient(9q,#0000 1419%,#2F434E)159/0%40%53.4%space
---

The February 28 target looks like a blue funnel on a dark gray-blue ground. A band covers the top, a large disc comes out below it, and a narrow stem goes down to the bottom edge. Ilya Streltsyn paints the page blue, then adds only two dark corners at the bottom, with a `border-image`. The strip between them is a little too wide for its gap, so the browser does not paint it. That is the stem.

**Teaching colors** tell the pieces of the image apart. In the final picture, the two corners have the same dark color.

{% include animations/2026-02-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                                /* html: 400 × 300px */
  background: #0098D1;             /* blue, over the whole canvas */
  border-image:
    radial-gradient(
      9q,                          /* a circle with a radius of 8.5px */
      #0000 1419%,                 /* transparent up to 120.7px */
      #2F434E                      /* then dark, with a sharp edge */
    )
    159                            /* slice: 159px from each edge */
    / 0% 40% 53.4%                 /* widths: top 0, sides 160px, bottom 160px */
    space                          /* only whole copies of the strips */
```

## How it works

### 1. A border image without a border

At the top level of a style sheet, `&` is the root of the document: html. There is no doctype, so the page is in quirks mode, and html fills the window: 400 × 300px.

html has no border. Its border style is `none`, and its border width is 0. The border image is painted anyway, because its widths are percentages of the box, not multiples of the border width.

A gradient has no size of its own, so the image takes the size of the box too: 400 × 300px.

### 2. A transparent circle in a dark image

`9q` is 9 quarter-millimeters, or 8.504px. A single length makes the gradient a circle. Its center is the center of the image, (200, 150).

`#0000` is transparent, and its stop is at 1419% of the radius: 14.19 × 8.504 = 120.67px. `#2F434E` is the last color and has no position, so it would be at 100%. But a stop cannot come before the previous one. It moves to 1419% too. Both colors meet at the same place, so the edge is sharp.

The image is all dark, with a round hole that is 241px across.

### 3. Two cuts that cross

`159` is the slice. Without a unit, it is in px of the image. The image is cut 159px from each of its four edges.

- Across, 400 - 159 - 159 = 82px are left in the middle.
- Down, 159 + 159 = 318px, more than 300. The top row goes from y = 0 to 159, the bottom row from y = 141 to 300. They have 18px in common, and nothing is left between them.

A border image normally has nine parts. Here, the left side, the right side and the middle have no height, so they are not painted. Six parts are left: two corners and a strip at the top, two corners and a strip at the bottom.

### 4. Three widths

`0%40%53.4%` is three values: the top, the sides, the bottom.

- **Top**: 0. The top row is squashed to nothing.
- **Sides**: 40% of the width of the box, 160px.
- **Bottom**: 53.4% of the height of the box, 160.2px. My Chrome draws it at 160px: with `160px`, the picture is the same.

So each bottom corner takes 160 × 160px on the page. They start at y = 140. Above them, only the background is left: this is the straight bottom of the blue band.

### 5. The disc

Each corner is 159 × 159px in the image and 160 × 160px on the page, so it grows by 0.6%. The radius of the circle becomes 121.4px. Its center moves to (201.3, 149.1) for the left corner and to (198.7, 149.1) for the right one.

The left arc starts at x = 80, and the right one ends at x = 320. Both go down to y = 263, where they meet the gap between the corners. The disc is 240px across, but nothing paints it: it is the blue seen through the transparent part of the two corners.

### 6. The stem

Between the corners, there are 400 - 160 - 160 = 80px, for the bottom strip. This strip is 82px wide in the image. It grows like the corners, to 82 × 160 / 159 = 82.5px.

`space` repeats a strip, but only with whole copies. Not even one copy of 82.5px fits in 80px, so nothing is painted. The blue goes down to the bottom of the canvas, from x = 160 to 240.

The strip is not all transparent. Its lower part is dark, below the circle. Without `space`, it is stretched to 80px and painted: the disc closes at the bottom, and there is no stem.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `space` is worth its 5 characters. Without it (94 characters), the strip is painted and 2,558 pixels change. With `round`, one copy is squeezed into the gap: 2,570 pixels change.
- The slice has little room. With `160`, the strip is 80px wide, so it fits and gets painted: 2,752 pixels change. With `149`, the two rows do not meet anymore. The sides get a height of 2px, and their copies draw a dark column on each side of the band: 26,122 pixels change.
- Between the two, the slice sets the scale. With `150`, the corners grow more and the disc moves: 2,100 pixels change.
- `9q,` makes the gradient a circle. Without it (96 characters), the gradient is a large ellipse, and 1419% of it goes past the corners of the image: the dark color is gone, and 36,414 pixels change.
- The percentage above 100% saves the position of the last color. With `#2F434E 0`, the same picture takes 101 characters.
- `9q` is a short unit with a fine percentage: 1% is 0.085px. `1in,#0000 126%` has the same length, but it gives 120.96px, and 78 pixels change.
- With `circle,#0000 120.67px,#2F434E 0` in the gradient, the same picture takes 108 characters.
- `#0000` is shorter than `transparent`, which takes 105 characters for the same picture.
- `40%` is 3 characters. With `160px` and the space it then needs, the same picture takes 102. With `160px` and a space instead of `53.4%`, it takes 100.
- The decimal in `53.4%` is needed. `53%` is 159px: the code has 97 characters, but the corners start 1px lower, and 220 pixels change. `54%` is 162px, and 454 pixels change.
- The `0%` at the top cannot go. With `53.4%40%` (97 characters), the top gets the same width as the bottom. The top corners show up, and 38,300 pixels change.
- `&` is 3 characters shorter than `html`, which takes 102. `*` has the same length (99), but body gets its own background and its own border image: 3,180 pixels change.
- A `%` ends a number, so no space is needed inside `0%40%53.4%space`, and none after the `)`. With a space in any of these places, the same picture takes 100 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges are in the same place as in the target. My render has only two flat colors. The target image is a JPEG, and its colors vary a little around the shape. 1,446 pixels differ from it by more than 8 in one channel, up to 144, and all of them are within 7px of an edge. 52 pixels, all on the curve, are blue in one image and dark in the other. The CSS Battle judge gives the official code a 100% match.
