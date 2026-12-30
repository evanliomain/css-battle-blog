---
title: "Two rings hidden in a dot: three open rings in 167 characters"
lang: en
ref: 2026-12-29
permalink: /2026/12/29/two-rings-hidden-in-a-dot/
description: "How one list of colors, read at two sizes 91 times apart, draws the three open rings of the December 29, 2026 CSS Battle target."
target: /assets/targets/2026-12-29.png
target_url: https://cssbattle.dev/play/RnGF3PGoJ6cU5pXl501D
colors: ["#1d1436", "#61e8c4", "#f7f4ff", "#cb6182"]
player: evanliomain
chars: 167
score: 681.43
match: 100
code: |
  <style>*{border-image:radial-gradient(2q,#0000 8%,#cb6182 0 22%,#0000 0 1q,#61e8c4 0 64%,#0000 0 53q,#f7f4ff 0 74px,#0000)50%50%0 0/auto;*{background:#1d1436;scale:-91
---

The December 29 target is made of three rings around the same center, each with a quarter missing: the mint one and the pink one are open at the top right, the white one at the bottom left. I draw them with a single gradient, given to both `html` and the `body`. On `html`, it makes the white ring, and the other two are lost in a dot of 1.2px at the center. On the `body`, turned over and made 91 times bigger, this dot becomes the two missing rings.

Keep **Teaching colors** on to see the box behind each drawing, the empty quarter, and a magnifier on the dot.

{% include animations/2026-12-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html and body */
  border-image:
    radial-gradient(2q,           /* 100% = 2q = 1.89px */
      #0000 8%,
      #cb6182 0 22%,              /* pink: 0.15px to 0.42px */
      #0000 0 1q,
      #61e8c4 0 64%,              /* mint: 0.94px to 1.21px */
      #0000 0 53q,
      #f7f4ff 0 74px,             /* white: 50px to 74px */
      #0000)
    50% 50% 0 0                   /* all but the bottom left quarter */
    / auto;
  * {                             /* body only */
    background: #1d1436;          /* goes to the canvas */
    scale: -91                    /* half turn, 91 times bigger */
```

## How it works

### 1. One list, two sizes of rings

The gradient is centered in its box. Each color starts at `0`, which means "right where the previous one stops", so every edge is sharp. `#0000` is transparent: it makes the gaps.

The list holds three rings, but not at the same size:

| Ring | On `html` | On the `body`, × 91 | In the target |
| --- | --- | --- | --- |
| pink | 0.15 to 0.42px | 13.8 to 37.8px | 14 to 38px |
| mint | 0.94 to 1.21px | 86 to 110.1px | 86 to 110px |
| white | 50.1 to 74px | 4557 to 6734px | 50 to 74px |

Each box shows only what it needs. On `html`, pink and mint fit in a dot of 1.2px. On the `body`, the white ring is far outside: the corners of the canvas are only 250px from the center.

### 2. Three quarters of a picture

`border-image` cuts a picture into nine parts: four corners, four sides and the middle. The four values say where to cut, from the top, the right, the bottom and the left. With `50% 50% 0 0`, there are only two cuts, and they cross at the center.

Three parts are left around the middle: the top side, the top right corner and the right side. They cover three quarters of the box. The last quarter, at the bottom left, is the "middle" of the picture, and `border-image` only paints it when the word `fill` is there.

`auto` gives each part its own size in the picture. Without it, the parts would take the width of the border. There is no border here, so nothing would show.

### 3. Two boxes, one center

`html` is 400 × 300. The `body` has a default margin of 8px, so it is 384 × 284. Its center does not move: (200, 150) for both. I don't need any margin, width or height.

### 4. The minus sign

A negative scale flips the box left to right and top to bottom, and that is a half turn. The empty quarter of the `body` goes from the bottom left to the top right. This is exactly what the target asks for: two rings open on one side, one ring open on the other.

### 5. A background that stays behind

The `background` is in the nested rule, so only the `body` has it. When `html` has no background, the browser takes the one of the `body` and paints the whole canvas with it. The `body` box itself stays transparent, and the white ring of `html` shows between the other two. If I give `html` a background of its own, the dark color stays in the giant `body` and hides the white ring.

## Golf notes

- The minus in `scale:-91` costs one character and replaces a separate half turn.
- The gradient is `2q` wide so that `1q`, two characters, can stand for 50%. Three other stops are whole percentages: `8%`, `22%` and `64%`.
- `53q` is 50.08px, one character shorter than `50px`.
- The last `#0000` has no position. It would sit at 100% of `2q`, but a stop never goes back before the previous one: it starts at 74px, with a sharp edge.
- No added tag: `html` and `body` are enough.
- The code stops at `scale:-91`: no `}`, no `</style>`.

## If you try it at home

If you zoom in on the center, you will find the dot of `html`: 1.2px, with its own missing quarter. It is still there in the final picture, and the site scores it 100%. The giant `body` also makes the page much bigger than the window. If your browser always shows scrollbars, they take some room and the drawing moves up and left by a few pixels.
