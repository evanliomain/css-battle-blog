---
title: "A window in every pill: a woven hash sign in 153 characters"
lang: en
ref: 2026-12-27
permalink: /2026/12/27/a-window-in-every-pill/
description: "How one border-shape rule with two shapes, turned four times by a quarter turn, weaves the four pills of the December 27, 2026 CSS Battle target."
target: /assets/targets/2026-12-27.png
target_url: https://cssbattle.dev/play/fWV5KsLdlFeVicMOkV4Z
colors: ["#dce8e4", "#5b2a86", "#d4af89"]
player: beo
chars: 153
score: 693.06
match: 100
code: |
  <dl><dt><dl><style>dl{color:D4AF89}&{background:#0532;*{color:5B2A86;height:284;rotate:90deg;border-shape:inset(57%87q 82px round 22q)inset(0 33vw 0 53vw
---

The December 27 target is a hash sign made of four pills, two purple ones standing and two beige ones lying down. They are woven: each pill passes over one neighbor and under the other, so none of them is on top of all the others. Beo draws all four with one rule. Each pill has a window cut in it, exactly where the pill below must show, and each one makes one more quarter turn than the one before.

Keep **Teaching colors** on to tell the four pills apart. **Wide view** shows the boxes when they turn out of the canvas.

{% include animations/2026-12-27.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><dl>              /* three boxes, one inside the other, in the body */
<style>
dl { color: D4AF89; }     /* the two dl: beige */
& {
  background: #0532;      /* html: the whole canvas */
  * {                     /* body, dl, dt, dl */
    color: 5B2A86;        /* purple, unless it is a dl */
    height: 284;          /* the height the body already has */
    rotate: 90deg;        /* adds up from one box to the next */
    border-shape:
      inset(57% 87Q 82px round 22Q)   /* the pill */
      inset(0 33vw 0 53vw)            /* minus the window */
```

## How it works

### 1. Four boxes in the same place

There is no doctype, so the page is in quirks mode. The `body` fills the canvas minus its default margins of 8px: 384 × 284, at (8, 8). The `dl`, the `dt` and the other `dl` are nested inside it. They are empty, so on their own they would be 0 tall. `height:284` gives them the height of the `body`.

A `dl` normally has a top margin of 16px. In quirks mode, the browser ignores it for the first element of the `body`. The inner `dl` has none, because it sits inside another list. So the four boxes match exactly, and they share the same center: (200, 150), the center of the canvas.

### 2. One pill

The first `inset()` says how far each side of the shape is from the side of the box:

| Side | Value | In px |
| --- | --- | --- |
| top | `57%` of 284 | 161.9 |
| right and left | `87q` | 82.2 |
| bottom | `82px` | 82 |

The pill is 219.6 × 40.1, from (90.2, 169.9) to (309.8, 210). `22q` is 20.8px, a little more than half its height, so the ends are full half circles.

### 3. One window

The second `inset()` keeps the full height of the box and cuts it on the sides: `53vw` is 212px on the left, `33vw` is 132px on the right. What remains is a column 40px wide, from x = 220 to x = 260.

When `border-shape` gets two shapes, the browser paints the area between them: the first one minus the second. So the pill is painted with a hole where the column crosses it. No border is declared. The paint uses the border color, which is the text color by default: that is why the code only sets `color`.

### 4. Four quarter turns

A rotation also turns everything inside the box. Each element adds its own 90°:

| Element | Total turn | Its pill | Its window shows |
| --- | --- | --- | --- |
| `body` | 90° | purple, left | the background |
| first `dl` | 180° | beige, top | the `body` |
| `dt` | 270° | purple, right | the first `dl` |
| second `dl` | 360° | beige, bottom | the `dt` |

The column is as far to the right of the center as the pill is below it, 20 to 60px. That is why, at every turn, the window falls exactly on the pill of the box before.

### 5. Closing the circle

A child is painted over its parent. Without windows, each pill would simply cover the one before. I removed them to see: three crossings out of four come out wrong. The windows of the two `dl` and of the `dt` fix those three.

The `body` has a window too, because it follows the same rule. It has nothing to show but the background. But the last pill, the one of the second `dl`, passes right over it and fills it. That is the fourth crossing.

## Golf notes

- `dl`, `dt`, `dl`: the tags alternate, so `dl{color:…}` is enough to color one pill out of two.
- `dl` is more specific than `*`, so its rule wins even though it comes first. The long rule can then come last and stay open: no `)`, no `}}`, no `</style>`.
- `D4AF89` and `5B2A86` do without their `#`: quirks mode accepts it in `color`.
- `#0532` is a green at 13% opacity over the white page. It gives `#dde8e4`, one step of red away from the target, and it is 2 characters shorter than `#DCE8E4`.
- `57%87q` and `)inset(` need no space.
- `87q` is one character shorter than `82px`, for a pill 0.2px shorter at each end.

## If you try it at home

`border-shape` is a recent property. I checked everything in Chrome 159. The edges of the pills are at most 0.2px away from the target, so a few of them are slightly blended there. The site scores it 100%.
