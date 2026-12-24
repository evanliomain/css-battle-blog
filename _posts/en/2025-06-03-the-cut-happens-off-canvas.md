---
title: "The cut happens off canvas: two overlapping diamonds in 159 characters"
ref: 2025-06-03
permalink: /2025/06/03/the-cut-happens-off-canvas/
description: "How two empty images with the same three shadows, one of them cut below the canvas and turned over, draw the June 3, 2025 CSS Battle target."
target: /assets/targets/2025-06-03.png
target_url: https://cssbattle.dev/play/2crTunSUWLDphyKaPABj
colors: ["#2d3464", "#c0d6e7", "#d95362"]
player: beo
chars: 159
score: 687.89
match: 100
code: |
  <img><p><img><style>img{rotate:45deg;box-shadow:0 0 0 53q#2D3464,53q 53q 0 25vw#C0D6E7,0 0 0 3in#D95362;margin:152 192-18}p{scale:-1;clip-path:inset(38vw 0-2in
---

The June 3 target shows two large pale blue diamonds on a rosy red background, one above the other. The canvas cuts the top one and the bottom one. In the middle, two smaller midnight blue diamonds overlap, with a red notch on each side. Beo draws all of it with two empty images that share the same three shadows. The second image lands below the canvas. A p cuts it there, then turns it over to the top.

Use **Wide view** to see the cut below the canvas, and **Teaching colors** to tell the second image apart.

{% include animations/2025-06-03.html lang=page.lang %}

## The code, spaced out

```css
<img>                             /* the bottom half of the picture */
<p><img>                          /* the top half */
<style>
img {                             /* 0 × 0px: only the shadows show */
  rotate: 45deg;                  /* turns the shadows too */
  box-shadow:
    0 0 0 53q#2D3464,             /* midnight blue, on top */
    53q 53q 0 25vw#C0D6E7,        /* pale blue, shifted */
    0 0 0 3in#D95362;             /* red: the background */
  margin: 152 192-18              /* center at x = 200 */
}
p {
  scale: -1;                      /* a half turn */
  clip-path: inset(38vw 0-2in     /* keeps what is below the canvas */
```

## How it works

### 1. An empty image is a point

The images have no source. In my Chrome, each one is a box of 0 × 0px, with no icon and no border. Only its shadows show.

The first image sits at x = 200, after the 8px margin of body and its own 192px. At the top, 8 + 152 = 160px. All its shadows start from the point (200, 160).

### 2. Three shadows, the first one on top

The fourth length of a shadow is its spread. It grows the box on every side, so a point becomes a square, twice as wide as the spread.

| shadow | spread | square |
| --- | --- | --- |
| midnight blue | 53q = 50.08px | 100.2px |
| pale blue | 25vw = 100px | 200px |
| red | 3in = 288px | 576px |

The first shadow in the list is painted on top, and the last one under the others. The red one is large enough to cover the canvas. There is no `background` in the code.

### 3. The rotation turns the shift too

`rotate:45deg` turns the image with its shadows. The squares become diamonds.

The pale blue shadow is shifted by 53q to the right and 53q down. After the rotation, this slanted shift points straight down. Its length is √2 × 50.08 = 70.8px.

| from the first image | center | left and right tips | top and bottom tips |
| --- | --- | --- | --- |
| midnight blue | (200, 160) | x = 129.2 and 270.8 | y = 89.2 and 230.8 |
| pale blue | (200, 230.8) | x = 58.6 and 341.4 | y = 89.4 and 372.2 |

The midnight blue diamond covers the top quarter of the pale blue one.

### 4. The second image lands below the canvas

The first line of the page is 152 − 18 = 134px high: the margins of the image, and nothing else. Then comes the 16px margin of p. So p starts at y = 8 + 134 + 16 = 158. It is 134px high too, for the same reason, and ends at y = 292.

Inside p, the second image is 152px lower: its center is at y = 310, below the canvas.

### 5. A cut, then a half turn

`inset(38vw 0-2in` cuts p before it turns:

- `38vw` is 152px. The cut starts at 158 + 152 = 310, right at the center of the image. Only the lower half of the shadows is left.
- `-2in` is negative, so it moves the bottom limit out of p, by 192px. It goes down to y = 484.
- `0` cuts the shadows along the sides of p, at x = 8 and x = 392. Only red is cut there, and the first image has the same red behind.

What is kept is all below the canvas. Then `scale:-1` turns p over around its center, at y = 225. That is a half turn. The line y = 310 goes to 2 × 225 − 310 = 140. The kept part goes above it, up to y = -34, and fills the top of the canvas.

### 6. Where the notches come from

The two midnight blue diamonds do not have the same center: y = 140 for the top one, y = 160 for the bottom one. The top one is cut right at its center, where it is at its widest: 141.6px. At the same height, the bottom one is only 141.6 − 2 × 20 = 101.6px wide. It reaches its full width 20px lower.

This leaves a red triangle of 20 × 20px on each side.

On the target, counting only the pixels in the exact color, I measure:

| | from | to |
| --- | --- | --- |
| midnight blue, top to bottom | y = 70 | y = 230 |
| midnight blue, last row above y = 140 | x = 130 | x = 270 |
| midnight blue, first row below y = 140 | x = 149 | x = 251 |
| pale blue, left to right | x = 59 | x = 341 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The red is a third shadow, not a background. With `&{background:#D95362}` in its place, the code takes 163 characters, and 420 pixels change by a single color level, on the slanted edges.
- The order of the shadows matters. With the pale blue one first (159 characters too), it covers a quarter of the midnight blue diamonds, and 12,684 pixels change.
- `53q` is one character shorter than `50px`, and it is there three times. With `50px`, the code takes 162 characters, and 1,603 pixels change, all on the slanted edges.
- `25vw` is one character shorter than `100px`, and `38vw` one shorter than `152px`. Each of these gives the same picture in 160 characters. With `288px` in place of `3in`, it takes 161.
- `3in` has to be large. With `2in` (159 characters too), the corners of the canvas stay white, and 9,979 pixels change.
- The -18 sets where p goes. With `margin:152 192` (156 characters), p is 304px high and starts at y = 328. The red of the second image then covers most of the picture, and 59,855 pixels change.
- Without the clip-path (132 characters), the whole second image covers the first one, and 28,163 pixels change.
- Without the `-2in`, `inset(38vw 0` (155 characters) keeps nothing of p. The second image disappears, and 27,648 pixels change.
- `scale:-1` turns p over in both directions. The picture is symmetrical, so flipping left and right does no harm. With `rotate:180deg`, the same picture takes 164 characters, and with `scale:1-1`, 160.
- No space before a minus sign: `192-18` and `0-2in`. Each space would add one character, for the same picture.
- No space before a `#`. With the three spaces, the same picture takes 162 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 166 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 169 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,760 pixels differ from the target. All of them are less than 0.6px away from a slanted edge. The horizontal edges of the notches are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 96,479 pixels change. Adding `px` is not enough: the lines are 4px higher, p starts at y = 162, the cut lands at y = 148 instead of 140, and 4,416 pixels change. The CSS Battle judge gives the official code a 100% match.
