---
title: "The pink waits for half a turn: eight squares in 127 characters"
ref: 2025-07-03
permalink: /2025/07/03/the-pink-waits-for-half-a-turn/
description: "How one two-color tile, painted by html and again by body half a tile later, draws the pink and red squares of the July 3, 2025 CSS Battle target."
target: /assets/targets/2025-07-03.png
target_url: https://cssbattle.dev/play/PotoXFjM1AAznqipNoIy
colors: ["#b44141", "#f7bed9", "#ce636f"]
player: ludvig
chars: 127
score: 719.23
match: 100
code: |
  <STYLE>*{height:80;background:conic-gradient(#B44141,50%,#F7BED9 0)repeat-x 0/40vw#CE636F;*{margin:80;border-radius:0 0 5ch 5ch
---

The July 3 target shows eight squares in the upper part of a rose red background. Five of them, pale pink and brick red in turn, make a row along the top edge. The three others make a block just below, with the colors swapped and two rounded bottom corners. Ludvig draws everything with one background, given to html and to body. It is a tile cut in half by a conic gradient, and it only repeats sideways.

Use **Teaching colors** to see the outlines of html and body, and **Wide view** to see the tile that goes past the canvas.

{% include animations/2025-07-03.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                             /* html and body */
  height: 80;                   /* also the height of the tile */
  background:
    conic-gradient(
      #B44141,                  /* red from the top */
      50%,                      /* no pink before half a turn */
      #F7BED9 0                 /* then pink */
    )
    repeat-x                    /* sideways only */
    0/40vw                      /* tiles 160px wide, from the left edge */
    #CE636F;                    /* the canvas */
  * {                           /* body */
    margin: 80;                 /* from (80, 80) to (320, 160) */
    border-radius: 0 0 5ch 5ch  /* 40px in my Chrome, bottom corners */
```

## How it works

### 1. One rule for two boxes

`*` matches every element. Inside it, the second `*` means "an element inside another one", so it matches body but not html. The browser also adds head, and the `<STYLE>` tag goes in it, but neither is displayed.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 80 | 400 × 80px |
| body | 80 to 320 | 80 to 160 | 240 × 80px |

The two boxes have the same height. body has a margin of 80px, so it is 400 − 2 × 80 = 240px wide, and it starts right where html ends.

### 2. The 50% pushes the pink

A conic gradient turns clockwise around the center of the tile, starting from the top. This one has two colors, and a lone `50%` between them. That is a color hint: a position without a color.

The pink is written with a position of 0. But in a gradient, a position cannot be smaller than the ones before it. The pink is pushed to the hint, at 50%. The hint and the pink are now at the same place, so there is no room for a blend: the red stays plain up to there, and the pink takes the rest. Half a turn from the top is the right half of the tile. So the red is on the right, and the pink on the left.

I checked with other values:

- with `25%`, the pink starts at a quarter of a turn, and the bottom right quarter of each tile turns pink;
- without the hint, `conic-gradient(#B44141,#F7BED9 0)`, the pink starts at 0 and there is no red left;
- without the 0 of the pink, the red blends into the pink all around the tile.

### 3. A tile as high as its box

In `0/40vw`, the 0 is the position and `40vw` is the width of the tile: 40% of 400px, so 160px. The height is not given. A gradient has no size of its own, so it takes the height of the box: 80px. Each half of the tile is an 80 × 80px square.

In 400px, there is room for two and a half tiles. That makes five squares: pink, red, pink, red, pink.

### 4. A background bigger than html

html is the root of the page, so its background is painted on the whole canvas, not only on its 80px. But the tile is still measured on html: it stays 80px high.

By default, the tiles would also repeat downwards, and fill the canvas with columns. `repeat-x` only repeats them sideways. There is a single row, at the top, and `#CE636F` fills the 220px below.

### 5. body starts half a tile later

body has the same background, but its tiles start from its own left edge, at x = 80. That is half a tile further than those of html. So the pink of body lands below a red square, and its red below a pink one. body has room for a tile and a half: pink, red, pink.

The color `#CE636F` is behind the tiles of body too, but they hide it. I made it green on body only: no pixel changes.

### 6. Two round corners

`border-radius:0 0 5ch 5ch` goes around the box from the top left corner. The two top corners stay square, and the two bottom ones get `5ch`. `ch` is the width of a 0. In my Chrome, `5ch` is 40px, half the height of body. The background of html shows in the cut corners: `#CE636F` again.

On the target, the vertical edges are at x = 80, 160, 240 and 320, and the horizontal ones at y = 80 and y = 160.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- A conic gradient cuts the tile in two without an angle. With `linear-gradient(90deg,#F7BED9 50%,#B44141 0)`, the same picture takes 134 characters.
- The 0 of the pink costs two characters with its space. Without it (125 characters), the colors blend, and 50,418 pixels change.
- The height is written once, for html, body and the tile. Without it (117 characters), html fills the 300px of the page, and so does its tile. body gets higher too, and 69,578 pixels change.
- The tile only has a width. With `40vw 80px`, the same picture takes 132 characters.
- `repeat-x` and its space take 9 characters. Without them (118 characters), the tiles go down to the bottom, and 69,572 pixels change.
- A single 0 is enough before the slash. With `0 0/40vw`, the same picture takes 129 characters.
- The color comes last, because a `#` needs no space before it. With the color right after the gradient, `#CE636F repeat-x 0/40vw`, the same picture takes 128 characters.
- `40vw` is one character shorter than `160px`: with `160px`, the same picture takes 128 characters. With `40px` in place of each `5ch`, it takes 129.
- The two zeros of the corners are needed. With `border-radius:5ch` (119 characters), the top corners of body are round too, and 772 pixels change.
- The second rule is nested in the first. With the two rules side by side, `*{…}* *{…`, the same picture takes 129 characters.
- The height and the margin have no unit: without a doctype, the browser reads them as pixels. With `px`, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}</STYLE>` added, the same picture takes 137 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#ce626f`, not `#ce636f`. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 23 pixels then differ from the target. All of them are on the two round corners, less than 0.5px away from the curve. The straight edges are at the same place.

The page must have no doctype. With one, the height and the margin without a unit are ignored: only 8px of the row are left at the top, and 47,362 pixels change. With `px` added to both, the picture is the same with or without a doctype. The CSS Battle judge gives the official code a 100% match.
