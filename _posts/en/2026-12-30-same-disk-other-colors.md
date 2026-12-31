---
title: "Same disk, other colors: a square and a circle in 123 characters"
lang: en
ref: 2026-12-30
permalink: /2026/12/30/same-disk-other-colors/
description: "How one fixed radial gradient, painted by html and again by the body with other colors, draws the overlapping square and disk of the December 30, 2026 CSS Battle target."
target: /assets/targets/2026-12-30.png
target_url: https://cssbattle.dev/play/cU7agbqpGoBslUfvEleI
colors: ["#ffc145", "#1d4866", "#f15b45", "#db75"]
player: emohdaziz
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:20 80 55 45;*{--a:#ffc145,74Q,#1d4866}background:5ch 5ch fixed radial-gradient(1Q,var(--a,#f15b45,74Q,#db75
---

The December 30 target is a dark blue square and a red disk on a cream background. The disk is centered on the bottom right corner of the square, and the quarter they share is yellow. Mohamed Ali never draws that quarter. The page paints a red disk on cream, then the `body`, which is the square, paints the same disk at the same place with two other colors: yellow on blue.

Keep **Teaching colors** on to see the two boxes, `html` and the `body`, and where each one would put its disk without `fixed`.

{% include animations/2026-12-30.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  margin: 20 80 55 45;         /* top, right, bottom, left, in px */
  * {                          /* body only */
    --a: #ffc145,              /* yellow */
         74Q,
         #1d4866               /* blue */
  }
  background:
    5ch 5ch                    /* 40px right, 40px down */
    fixed                      /* placed from the window, not from the box */
    radial-gradient(1Q,
      var(--a,                 /* the body reads --a, html reads the rest: */
        #f15b45,               /* red */
        74Q,                   /* 69.9px */
        #db75                  /* cream, once on white */
```

## How it works

### 1. A disk with a sharp edge

The gradient has two colors, with a length between them: `#f15b45,74Q,#db75`. A length on its own is a hint: it says where the halfway point of the blend should be.

Here there is no blend at all. The gradient is a circle with a radius of `1Q`, so its last color should sit at 0.94px. The hint, at 74Q, is much further, and a gradient never goes backwards: the last color is pushed to 74Q too. Hint and last color are at the same point, so red stays plain up to 74Q = 69.9px, and the other color starts there.

### 2. A picture the size of the window

With `fixed`, the gradient no longer depends on the box that wears it. Its picture takes the size of the window, 400 × 300, and its center is at (200, 150).

`5ch 5ch` is the position of this picture. In the default font, `ch` is 8px, so the picture moves by 40px both ways and the center of the disk lands on (240, 190). The picture repeats, so the 40px strips left at the top and on the left are cream too. The disks of the copies stay outside the canvas.

### 3. One margin, two boxes

`*` gives the same margin to `html` and to the `body`:

| Box | Left | Top | Right | Bottom | Size |
| --- | --- | --- | --- | --- | --- |
| window | 0 | 0 | 400 | 300 | 400 × 300 |
| `html` | 45 | 20 | 320 | 245 | 275 × 225 |
| `body` | 90 | 40 | 240 | 190 | 150 × 150 |

The `body` is the square of the target. The box of `html` is never seen: the background of `html` always covers the whole canvas.

### 4. Two disks on the same spot

Both boxes have the same background. Without `fixed`, each one would place it from its own edges: the disk of `html` would be centered on (222.5, 172.5), the one of the `body` on (205, 155). With `fixed`, both are on (240, 190), which is also the bottom right corner of the `body`. The `body` only shows the part of the disk that is inside its box: one quarter.

### 5. Two pairs of colors

`var(--a, …)` means "use `--a`, or what follows the first comma if there is none". The nested `*` only matches an element inside another one, so the `body` gets `--a` and `html` does not. `html` paints red on cream, the `body` paints yellow on blue, on top.

The variable holds more than a color: it carries the whole list, `#ffc145,74Q,#1d4866`.

## Golf notes

- `#db75` is a color with transparency: `#ddbb77` at one third. On the white page, it gives the cream of the target, which would take seven characters as `#f3e8d2`.
- One margin is enough for the two boxes because `fixed` cuts the link between the margin of `html` and the disk. So `45` is just half of the 90px the `body` needs on the left, and the three other values work the same way.
- `1Q` does two jobs in two characters: it makes the gradient a circle, and it is small enough to give the sharp edge.
- `74Q` is 69.92px, one character shorter than `70px`.
- The margins have no unit: without a doctype, the browser reads them as pixels.
- `background` comes last, after the nested rule. The code can stop at `#db75`: no `))`, no `}`, no `</style>`.
