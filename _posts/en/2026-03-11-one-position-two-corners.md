---
title: "One position, two corners: two quarter discs in 111 characters"
ref: 2026-03-11
permalink: /2026/03/11/one-position-two-corners/
description: "How html and body share one gradient, at the same position, to make the March 11, 2026 CSS Battle target: two gray quarter discs that overlap on red."
target: /assets/targets/2026-03-11.png
target_url: https://cssbattle.dev/play/TG2Oy2ijJBeyxjpFOfVy
colors: ["#d9d9d9", "#d95362"]
player: dapsy_dev
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:radial-gradient(1q at 0 0,#D9D9D9 130px,#D95362)90q 45vh/4in;*{margin:30 0 135 188;scale:-1
---

The March 11 target shows two large gray quarter discs on a coral red background. One is at the bottom left, the other at the top right, and they overlap in the middle. DAPSY-dev writes a single gradient, with a single position, and gives it to html and to body. In html, the position places the first quarter disc. In body, a smaller box, the same position puts the disc in a corner, and a half turn does the rest.

Use **Wide view** to see the repeated tiles outside the canvas, and **Teaching colors** to tell the background of html from the one of body.

{% include animations/2026-03-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html, then body */
  background:
    radial-gradient(
      1q at 0 0,                 /* a tiny circle, in the corner of the tile */
      #D9D9D9 130px,             /* gray up to 130px */
      #D95362                    /* then red at once */
    )
    90q 45vh                     /* 85px to the right, 135px down */
    / 4in;                       /* tiles 384px wide, as tall as the box */
  * {                            /* everything inside html: body */
    margin: 30 0 135 188;        /* a box of 212 × 135px */
    scale: -1                    /* a half turn */
```

## How it works

### 1. A disc with a hard edge

`radial-gradient(1q at 0 0,…)` draws a circle around the top left corner of the tile. `1q` is a quarter of a millimeter, 0.945px. It is the radius of the gradient, so it is where 100% falls.

The gray goes up to `130px`, a length that doesn't depend on this radius. The red has no position, so it should be at 100%, at 0.945px. But a color can't come before the previous one: it is moved to 130px too. Both colors meet at the same place, and the gray stops at once. With `#D95362 130px`, written in full, not a single pixel changes.

The center is in the corner of the tile, so only a quarter of the disc is visible.

### 2. The tile of html

html fills the canvas, 400 × 300px. `90q 45vh/4in` gives the position of the tile, then its size:

| | Value | In px |
| --- | --- | --- |
| To the right | `90q` | 85.04 |
| Down | `45vh` | 135 |
| Width | `4in` | 384 |
| Height | not written | 300, the height of html |

The center of the disc is therefore at (85.04, 135). This is the quarter disc at the bottom left.

The tile repeats in every direction. The tile on the left has its center at x = −299, and its disc stops at x = −169. The one above has its center at y = −165, and its disc stops at y = −35. Both are outside the canvas. Inside, these copies only bring red. Without them (I tried `no-repeat` on html), the canvas stays white to the left of the first tile and above it.

### 3. The same position in a smaller box

The first `*` matches body too, so body gets the same background. The second `*`, inside the first one, only applies to what is in html. It gives body its margins: 30px at the top, 0 on the right, 135px at the bottom, 188px on the left.

- Width: 400 − 188 = 212px.
- Height: 300 − 30 − 135 = 135px. CSS Battle pages have no doctype, and then body stretches to fill the height.

The tile is still 384px wide, but it is now as tall as body, 135px. `45vh` is also 135px. So the tile moves down by exactly its own height, and leaves the box. The one above takes its place. Vertically, it is as if the position was 0.

The center of the disc is now on the top edge of body, 85.04px from its left side, at (273.04, 30).

### 4. A half turn

`scale:-1` flips body horizontally and vertically. This is the same as a half turn around its center, (294, 97.5), and the background turns with the box. The center of the disc goes from (273.04, 30) to (314.96, 165). The quarter disc now opens to the left and to the top: this is the one at the top right.

html doesn't turn, because the rule is in the second `*`.

### 5. Where the two boxes meet

body is painted over html, with its own red. The two quarter discs share a band 30px high, from y = 135 to y = 165.

The disc of body should start at 314.96 − 130 = 184.96, but its box starts at 188. So 3px are cut off. It doesn't show: at this place, below y = 135, html is already gray. Above y = 135, the disc of body only starts at x = 188.5, inside the box.

The `188` is a compromise between two mistakes:

- With `185`, the box shows a bit of its red, to the left of its disc, over the gray of html. 34 pixels change.
- With `190`, the disc of body is cut above y = 135, where html is red. 11 pixels change.

## Golf notes

- `*{…*{` gives the background to html and body, and the margins to body only. With `}body{` in place of `;*{`, the same picture takes 114 characters.
- `1q` makes the gradient a circle, and lets the red go without a position. With `circle at 0 0` and `#D95362 0`, the same picture takes 117 characters. With neither `1q` nor `circle`, the gradient is an ellipse: with `at 0 0` and `#D95362 0` (110 characters), 11,653 pixels change.
- `45vh` is 135px, one character shorter. It does two jobs: it places the disc in html, and it is worth 0 in body.
- `90q` is close to `85px`, one character shorter too.
- `/4in` is needed for body. Without it (107 characters), the tile is as wide as body, 212px. The next tile then starts 127px to the left of the box, and its disc of 130px comes in by 3px. After the half turn, it shows on the right edge of the canvas: 86 pixels change. With `/3in`, 288px, the next disc comes into html, on the right: 2,678 pixels change.
- `scale:-1` is the short way to a half turn. With `rotate:180deg` or `rotate:.5turn`, the same picture takes 116 characters.
- The `188` keeps the red of body away from the first quarter disc. With `margin:30 0 135` (107 characters), body is 400px wide and covers part of it: 3,034 pixels change.
- The margins have no unit, because CSS Battle pages have no doctype. With `<!DOCTYPE html>` in front of the code, 36,682 pixels change.
- The end of the code closes everything. With `}}</style>`, the same picture takes 121 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 584 pixels are not identical to the target, 379 of them by only 4 levels out of 255. They are all on the edges of the two quarter discs. Some come from `90q`, which is 85.04px and not 85: with `85px`, 205 pixels are left, all on the curves. There, the target has softened edges, and the gradient stops at once. The CSS Battle judge gives the official code a 100% match.
