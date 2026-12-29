---
title: "One shadow, four disks: a diamond of dots in 161 characters"
lang: en
ref: 2026-12-28
permalink: /2026/12/28/one-shadow-four-disks/
description: "How four nested boxes, each a quarter turn from the last, draw twelve disks with three shadows in the December 28, 2026 CSS Battle target."
target: /assets/targets/2026-12-28.png
target_url: https://cssbattle.dev/play/pAjVEyTVVVErLlFXUVcL
colors: ["#19262f", "#f2fbcf", "#b5df4d", "#6a9a3b"]
player: evanliomain
chars: 161
score: 686.23
match: 100
code: |
  <dl><p><style>*{offset:ray(0deg);background:#19262f;color:6a9a3b;box-shadow:0 0 0 26q#f2fbcf,53q 0 0 18q#b5df4d,53q 53q 0 9q,25vw 0 0 9q;border-shape:circle(.3vw
---

The December 28 target is a diamond of thirteen disks: a big cream one in the center, four light green ones around it, eight small dark green ones on the edge. I draw it with four boxes that share the same center and each make one more quarter turn. A shadow written once then lands in four different places, so three shadows are enough for the twelve disks around the center.

Keep **Teaching colors** on to see which box paints which disk. **Wide view** shows the boxes when they turn out of the canvas.

{% include animations/2026-12-28.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                     /* two empty boxes, inside the body */
<style>
* {                         /* html, body, dl, p */
  offset: ray(0deg);        /* centered on its parent, turned by -90deg */
  background: #19262f;      /* html: the whole canvas */
  color: 6a9a3b;            /* the color of the last two shadows */
  box-shadow:
    0 0 0 26q #f2fbcf,      /* the center */
    53q 0 0 18q #b5df4d,    /* 4 light green disks */
    53q 53q 0 9q,           /* 4 dark green disks, on the diagonals */
    25vw 0 0 9q;            /* 4 dark green disks, at the tips */
  border-shape: circle(.3vw /* each box becomes a dot */
```

## How it works

### 1. Four boxes, one center

`html` is 400 × 300 and the `body` 384 × 284, because of its default margin of 8px. The `dl` and the `p` are empty: they are 384 wide and 0 tall, and on their own they would sit at the top of the `body`.

`offset` is made to move an element along a path. Here the path is a ray that starts from the center of the parent box, and the element does not move along it: it stays at the start. So its center lands on the center of its parent. From one box to the next, all four end up centered on (200, 150), and none of them needs a margin.

### 2. A quarter turn each

An element on a path also turns to face the direction of the path. `0deg` is a ray that goes up, so the right side of the box now points up: this is a turn of −90°. A box also turns everything it contains, so the angles add up:

| Element | Total turn | Its right side points |
| --- | --- | --- |
| `html` | −90° | up |
| `body` | −180° | left |
| `dl` | −270° | down |
| `p` | −360° | right |

### 3. A dot instead of a box

`border-shape:circle(.3vw)` gives each box the shape of a disk with a radius of 1.2px, at its center. The size of the box no longer matters, and that is why a `dl` and a `p` that are 0 tall work as well as the others.

The background of `html` is not cut by this shape: the browser gives it to the whole canvas.

### 4. Shadows that grow

The fourth number of a shadow is its spread. On a disk, it adds to the radius:

| Shadow | Moves by | Radius | In the target |
| --- | --- | --- | --- |
| cream | 0 | 1.2 + 24.6 = 25.8px | 26px |
| light green | 50.1px | 1.2 + 17 = 18.2px | 18px |
| dark green, diagonals | 50.1px and 50.1px | 1.2 + 8.5 = 9.7px | 10px |
| dark green, tips | 100px | 1.2 + 8.5 = 9.7px | 10px |

So a dot of a single size makes disks of three sizes.

### 5. One shadow, four places

A shadow turns with its box. `53q 0` means "50px to the right" for each box, but the four right sides point up, left, down and right. The same shadow gives four disks.

`53q 53q` works the same way with a corner of the box: to the right, then down. `25vw 0` is the second shadow, twice as far. The cream shadow does not move, so its four copies are painted in the same place.

## Golf notes

- `<dl><p>` adds the two missing levels in 7 characters.
- `53q` is 50.08px, one character shorter than `50px`. `25vw` is exactly 100px.
- The last two shadows have no color: they take the one of `color`, which does without its `#` in quirks mode.
- The radius of the dot counts in every disk. With 1.2px, the four spreads can be written in `q`.
- The rule stays open: no `)`, no `}`, no `</style>`.

## If you try it at home

`border-shape` is a recent property. I checked everything in Chrome 159. If you zoom in on the center, you will see a small dark dot: a shadow is never painted under its own shape, so the 1.2px disk stays the color of the background. The radii are also at most 0.3px away from the target. The site scores it 100%.
