---
title: "Pink inside, pink outside: two drops in 169 characters"
lang: en
ref: 2026-12-31
permalink: /2026/12/31/pink-inside-pink-outside/
description: "How one gradient, read at 4% and then at 4% of 4%, draws the two drops with swapped colors of the December 31, 2026 CSS Battle target."
target: /assets/targets/2026-12-31.png
target_url: https://cssbattle.dev/play/cF2b9lCyA39qeFMY80Bo
colors: ["#d512", "#e0477d", "#3b2c85"]
player: evanliomain
chars: 169
score: 679.9
match: 100
code: |
  <p><style>*{margin:150 130;*{margin:-60 80;padding:60;scale:-1;border-radius:50%0 50%50%;font:4%a}background:#d512 radial-gradient(#e0477d 34em,#3b2c85 0 860em,#e0477d 0
---

The December 31 target shows two drops side by side, tips pointing in opposite directions: a pink one with a purple disk inside, and a purple one with a pink disk inside. I draw both with the same rule and the same gradient: pink, purple, pink. The only difference is the font size. The `body` has 4% of the normal size and shows the first two colors. The paragraph has 4% of that, and shows the last two.

Keep **Wide view** on: the paragraph starts outside the canvas. In **Teaching colors**, a magnifier shows what is left of the first pink at the end.

{% include animations/2026-12-31.html lang=page.lang %}

## The code, spaced out

```css
<p>
<style>
* {                               /* html, body and p */
  margin: 150 130;                /* html: 140 × 0 */
  * {                             /* body and p */
    margin: -60 80;
    padding: 60;                  /* 120 × 120 */
    scale: -1;                    /* half turn */
    border-radius: 50% 0 50% 50%; /* a drop, tip at the top right */
    font: 4% a                    /* 0.64px, then 0.0256px */
  }
  background: #d512 radial-gradient(
    #e0477d 34em,                 /* pink */
    #3b2c85 0 860em,              /* purple */
    #e0477d 0                     /* pink again */
```

## How it works

### 1. One list, two font sizes

All the radii of the gradient are in `em`, so they follow the font size of each box. `font:4%a` is a percentage of the font of the parent, and it adds up from one level to the next: 16px on `html`, 0.64px on the `body`, 0.0256px on the `<p>`.

| | `1em` | First pink stops at `34em` | Purple stops at `860em` |
| --- | --- | --- | --- |
| `body` | 0.64px | 21.8px | 550px |
| `<p>` | 0.0256px | 0.9px | 22px |

A drop is 120px wide, and its sharp corner is 85px from the center. On the `body`, I see a pink disk of 22px, then purple up to the edges: the last pink is too far. On the `<p>`, the first pink is only a dot, then comes a purple disk of 22px, and the last pink fills everything else. The colors are swapped, and nothing is written twice in the two boxes.

### 2. A background with no height

The gradient is written in the first `*`, so `html` gets it too. And the background of `html` is painted on the whole canvas. At 16px, `34em` is 544px: the canvas should be all pink.

The margins prevent it. 150px at the top and 150px at the bottom take the 300px of the canvas, so `html` is 140px wide and 0px high. The gradient is drawn in a tile the size of this box. With no height, there is no tile, and nothing to repeat. The color needs no tile: `#d512` covers the canvas alone. I checked with a single pixel of height: the canvas turns pink.

### 3. Two squares that take no room

The `body` and the `<p>` are empty. `padding:60` on each side makes a square of 120 × 120. The margins of `-60` at the top and bottom take back exactly those 120px, so `html` keeps its height of 0.

On the left, the margin is 80px. `html` starts at x = 130, so the `body` starts at 210. This is the place of the right drop.

### 4. A half turn to go left

The `<p>` starts from the content of the `body`, a point at (270, 150). With its 80px, it goes from x = 350 to 470, mostly outside the canvas.

`scale:-1` flips a box left to right and top to bottom, which is a half turn around its center. When the `body` turns, the `<p>` turns with it and lands on the other side, from 70 to 190. This is the place of the left drop.

### 5. The tips follow

The `border-radius` leaves the top right corner sharp. The `body` turns once, and its tip goes to the bottom left. The `<p>` turns twice, once with the `body` and once alone: its tip is back at the top right. This is what the target asks for.

## Golf notes

- `#d512` is a dark orange at 13% opacity. On the white page, it gives the cream of the target, one level off on two channels, and it is two characters shorter than `#fbe8e0`.
- `34em` and `860em` are not exactly 25 times apart. They don't need to be: one sets the pink disk of the `body`, the other the purple disk of the `<p>`.
- `a` is the name of a font that does not exist. `font` wants a name after the size, and one letter is enough.
- No space after `%`: `50%0 50%50%` and `4%a`.
- In the gradient, `0` means "right where the previous color stops". The edges are sharp.
- The code stops at `#e0477d 0`: no `)`, no `}`, no `</style>`.

## If you try it at home

Zoom in on the left drop: the first pink is still there, a dot less than 2px wide in the middle of the purple disk. The site gives 100% anyway.
