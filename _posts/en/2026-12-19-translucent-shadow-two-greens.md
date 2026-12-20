---
title: "One translucent shadow, two greens: a pixel frame in 120 characters"
lang: en
ref: 2026-12-19
permalink: /2026/12/19/translucent-shadow-two-greens/
description: "How html, two box shadows and three empty paragraphs draw the December 19, 2026 CSS Battle target: a frame in two greens cut by three bands, where the dark green is a translucent black laid over the light one."
target: /assets/targets/2026-12-19.png
target_url: https://cssbattle.dev/play/SetshEyL8mHVkV0XsYb0
colors: ["#bce48c", "#6e983a", "#3a501e"]
player: koda_pig
chars: 120
score: 727.45
match: 100
code: |
  <p><p><p><style>&{margin:80 130;box-shadow:0 0 0 5vw#0007,0 0 0 5ch#6E983A;*{margin:0-48 25;height:30;background:#BCE48C
---

The December 19 target is a square frame of 220 × 220 in two greens on a light green background. Three horizontal bands are cut out of it, so only a bar at the top, a bar at the bottom and four small blocks on the sides are left. koda_pig draws it with `html`, two shadows and three empty paragraphs. The dark green is never written: it is a translucent black laid over the lighter green.

**Teaching colors** tells the boxes and the two shadows apart.

{% include animations/2026-12-19.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p>                         /* three empty paragraphs */
<style>
& {                              /* html */
  margin: 80 130;                /* box of 140 × 140 at (130, 80) */
  box-shadow:
    0 0 0 5vw #0007,             /* ring of 20px, black at 47% */
    0 0 0 5ch #6e983a;           /* ring of 40px */
  * {                            /* the body and the three p */
    margin: 0 -48 25;
    height: 30;
    background: #bce48c;
  }
}
```

## How it works

### 1. html is a 140 × 140 box

The page has no doctype, so it runs in quirks mode, where `html` fills the height of the canvas. `&` is `html`. With `margin:80 130`, it is 400 − 260 = 140 wide and 300 − 160 = 140 tall, at (130, 80): x from 130 to 270, y from 80 to 220. I measured it. It has no background, so you do not see it.

### 2. Two shadows make the frame

A shadow `0 0 0 s` has no offset and no blur: it is a ring of `s` pixels around the box. A `ch` is the width of a "0", 8px in the 16px font, so `5ch` is 40px: a green square of 220 × 220 at (90, 40), with the box in its middle.

`5vw` is 5% of 400 = 20px. The first shadow of the list is painted on top of the next ones, so this ring lies over the inner half of the green one. `#0007` is black with an opacity of 7/15, 47%, and it darkens the green: in my Chrome, `#6e983a` becomes rgb(58, 81, 31). The target has rgb(58, 80, 30); my local test finds no wrong pixel.

### 3. One background for the canvas

`*` nested in `&` targets the descendants of `html`: the `body` and the three `p`. `html` has no background, so the one of the `body` goes to the canvas, which becomes `#bce48c` under the shadows. The `body` itself is 236 × 30 at (82, 80): `margin:0 -48 25` widens it by 96. You do not see it, but its children take their width from it.

### 4. Three paragraphs erase the frame

Each `p` is empty, so `height:30` is what gives it a box: without it, 6,848 pixels are wrong. The margin is the same as the `body`'s: the `p` is 236 + 96 = 332 wide at x = 34, wider than the frame (x from 90 to 310). The 25 of bottom margin put them 55 apart: y = 80, 135 and 190.

They are painted after the shadows and have the same color as the canvas, so each one erases a band of the frame: y from 80 to 110, from 135 to 165 and from 190 to 220. What is left is the top bar (y from 40 to 80), the bottom bar (from 220 to 260) and, between the bands, four blocks of 20 × 25 on the sides. With only two `p`, the third band stays and 2,288 pixels are wrong.

## Golf notes

- `#0007` has 5 characters, the dark green `#3A501E` has 7. The dark green comes from the light one. I tried the solid color: 122 characters.
- `5ch` and `5vw` are shorter than `40px` and `20px`: with `40px` it is 121 characters.
- One `background` serves the canvas (through the `body`) and the three erasers.
- One `margin` serves the `body` and the `p`. In `0-48 25`, the minus sign is the separator between `0` and `-48`: no space needed.
- `<p><p><p>` is 9 characters: the spacing comes from the margin, not from content.
- The code ends inside the last declaration: no closing braces, no `</style>`.

The official code gives the same picture in my local Chrome: no wrong pixel against the target.
