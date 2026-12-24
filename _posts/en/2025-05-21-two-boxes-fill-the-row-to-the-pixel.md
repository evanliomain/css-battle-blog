---
title: "Two boxes fill the row to the pixel: a red cross and four bars in 128 characters"
ref: 2025-05-21
permalink: /2025/05/21/two-boxes-fill-the-row-to-the-pixel/
description: "How one outline shared by six boxes, and four floats that fit two per row, draw the red cross and the four bars of the May 21, 2025 CSS Battle target."
target: /assets/targets/2025-05-21.png
target_url: https://cssbattle.dev/play/DBzBme8qh4CaDBy9PrBC
colors: ["#eddf5a", "#c53025"]
player: levito
chars: 128
score: 718.1
match: 100
code: |
  <p><p><p><p><style>*{margin:25-32;outline:53q solid#EDDF5A;background:#C53025;p{float:left;zoom:.8;margin:-130 75 280;padding:90
---

The May 21 target shows a red cross on a yellow background. Its horizontal bar takes the full width, and its vertical bar is shorter. Four red bars, above and below, start from the left and right edges. Veit Lehmann gives the same red background and the same yellow outline to html, to body and to four empty p. The p are placed two per row, and body is just wide enough for that. The cross is the gap that their outlines leave.

Use **Teaching colors** to tell the outlines apart, and **Wide view** to see how far the boxes go past the canvas.

{% include animations/2025-05-21.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p><p>                    /* four empty boxes, side by side in body */
<style>
* {                             /* html, body and the four p */
  margin: 25 -32;               /* html and body: wider than the canvas */
  outline: 53q solid#EDDF5A;    /* all the yellow, 50px */
  background: #C53025;          /* all the red */
  p {
    float: left;                /* two per row */
    zoom: .8;                   /* the outline of p becomes 40px */
    margin: -130 75 280;        /* zoomed: -104px, 60px, 224px */
    padding: 90                 /* a 180px square, zoomed: 144px */
```

## How it works

### 1. Six boxes, one rule

Each `<p>` closes the one before it, so the four p are next to each other in body. The `<style>` tag ends up in the last one, and it is not displayed. That makes six visible boxes: html, body and four p.

`*` gives them all a red background and a yellow outline. An outline is drawn around the box and takes no room: it moves nothing. `53q` is 50.08px, and Chrome draws it 50px thick.

| | x | y | size | outline |
| --- | --- | --- | --- | --- |
| html | -32 to 432 | 25 to 578 | 464 × 553px | 50px |
| body | -64 to 464 | 50 to 250 | 528 × 200px | 50px |
| p, first row | -4 to 140, 260 to 404 | -54 to 90 | 144 × 144px | 40px |
| p, second row | -4 to 140, 260 to 404 | 210 to 354 | 144 × 144px | 40px |

### 2. body, a red strip between two yellow ones

The red background of html goes to the whole canvas.

html and body both have margins of 25px at the top and at the bottom, and -32px on the sides. They add up. body is 400 + 4 × 32 = 528px wide. The page has no doctype, so it is in quirks mode, and body fills the height that is left: 300 − 4 × 25 = 200px, from y = 50 to y = 250.

The outline of body is 50px thick, so it fills the 50px above and the 50px below. The outline of html also shows, over the top 25px of the canvas, in the same yellow.

### 3. A p, reduced by the zoom

p is empty. A padding of 90px on every side makes it a 180px square. `zoom:.8` reduces everything: the box is 0.8 × 180 = 144px wide, the outline is 40px thick, and the side margins go from 75 to 60px.

The outline of p comes from the same declaration as the others. Only the zoom makes it thinner.

### 4. Two per row, to the pixel

Across, a p takes 60 + 144 + 60 = 264px. Two of them take 528px, exactly the width of body. The third one does not fit any more, so it goes to the next row.

Going down, the margins are -104px at the top and 224px at the bottom. The step from one row to the next is -104 + 144 + 224 = 264px, the same as across.

The first row starts at 50 − 104 = -54, and the second one at -54 + 264 = 210.

### 5. The outline of body cuts the p

The p stick out of body by 104px, at the top and at the bottom. But the outline of body is painted after them. I checked it with a different color for each box: from y = 0 to y = 50, and from y = 250 to y = 300, no p shows.

So the p show from y = 50 to y = 90, and from y = 210 to y = 250. These are the four bars, 40px high.

### 6. The cross is a gap

Between two p of the same row, there are 264 − 144 = 120px. The two outlines take 40px each, and 40px of red are left in the middle. The step is the same going down, so there are 40px left between the rows too.

The red of body shows in these two gaps. The outline of body stops the vertical one at y = 50 and y = 250.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| horizontal bar | 0 to 400 | 130 to 170 | 400 × 40px |
| vertical bar | 180 to 220 | 50 to 250 | 40 × 200px |
| top bars | 0 to 140, 260 to 400 | 50 to 90 | 140 × 40px each |
| bottom bars | 0 to 140, 260 to 400 | 210 to 250 | 140 × 40px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline is written once, for all the boxes. With a separate rule, `body,p{outline:…}`, the same picture takes 135 characters.
- `zoom:.8` sets the thickness of the p outline without a second value. Without the zoom, with `outline-width:5ch;margin:-104 60 224;padding:72` on p, the same picture takes 138 characters.
- Without the zoom and with nothing in its place (120 characters), each p takes 330px across. Only one fits per row, and 39,070 pixels change.
- The -32 of `*` and the 75 of p go together. With 76 (128 characters too), a p takes 265.6px, there is only one per row, and 17,840 pixels change. With -31 (128 characters too), body is only 526px wide, there is one p per row again, and 18,080 pixels change.
- With -33 (128 characters too), two p still fit, but they are 2px further to the left. 960 pixels change.
- Without `float:left` (117 characters), each p takes a whole row, and 39,600 pixels change.
- The 280 is the bottom margin. Without it (124 characters), the bottom margin is -130 too, the four p land on the same spot, and 26,400 pixels change.
- `padding:90` gives the width and the height at once. With `height:180;width:180`, the same picture takes 138 characters.
- `53q` is one character shorter than `50px`. With `50px`, the same picture takes 129 characters.
- The p are not closed. With `</p>` after the first three, the same picture takes 140 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 141 characters.
- No space before the minus sign of `25-32`, and none before the `#` of the outline. Each space would add one character for the same picture.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 63,360 pixels change. Adding `px` is not enough: body no longer fills the height and is 0px high, and 29,200 pixels change. The CSS Battle judge gives the official code a 100% match.
