---
title: "The same pink disc, 25 times bigger: three watches in 155 characters"
ref: 2025-09-20
permalink: /2025/09/20/the-same-pink-disc-25-times-bigger/
description: "How one radial gradient, zoomed differently on body and on three img, draws the discs and the rectangles of the September 20, 2025 CSS Battle target."
target: /assets/targets/2025-09-20.png
target_url: https://cssbattle.dev/play/5DLn67b60dPtr0qUsJWT
colors: ["#db5ead", "#492fb0"]
player: selenit
chars: 155
score: 691.3
match: 100
code: |
  <img r=30><img r=15><img><style>& *{background:radial-gradient(1q,#DB5EAD 53q,#492FB0)50%/26px;zoom:5;*{padding:3 1;margin:1.4-139%0 10.6;rotate:attr(r deg
---

The September 20 target shows three pink shapes on a purple background. They look like watches: each one is a disc crossed by a rectangle. The rectangle is upright on the left, tilted by 15° in the middle and by 30° on the right. Ilya Streltsyn writes a single gradient for everything. On the canvas, it draws three discs. In three empty img, the same disc is 25 times bigger, so big that it fills them with pink: these are the rectangles.

Use **Teaching colors** to tell the discs from the rectangles, and **Wide view** to follow the margins outside the canvas.

{% include animations/2025-09-20.html lang=page.lang %}

## The code, spaced out

```css
<img r=30><img r=15><img>       /* right, middle, left */
<style>
& * {                           /* everything inside html: body and the img */
  background:
    radial-gradient(1q, #DB5EAD 53q, #492FB0)  /* a pink disc on purple */
    50% / 26px;                 /* centered, in tiles 26px wide */
  zoom: 5;                      /* ×5 on body, ×25 on the img */
  * {                           /* the img only */
    padding: 3 1;               /* 2 × 6px, so 50 × 150px */
    margin: 1.4 -139% 0 10.6;   /* 35px, -444.8px, 0, 265px */
    rotate: attr(r deg          /* 30deg, 15deg, nothing */
```

## How it works

### 1. Two rules, four visible boxes

The browser adds html, head and body. The three img and the `<style>` tag end up in body. head and style are not displayed.

Outside any other rule, `&` matches html. So `& *` matches body and the three img, but not html. The nested `*` needs a parent that is already matched by `& *`: it matches the img, not body. The img follow both rules.

### 2. A disc on the canvas

html has no background, so the one of body goes to the whole canvas.

The gradient is a circle, with a radius of `1q`. The pink stops at `53q`, already past that radius. The purple has no position, so it would go to the end of the radius, `1q`. A stop cannot come before the previous one: it is moved to `53q` too. Pink and purple meet at the same place, and the edge is sharp. 1q is a quarter of a millimeter, about 0.945px, so 53q is about 50.08px.

`26px` is the width of a tile. The gradient has no height of its own, so the tile is as high as the canvas, 300px, and the disc is centered at y = 150.

### 3. The zoom widens the tile, not the disc

`zoom:5` makes the tile of body 5 × 26 = 130px wide. The disc does not follow. In my Chrome, on the canvas, `53q` stays at 50.08px. I checked with `20px` in place of `53q`: the discs are 40px wide, not 200px.

I also gave html a background of its own. The gradient of body then stays inside body, a box of 320 × 220px. There, the zoom applies to the disc too, and body is pink all over.

With `50%`, one tile is centered on x = 200. Its neighbors are 130px further on each side. The three discs are centered on x = 70, 200 and 330.

### 4. Rectangles made of the same disc

An img without an image has no size here. Its paddings give it 2 × 6px. It is in body, zoomed 5 times, and it has its own `zoom:5`: 5 × 5 = 25. The box is 50 × 150px.

In an img, the disc is zoomed as well: 25 × 50.08 is about 1,252px of radius. The corners of the box are only 79px away from its center. The edge of the disc is far outside, and the img is all pink. With `1px` in place of `53q`, the img show discs with a radius of 25px.

### 5. The line goes backward

The three img are on the same line. body has a margin of 5 × 8 = 40px, so the line starts at x = 40.

| margin | value | in px |
| --- | --- | --- |
| top | 1.4 | 25 × 1.4 = 35px |
| right | -139% | -1.39 × 320 = -444.8px |
| left | 10.6 | 25 × 10.6 = 265px |

A margin in % refers to the width of body, 320px, already zoomed. It is not multiplied by 25.

The first img starts at 40 + 265 = 305. Then each img moves the line by 265 + 50 − 444.8 = -129.8px. The next one lands to the left of the one before:

| img | left edge in Chrome | visible shape |
| --- | --- | --- |
| `r=30` | 305 | right |
| `r=15` | 175.2 | middle |
| no `r` | 45.4 | left |

These are the edges before the rotation. At the top, 40 + 35 = 75px. The boxes go from y = 75 to y = 225.

### 6. One angle per img

`attr(r deg` reads the attribute `r` and adds the unit `deg`. `r` is not an attribute of img, it is only there to carry a number. The first img turns by 30deg, the second by 15deg.

The third one has no `r`. The declaration gives nothing, and the computed value of `rotate` is `none`: the box stays upright.

A box turns around its center by default. All the centers are at y = 150, and less than half a pixel away from the centers of the discs.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| discs | 20 to 120, 150 to 250, 280 to 380 | 100 to 200 |
| left rectangle | 45 to 95 | 75 to 225 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The zoom lets one background do two jobs. Without it, `130px`, `padding:75 25`, `margin:67-477 0 297` and a `background:#DB5EAD` for the img take 168 characters. The shapes are in the same places, with 730 pixels that change on the edges. Without that second background (149 characters), the img draw discs over the discs: the rectangles are gone, and 8,346 pixels change.
- `attr()` keeps the angles in the HTML. With `rotate:30deg;+*{rotate:15deg;+*{rotate:0deg` and three plain img, the same picture takes 171 characters.
- The negative margin keeps the three img on one line. From left to right, with the img in the other order and `margin:1.4 3 0 .2`, the code takes 151 characters. But three times 130px do not fit in 320px: the third img goes to the next line, and 32,688 pixels change.
- The order of the img matters. With `<img><img r=15><img r=30>` and nothing else changed, the tilted rectangle is on the left, and 7,160 pixels change.
- `-139%` can touch the `0` that follows. With `-17.8`, a space is needed, and the same picture takes 156 characters.
- No space before the minus sign either. With the two spaces, `1.4 -139% 0 10.6`, the same picture takes 157 characters.
- `& *` leaves html out. With `*` alone (153 characters), html is zoomed too, and 35,149 pixels change.
- `1q` makes a circle and a sharp edge. Without it (152 characters), the gradient is an ellipse that fades to purple, and 88,509 pixels change. With `#492FB0 0` to get the sharp edge back (154 characters), the ellipse stays, and 23,433 pixels change.
- `53q` is one character shorter than `50px`, which changes 30 pixels.
- `50%` centers the tiles. With `0` (153 characters), the discs move 5px to the left, and 2,459 pixels change.
- The paddings and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 164 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 166 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 834 pixels differ from the target. All of them are on the edges of the discs and of the two tilted rectangles, less than 1px away from the ideal line. The upright rectangle has no wrong pixel on its straight edges.

The page must have no doctype. With one, the paddings and the margins without a unit are ignored, and 56,076 pixels change: the rectangles disappear. Adding `px` is not enough: html is then only 285px high, the discs move up by 7.5px, and 2,410 pixels change. The CSS Battle judge gives the official code a 100% match.
