---
title: "40% of two heights: two bands between checkered edges in 97 characters"
ref: 2025-06-15
permalink: /2025/06/15/40-percent-of-two-heights/
description: "How one checkered background, sized in percentages on html and on body, draws the two bands and the edge blocks of the June 15, 2025 CSS Battle target."
target: /assets/targets/2025-06-15.png
target_url: https://cssbattle.dev/play/Qx1UkyqCHWB3kxPMHxHq
colors: ["#334f9f", "#97ae41"]
player: h_blierzt
chars: 97
score: 758.69
match: 100
code: |
  <stylE>*{*{margin:50 0}background:42q 0/160%40%repeating-conic-gradient(#334F9F,25%,#97AE41 0 50%
---

The June 15 target shows two horizontal blue bands on an olive green background. Along the left and right edges, blue and green blocks take turns, and the colors are swapped there: blue where the center is green, green where the center is blue. H_Bliertz gives the same checkered background to html and to body. Its tile is 40% as high as the box. The two boxes do not have the same height, so the same code makes rows of 60px on one and rows of 40px on the other.

Use **Teaching colors** to tell the two checkerboards apart, and **Wide view** to see the tile leave the canvas.

{% include animations/2025-06-15.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  * {                           /* body, inside html */
    margin: 50 0                /* 200px high, from y = 50 */
  }
  background:
    42q 0                       /* first tile at x = 39.69px */
    / 160% 40%                  /* 640 × 120px, then 640 × 80px */
    repeating-conic-gradient(
      #334F9F,                  /* blue, from 0 */
      25%,                      /* a hint: no color of its own */
      #97AE41 0 50%             /* green, from 25% to 50% */
```

## How it works

### 1. Two boxes, two heights

`*` matches html, head and body. head is not displayed, so two boxes get the background.

The rule inside, `*{margin:50 0}`, only matches elements that are inside another one. html has no parent, so it keeps a margin of 0. body gets 50px at the top and at the bottom, and 0 on the sides.

The page has no doctype, so it is in quirks mode. There, html fills the window, and body fills html, minus its margins. In my Chrome, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 0 to 400 | 50 to 250 | 400 × 200px |

### 2. The same percentages, two tiles

In `background`, the position comes before the slash and the size comes after it. The size `160%40%` is a part of the box that has the background:

| | tile width | tile height |
| --- | --- | --- |
| html | 160% of 400 = 640px | 40% of 300 = 120px |
| body | 160% of 400 = 640px | 40% of 200 = 80px |

`42q` is 42 quarters of a millimeter. 1q is about 0.945px, so the tiles start at x = 39.69px, on both boxes. The `0` starts them at the top of the box: y = 0 for html, y = 50 for body.

### 3. Four cells in a tile

A conic gradient turns clockwise around a point, starting from the top. No point is given here, so it is the center of the tile. Each quarter of the turn fills one quarter of the tile:

| quarter | part of the tile | color |
| --- | --- | --- |
| 0 to 25% | top right | blue |
| 25 to 50% | bottom right | green |
| 50 to 75% | bottom left | blue |
| 75 to 100% | top left | green |

The list of colors stops at 50%. `repeating-` plays it again for the other half of the turn. The tile is a small checkerboard. Its cells are 320 × 60px on html, and 320 × 40px on body.

### 4. The 25% that stands alone

`25%` is between two commas, with no color. It is a color hint: it moves the middle of the blend between the blue and the green.

The green has a `0`. A position can't be lower than the one before it, so this `0` becomes 25%. The hint and the start of the green are at the same place, and there is no room left for a blend. The edge is sharp.

### 5. Three columns

The left half of the tile goes from x = 39.69 to x = 359.69. That is the center of the picture, 320px wide. Then comes the right half, and the canvas only shows its first 40px. On the left, the first 40px of the canvas are the end of the previous tile, so they are a piece of a right half too. That is why the two edges have the same colors.

### 6. Where the two checkerboards meet

body is painted over html and hides its middle. Only two strips of html are left, 50px each, at the top and at the bottom.

- The top strip is a piece of the first row of html (y = 0 to 60): blue on the edges, green in the center. The first row of body (y = 50 to 90) has the same colors.
- The bottom strip is a piece of the fifth row of html (y = 240 to 300), with the same colors again. So has the fifth row of body (y = 210 to 250).

So nothing shows at the joins, and the blocks in the corners are 50 + 40 = 90px high. The three other rows of body are the 40px rows of the picture. On the target, I measure:

| | x | y | color |
| --- | --- | --- | --- |
| bands | 40 to 360 | 90 to 130, 170 to 210 | blue |
| tall edge blocks | 0 to 40, 360 to 400 | 0 to 90, 210 to 300 | blue |
| short edge blocks | 0 to 40, 360 to 400 | 130 to 170 | blue |
| short edge blocks | 0 to 40, 360 to 400 | 90 to 130, 170 to 210 | green |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The percentages do the main work. With a height that is the same on both boxes, `160%40vh` and the space it then needs (99 characters), the rows of body are 60px high too, and 48,000 pixels change.
- Without the nested rule (83 characters), body only has the 8px margin of the browser. It is 284px high, and 30,952 pixels change.
- The nested `*` is three characters shorter than a separate rule. With `body{margin:50 0}` before `*{`, the same picture takes 100 characters.
- The nested rule comes first. After the background, its `}` can go, but the background then needs a `)` and a `;`. The same picture takes 98 characters.
- With `margin:50 0;` directly in the first rule (95 characters), html gets the margin too. It is only 200px high, body 100px, and 56,000 pixels change.
- The second value of the margin keeps body as wide as html. With `margin:50` (95 characters), body is 300px wide, its columns move, and 20,200 pixels change.
- The hint saves two characters. With `#334F9F 0 25%`, which gives the blue both of its positions, the same picture takes 99 characters. With `#334F9F 25%` (97 characters too), the pattern starts at 25%, no room is left for the blue, and the whole canvas is green in my Chrome.
- The `0` of `#97AE41 0 50%` makes the edge sharp. Without it (95 characters), the blue blends into the green, and 119,870 pixels change.
- `repeating-` is ten characters. With a plain `conic-gradient` and the colors written again, `,#334F9F 0 75%,#97AE41 0`, the same picture takes 111 characters. With neither (87 characters), the bottom left cell of each tile turns green, the two bands disappear, and 25,680 pixels change.
- `42q 0` needs its `0`. With `42q` alone (95 characters), the tiles are centered vertically in each box, and 60,000 pixels change.
- The size goes in the `background` shorthand. With a separate `background-size:160%40%`, the same picture takes 115 characters.
- No space after a `%`: `160%40%repeating-` is read as three values. With `160% 40%`, the same picture takes 98 characters.
- The margin has no unit: quirks mode reads it as pixels. With `50px`, the same picture takes 99 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 107 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 600 pixels differ from the target: the two columns of pixels at x = 39 and x = 359, from top to bottom. `42q` is 39.69px, a bit less than 40, so these pixels are a mix of the blue and the green. Each one is at most 33 levels out of 255 away from the target. With `40px` in place of `42q` (98 characters), no pixel differs.

The page must have no doctype. With one, the margin without a unit is ignored, html is only 8px high, and 88,400 pixels change. Adding `px` is not enough: html is 50px high, body has no height, and 60,000 pixels change. The CSS Battle judge gives the official code a 100% match.
