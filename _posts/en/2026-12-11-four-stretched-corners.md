---
title: "Four stretched corners: a diamond and a bar in 94 characters"
lang: en
ref: 2026-12-11
permalink: /2026/12/11/four-stretched-corners/
description: "How one radial gradient, cut into four 5px corners by border-image and stretched over the canvas, draws both the diamond and the bar of the December 11, 2026 CSS Battle target."
target: /assets/targets/2026-12-11.png
target_url: https://cssbattle.dev/play/KdtHCPumGGEoC0FqVqyf
colors: ["#f5d6b4", "#e3516e", "#1d2c3f"]
player: selenit
chars: 94
score: 763.29
match: 100
code: |
  <style>*{*{margin:35%50}border-image:5/50%radial-gradient(8q,#F5D6B4 2in,#E3516E,3237%,#1D2C3F
---

The December 11 target shows a pink diamond on a dark blue background, with a cream bar across its middle. Ilya Streltsyn draws all of it with one `border-image`. Its image is a radial gradient, and only its four corners are used: 5 × 5 px squares, stretched over a quarter of the canvas each. The curved edge of the gradient becomes the straight sides of the diamond. On the smaller `body`, the same rule only sees cream, and makes the bar.

Turn on **Teaching colors** to see which corner belongs to which box.

{% include animations/2026-12-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html (and the head, not displayed) */
  * {                        /* their descendants: the body */
    margin: 35% 50;          /* 140 top and bottom, 50 on the sides: 300 × 20 */
  }
  border-image:              /* html and the body */
    5                        /* slice: 5px corners of the image */
    / 50%                    /* width: each corner covers half the box */
    radial-gradient(
      8q,                    /* radius 7.56px: the unit of the % */
      #F5D6B4 2in,           /* cream up to 192px */
      #E3516E,               /* pink, no position */
      3237%,                 /* hint at 244.69px: the sharp edge */
      #1D2C3F                /* dark blue beyond */
```

## How it works

### 1. Two boxes

There is no doctype, so the page runs in quirks mode and plain numbers are pixels. The `*` rule reaches `html` (the `head` matches too, but it is not displayed). The nested `*{…}` targets the descendants, so the `body` gets the margins.

A margin in % is measured on the width of the parent: 35% of 400 is 140, at the top and at the bottom. The sides get 50. In quirks mode, the `body` is as tall as the window minus its margins: 300 − 280 = 20. I measured it in my Chrome: the `body` is 300 × 20, at (50, 140). `html` is 400 × 300.

### 2. The image

A gradient used as a `border-image` is painted at the size of the box. For `html`, that is 400 × 300, centered on (200, 150).

`8q` sets the radius of the gradient: 7.56px (1Q = 0.945px). It draws nothing by itself, but the percentages are measured on it.

- `#F5D6B4 2in`: cream up to 192px (1in = 96px).
- `#E3516E`: pink, with no position.
- `3237%`: a transition hint at 3237% × 7.56 = 244.69px.
- `#1D2C3F`: dark blue, with no position.

The last color would sit at 100%, 7.56px. That is before the hint, so it is pushed out to 244.69. The pink, still without a position, lands halfway between 192 and 244.69: at 218.34. A hint placed right on the next color means "keep the first color until there". So the gradient is cream up to 192, fades to pink up to 218.34, stays pink up to 244.69, then turns dark blue at once. I checked: `radial-gradient(circle,#F5D6B4 192px,#E3516E 218.343px 244.687px,#1D2C3F 0)` gives exactly the same pixels.

### 3. Slice 5

`border-image` cuts its image into 9 pieces: 4 corners, 4 sides and a middle. The slice `5` makes each corner a 5 × 5 px square of the image.

The top left square holds points between 243 px (at (5, 5)) and 250 px (at (0, 0)) from the center. The edge at 244.69 runs right through it. It crosses the right side of the square at y = 2.20 and its bottom side at x = 2.90. The part toward the corner is dark blue, the rest is pink.

### 4. Stretched to 50%

`/50%` is the width of the border image: 50% of the box, so 200 across and 150 down. It does not depend on `border-width`, which stays at 0.

- The 4 corners are 200 × 150 each: together they cover the whole canvas.
- The sides have no room left, and the middle is not painted, since there is no `fill`.
- Each 5px corner is stretched 40 times across and 30 times down.

The curve of the edge is so short that, stretched, it becomes an almost straight line: from (116.2, 150) to (200, 66.0) in the top left quarter. The other corners are the same square seen from the other corners of the image, so they mirror it. Together they cut out the diamond.

The dark blue around the diamond is the last color of the gradient. No `background` is needed.

### 5. The tiny radius is a fine ruler

With a 7.56px radius, a step of 1% is only 0.076px. The stretch magnifies it: since a corner of 5px becomes 200 × 150, the edge moves 3.8px on screen at each step of 1%.

- `3236%`: the diamond shrinks by 3.8px on each side.
- `3238%`: it grows by as much.
- `3237%`: the best one. In my Chrome, its edge lands 1.2px inside the soft edge of the target.

`test.sh` finds 0 wrong pixels on the flat parts, and 229 slightly off along the slanted sides (1,385 at `3236%`, 1,040 at `3238%`). The site scores it 100%.

### 6. The bar

The `body` gets the same `border-image`. Its own image is 300 × 20, centered on its middle, and its farthest corner is only 150.33px away. That is less than 192: the whole image is cream.

Its 4 corners, 150 × 10 each, are 4 flat cream blocks: the bar, from (50, 140) to (350, 160). The `body` is painted after `html`, so the bar lies on top of the diamond.

## Golf notes

- One `border-image` for two shapes: the big box sees only the far ring of the gradient, the small one only its center.
- The background is the gradient's last color: the 4 corners already cover the canvas.
- The nested rule comes first, so the gradient ends the code: no `)`, no `}`.
- A color with no position and a hint past it: `#E3516E,3237%,#1D2C3F` is much shorter than the full stops.
- `8q` turns `%` into steps of 0.076px, fine enough to place the edge without hunting for an exact unit.
- No spaces after `%` or around `/`: `35%50`, `5/50%radial-gradient`.
