---
title: "Each box starts 25px lower: four rising bars in 103 characters"
ref: 2025-03-30
permalink: /2025/03/30/each-box-starts-25px-lower/
description: "How four nested boxes, one padding and one shadow draw the four rising bars of the March 30, 2025 CSS Battle target."
target: /assets/targets/2025-03-30.png
target_url: https://cssbattle.dev/play/zLo2NHCDQAaTEcBdtCJq
colors: ["#e25c57", "#eddf5a"]
player: selenit
chars: 103
score: 749.87
match: 100
code: |
  <dl><p><style>*{box-shadow:-26q 0#EDDF5A;padding:25 25 0;margin:0-60}&{background:#E25C57;margin:25%265
---

The March 30 target shows four yellow vertical bars on a salmon red background. They stand on the same line, and each one is 25px taller than the one on its left, like a signal strength icon. Ilya Streltsyn uses four boxes, one inside the other. The same padding makes each box 25px shorter than its parent, and the same shadow draws one bar on the left of each box.

Use **Teaching colors** to see which box makes which bar, and **Wide view** to see the last box go past the canvas.

{% include animations/2025-03-30.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                          /* two more boxes, inside body */
<style>
* {                              /* html, body, dl and p */
  box-shadow: -26q 0#EDDF5A;     /* the bar: a copy, 24.57px to the left */
  padding: 25 25 0;              /* each child starts 25px lower */
  margin: 0-60                   /* and 60 − 25 = 35px further left */
}
& {                              /* html */
  background: #E25C57;           /* the canvas */
  margin: 25%265                 /* wins over 0-60: a box of 50 × 100px */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. dl goes into body, p into dl, and the `<style>` tag into p. head and style are not displayed. Four boxes are left, for four bars: html, body, dl and p.

`*` matches all of them. Outside any other rule, `&` matches html. Both rules set a margin on html, and `&` counts for no more than `*`. So the last one written wins: html gets `25%265`, and the three others keep `0-60`.

### 2. html is only its padding

A margin in percent counts on the width, even at the top and at the bottom: 25% of 400px is 100px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 100 = 100px.

For the width, 400 − 2 × 265 is negative. The content of html is 0px wide, and the box only keeps its two side paddings: 2 × 25 = 50px. It goes from x = 265 to x = 315.

### 3. Each box is 25px shorter

`padding:25 25 0` leaves 25px at the top and nothing at the bottom. So each child starts 25px below the top of its parent, and ends on the same line:

- body fills html in quirks mode: 100 − 25 = 75px;
- p is empty, so it is as high as its top padding: 25px;
- dl holds p under its own padding: 25 + 25 = 50px, just what is left inside body.

### 4. Each box starts 35px further left

The side padding of the parent pushes the child 25px inwards. The margin of -60px pulls it outwards. In the end, each box goes 60 − 25 = 35px past its parent, on both sides, so it is 70px wider.

| | x | y | size |
| --- | --- | --- | --- |
| html | 265 to 315 | 100 to 200 | 50 × 100px |
| body | 230 to 350 | 125 to 200 | 120 × 75px |
| dl | 195 to 385 | 150 to 200 | 190 × 50px |
| p | 160 to 420 | 175 to 200 | 260 × 25px |

### 5. The shadow is the bar

`box-shadow:-26q 0` makes a copy of the box, moved to the left. 1q is a quarter of a millimeter, about 0.945px, so 26q is 24.57px. A shadow is never painted under its own box. All that is left of the copy is the strip that sticks out on the left: 24.57px wide, and as high as the box.

The right edge of each bar is the left edge of its box. That is why the bars are 35px apart.

| bar | made by | x | y |
| --- | --- | --- | --- |
| 1st | p | 135.43 to 160 | 175 to 200 |
| 2nd | dl | 170.43 to 195 | 150 to 200 |
| 3rd | body | 205.43 to 230 | 125 to 200 |
| 4th | html | 240.43 to 265 | 100 to 200 |

### 6. Boxes you can see through

Three of the bars are partly inside other boxes. The one of html is behind body, dl and p, the one of body is behind dl and p, and the one of dl is behind p. These boxes are painted over the bars, but they have no background, so the bars stay visible. Only html has a background, and it goes to the whole canvas.

On the target, the bars go from x = 135 to 160, 170 to 195, 205 to 230 and 240 to 265. They start at y = 175, 150, 125 and 100, and all end at y = 200. Each one is 25px wide.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws the four bars. No bar has a size or a position of its own.
- The background is in the rule of html, not in the one of `*`. Placed in `*` (103 characters too), each box covers the bars behind it, only the top 25px of each bar are left, and 3,750 pixels change.
- `&` has to come after `*`. With the two rules swapped (103 characters too), html takes the margin `0-60`, the four boxes all start off the canvas, on the left, and no bar is left. 6,250 pixels change.
- `&` is shorter than `html`, which gives the same picture in 106 characters.
- The `0` of the padding keeps the bars on the same line. With `padding:25` (98 characters), the bars also grow downwards, 200px high for the tallest one, and 6,250 pixels change.
- `<dl>` is a box that can hold p. With `<div>`, the same picture takes 104 characters. With a second `<p>` in its place (102 characters), the two p are side by side in the tree, not one inside the other: the shortest bar is missing, and 625 pixels change.
- `25%` is as long as `100`, but the `%` needs no space after it. With `100 265`, the same picture takes 104 characters.
- `-26q` is one character shorter than `-25px`. With `-25px` (104 characters), the bars are exactly 25px wide, and 250 pixels change: the left column of each bar.
- The color is inside the shadow. With `color:EDDF5A` next to it, the same picture takes 109 characters.
- No space before the `#` of the shadow, nor before the minus sign of the margin. Each of these spaces gives the same picture in 104 characters.
- The paddings and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 111 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 112 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#e15c57`, not `#e25c57`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), no pixel then differs from the target. The left edge of each bar is 0.43px too far to the right, and the other edges are in place.

Hide the scrollbars: p goes 20px past the right side of the canvas. With visible scrollbars of 15px, the 25% count on 385px, and the bars end at y = 196.25 instead of 200.

The page must have no doctype. With one, the paddings and the margins without a unit are ignored, and no bar is left. With a doctype and `px`, the picture is the same again: the paddings alone give the four heights. The CSS Battle judge gives the official code a 100% match.
