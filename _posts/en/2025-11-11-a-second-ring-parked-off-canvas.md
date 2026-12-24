---
title: "A second ring parked off canvas: a ring between two bars in 138 characters"
ref: 2025-11-11
permalink: /2025/11/11/a-second-ring-parked-off-canvas/
description: "How one repeating gradient and one shadow, shared by html and body, draw the ring and the two bars of the November 11, 2025 CSS Battle target."
target: /assets/targets/2025-11-11.png
target_url: https://cssbattle.dev/play/81oY2i4INFJNZIYBRkuT
colors: ["#050044", "#f3ead2", "#a4215d"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{background:radial-gradient(1q,#050044 53q,#F3EAD2 0 5lh,#050044)0-321q;margin:-54%50 90;box-shadow:0 5ch#A4215D;*{margin:0 20 160
---

The November 11 target shows a cream ring on a midnight blue background, between two plum pink bars. The top bar hides the top of the ring, and the ring just touches the bottom bar, which is wider. Ilya Streltsyn writes one gradient and one shadow, and both html and body get them. The ring of html shows on the canvas. body has a ring too, but it sits above the canvas, and only the blue around it is left to hide the top of the first one.

Use **Wide view** to see the ring of body, and **Teaching colors** to tell what comes from html and what comes from body.

{% include animations/2025-11-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  background: radial-gradient(
    1q,                         /* a tiny circle: 0.94px */
    #050044 53q,                /* blue up to 50.08px */
    #F3EAD2 0 5lh,              /* cream up to 90px in my Chrome */
    #050044                     /* blue after that */
  ) 0 -321q;                    /* 303.31px up, and it repeats */
  margin: -54% 50 90;           /* html: 300 × 426px */
  box-shadow: 0 5ch #A4215D;    /* a bar of 40px under each box */
  * {                           /* body */
    margin: 0 20 160            /* 260 × 266px */
```

## How it works

### 1. Two boxes that start above the canvas

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px, and html and body fill the height they are given, minus their margins.

The percentage of a margin is taken from the width, even at the top. `-54%` is -216px, out of 400px. So html starts 216px above the canvas, and it is 300 + 216 − 90 = 426px high.

The second `*` matches what is inside html. head and style are not displayed, so only body counts. It starts at the top of html, and it is 426 − 160 = 266px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 50 to 350 | -216 to 210 | 300 × 426px |
| body | 70 to 330 | -216 to 50 | 260 × 266px |

### 2. A ring from a gradient

The gradient has three colors: blue up to `53q`, cream from there to `5lh`, then blue. `q` is a quarter of a millimeter, so `53q` is 50.08px. `5lh` is five times the line height, 90px in my Chrome. The `0` in front of `5lh` is smaller than `53q`, so the cream starts right at `53q`, with a sharp edge.

The last blue has no position. It gets the default one, 100%, which is the radius of the gradient. `1q` makes that radius 0.94px. That is less than 90px, so the blue starts right at 90px, with a sharp edge as well.

### 3. The copy that lands on the canvas

The background of html goes to the whole canvas, but it is still sized and placed from the box of html. One tile is 300 × 426px, and its center is at (200, -3).

`-321q` moves it up by 303.31px, even further from the canvas. But a background repeats. The next tile is 426px lower, and its center is at −3 − 303.31 + 426 = 119.69px. That is the ring I see. No other copy reaches the canvas.

### 4. The bottom bar

`0 5ch` is a shadow moved down by 40px (`5ch` is five times the width of a 0), without any blur. A shadow is never painted under its own box, so only the part that sticks out shows. For html, that is a bar of 300 × 40px, from y = 210 to y = 250.

The ring stops just above it: 119.69 + 90 = 209.69px. The bar touches the ring and hides nothing.

### 5. body hides the top of the ring

body has the same gradient and the same `-321q`, but its tile is smaller, 260 × 266px. Its rings are 266px apart. One has its center at y = -120.31, so it goes from y = -210 to y = -30, all above the canvas. The next one would start at y = 55.69, and body stops at y = 50.

What is left of body on the canvas, from y = 0 to y = 50, is plain blue. The ring of html starts at y = 29.69: body covers its top. With `background:none` on body, 1,658 pixels change, all between y = 29 and y = 50.

The shadow of body makes the top bar, from y = 50 to y = 90. It hides the ring for 40 more px.

On the target, I measure:

| | x | y | drawn by |
| --- | --- | --- | --- |
| top bar | 70 to 330 | 50 to 90 | shadow of body |
| ring, visible part | 110 to 290 | 90 to 210 | background of html |
| bottom bar | 50 to 350 | 210 to 250 | shadow of html |

The center of the ring is at (200, 120). Its hole has a radius of 50px, and its outer edge a radius of 90px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient and one shadow are written once and used twice. With the shadow in the inner rule only (138 characters too), html loses its bar, and 12,000 pixels change.
- `1q` gives the last color its place. With `circle` instead, the last blue needs a `0`, and the same picture takes 144 characters. Without any size (135 characters), the gradient becomes an ellipse, the last blue moves far away, and 81,626 pixels change.
- The position has to suit two tiles. `0 130q` (138 characters too) puts the ring of html at y = 119.83, almost the same place. But it puts a ring of body at y = 39.83, and 4,564 pixels change.
- The height of html keeps the copies apart. With `margin:0 50 90` and `0 16q` (135 characters), the ring of html is in about the same place, but html is only 210px high and body 50px. Pieces of other rings show at the top and at the bottom: 10,534 pixels change.
- The 160 on body cannot go. With `margin:0 20` (134 characters), body is as high as html, the top bar is gone, the whole ring shows, and 12,058 pixels change.
- `-54%50` needs no space after the `%`. With `-216 50`, the same picture takes 139 characters.
- A minus sign can follow a number directly, as in `0-321q`, and a `#` can follow a unit, as in `5ch#A4215D`. With a space written at these two places, one after the `%` and one before the `0` of `0-321q`, the same picture takes 142 characters.
- `5lh` is one character shorter than `90px`, and `5ch` one shorter than `40px`. Each of these gives the same picture in 139 characters. `50px` in place of `53q` takes 139 characters too, and 24 pixels change.
- The `0` before `5lh` saves writing `53q` a second time. With `53q` there, the same picture takes 140 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 140 characters.
- The margins have no unit. With `px`, the same picture takes 146 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 426 pixels differ from the target. They are all on the two edges of the ring, less than 1px away from the curve. The bars are identical. With `50px`, `90px`, `303px` and `40px` in place of `53q`, `5lh`, `321q` and `5ch`, 300 pixels still differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 40,990 pixels change. Adding `px` is not enough: body has no height left, html is only 160px high, and 48,176 pixels change. With `height:426px` on html and `height:266px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
