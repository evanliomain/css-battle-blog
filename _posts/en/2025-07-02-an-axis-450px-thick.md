---
title: "An axis 450px thick, cut to 10px: a bar chart in 139 characters"
ref: 2025-07-02
permalink: /2025/07/02/an-axis-450px-thick/
description: "How one empty box and six shadows draw the axes and the three bars of the July 2, 2025 CSS Battle target, with a pale shadow that cuts what goes too far."
target: /assets/targets/2025-07-02.png
target_url: https://cssbattle.dev/play/qoEpGLPxUTEkKY6uWqNX
colors: ["#eff8ff", "#eff8fe", "#4f77ff"]
player: ludvig
chars: 139
score: 706.34
match: 100
code: |
  <STYLE>&{background:#19F1;color:4F77FF;margin:50 90%40-20;box-shadow:11q 0,2in 4in 0 58vh#EFF8FE,201q 80vw 0 30vw,25vw 64q,201q 0,70vw 25vw
---

The July 2 target shows a bright blue bar chart on a very pale blue background. There is a thin vertical axis on the left, a horizontal axis at the bottom, and three bars of different heights. The middle one is the tallest. Ludvig draws all of it with the shadows of html. Five shadows are blue, and three of them go down too far. A sixth one, in the color of the background, cuts them all at the same height.

Use **Wide view** to see how far the shadows go below the canvas, and **Teaching colors** to tell them apart.

{% include animations/2025-07-02.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
& {                             /* html */
  background: #19F1;            /* a blue with an opacity of 1/15 */
  color: 4F77FF;                /* the color of the shadows that have none */
  margin: 50 90%40-20;          /* html: 60 × 210px, from x = -20 */
  box-shadow:
    11q 0,                      /* the vertical axis */
    2in 4in 0 58vh#EFF8FE,      /* the pale shadow: hides all below y = 260 */
    201q 80vw 0 30vw,           /* the horizontal axis: 300 × 450px */
    25vw 64q,                   /* the left bar */
    201q 0,                     /* the middle bar */
    70vw 25vw                   /* the right bar */
```

## How it works

### 1. A pale blue made from a bright one

`#19F1` is a color with four digits. The first three give `#19F`, a bright blue. The last one is the opacity: 1 out of 15. Over the white page, my Chrome paints `#eff8ff`. The background of html goes to the whole canvas.

The pale shadow is `#EFF8FE`. Only the last digit differs, by one level of blue out of 255. On the target, the background is `#eff8fe` everywhere.

### 2. A box that starts off canvas

The margins are, in order: 50px at the top, 90% on the right, 40px at the bottom and -20px on the left. The percentage is taken from the 400px of the canvas, so 90% is 360px.

- Width: 400 − 360 + 20 = 60px. html goes from x = -20 to x = 40.
- Height: the page has no doctype, so it is in quirks mode, where html fills the height of the window minus its margins. 300 − 50 − 40 = 210px, from y = 50 to y = 260.

60px is the width of a bar. 210px is the height of the vertical axis. And x = 40 is where this axis starts.

### 3. The shadow next to the box

A shadow without a spread has the size of its box. The browser never paints it under the box itself, even when the box is see-through.

`11q 0` moves the shadow to the right by 11 quarters of a millimeter. 1q is 0.945px, so that makes 10.39px. Only the strip that sticks out of html shows: this is the vertical axis.

### 4. Three copies for the three bars

These three shadows are 60 × 210px too. Only their offset changes:

| | offset | x | y |
| --- | --- | --- | --- |
| `25vw 64q` | 100px, 60.47px | 80 to 140 | 110.47 to 320.47 |
| `201q 0` | 189.92px, 0 | 169.92 to 229.92 | 50 to 260 |
| `70vw 25vw` | 280px, 100px | 260 to 320 | 150 to 360 |

They all have the same height. The lower they start, the shorter they look, once their feet are hidden.

### 5. The horizontal axis is a big block

`201q 80vw 0 30vw` has four lengths: the two offsets, the blur, and the spread. The spread of 30vw, 120px, makes the shadow grow on every side:

- width: 60 + 2 × 120 = 300px, from x = 49.92 to x = 349.92;
- height: 210 + 2 × 120 = 450px, from y = 250 to y = 700.

300px is the length of the horizontal axis after the vertical one. The height is far too much: the target only shows 10px of it.

### 6. The pale shadow cuts everything at y = 260

The first shadow of the list is painted on top, the last one at the bottom. The pale one is second. So it goes over the block and the bars, but under the vertical axis, which ends at y = 260 anyway.

`58vh` is 174px. The pale shadow is 408 × 558px:

- x: from -20 + 192 − 174 = -2 to 406, wider than the canvas;
- y: from 50 + 384 − 174 = 260 to 818.

It hides all that goes below y = 260. 10px of the block are left, and the bars seem to stand on them.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| vertical axis | 40 to 50 | 50 to 260 | 10 × 210px |
| horizontal axis | 50 to 350 | 250 to 260 | 300 × 10px |
| left bar | 80 to 140 | 110 to 250 | 60 × 140px |
| middle bar | 170 to 230 | 50 to 250 | 60 × 200px |
| right bar | 260 to 320 | 150 to 250 | 60 × 100px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- A shadow without a color takes the one of `color`. So the blue is written once for five shadows. With `#4F77FF` in each of them and no `color`, the same picture takes 161 characters.
- `color:4F77FF` has no `#`: quirks mode accepts it there. With the `#`, the same picture takes 140 characters. `background` does not have this tolerance: with `19F1` (138 characters), the canvas stays white.
- `#19F1` is two characters shorter than `#EFF8FE`. With `background:#EFF8FE` (141 characters), 72,500 pixels change, all by one level of blue.
- The pale shadow needs its own color. With `#19F1` there too (137 characters), it is see-through: the blue stays visible below y = 260, and 16,000 pixels change.
- Without the pale shadow (117 characters), the block and the bars go down to the bottom of the canvas. Here too, 16,000 pixels change: the whole band of 400 × 40px.
- Its place in the list matters. In last position (139 characters too), it goes under the others, and 12,040 pixels change.
- The `0` before `58vh` is the blur. Without it (137 characters), `58vh` becomes the blur, there is no spread left, and my render is the same as without the pale shadow.
- Without the blur and the spread of the block, `201q 80vw` (132 characters), the horizontal axis disappears, except for the feet of the bars, and 1,210 pixels change.
- The -20px make html 60px wide, like the bars. With 0 on the left (138 characters), html and its three bars are 40px wide, and 9,920 pixels change.
- The 40px at the bottom stop html and the vertical axis at y = 260. With 0 (138 characters), both go down to the bottom of the canvas, and 2,040 pixels change.
- No space is needed after a `%` or before a minus sign: `90%40-20`. With `360 40-20`, the same picture takes 140 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 146 characters.
- `q`, `in`, `vw` and `vh` give short lengths: `2in` is 192px, `201q` is about 190px. With all the shadows in whole `px`, the code takes 153 characters, and 680 pixels change, all on the edges.
- `&` alone matches html. With `html{`, the same picture takes 142 characters.
- No space before the `#` of the pale shadow. With it, the same picture takes 140 characters.
- Nothing is closed at the end. With `}</STYLE>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 72,780 pixels differ from the target. 72,100 of them are the background, `#eff8ff` instead of `#eff8fe`: one level of blue. The 680 others are on the edges that do not fall on a whole pixel. These edges are less than 0.5px away from the ones of the target. With the shadows in whole `px`, the shapes are exactly in place, and only the level of blue still differs.

The page must have no doctype. With one, `color` without a `#` and the margins without a unit are ignored: the shadows turn black, and 45,551 pixels change. Adding the `#` and the `px` is not enough: html is only 8px high, and 27,374 pixels change. The CSS Battle judge gives the official code a 100% match.
