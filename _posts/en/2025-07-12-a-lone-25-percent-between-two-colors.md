---
title: "A lone 25% between two colors: six rectangles and two bars in 117 characters"
ref: 2025-07-12
permalink: /2025/07/12/a-lone-25-percent-between-two-colors/
description: "How one repeated conic gradient, with a bare 25% between its two colors, draws the six rectangles and the two bars of the July 12, 2025 CSS Battle target."
target: /assets/targets/2025-07-12.png
target_url: https://cssbattle.dev/play/zGV15jqNGthtIZSLT0KV
colors: ["#504b72", "#fffbcc"]
player: almostvanished
chars: 117
score: 731.15
match: 100
code: |
  <style>&{border:solid+5ch#504B72;background:repeating-conic-gradient(at 25vw 75%,#504B72,25%,#FE03 0 50%)0 0/55vw 5pc
---

The July 12 target shows six very pale yellow rectangles on a purple-gray background, in two columns of three. In the center, two thin bars sit at the height of the gaps between the rows. They touch the rectangles only at the corners. Almost Vanished draws everything with one small tile, repeated. A conic gradient cuts the tile into four parts, and a `25%` written alone between the two colors keeps the edges sharp.

Use **Wide view** to see the second column of tiles leave the canvas, and **Teaching colors** to tell the purple of the border from the purple of the gradient.

{% include animations/2025-07-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                               /* html */
  border: solid+5ch#504B72;       /* 40px in my Chrome */
  background:
    repeating-conic-gradient(
      at 25vw 75%,                /* the center: 100px, 60px */
      #504B72,                    /* purple, from 0 */
      25%,                        /* a hint: no color of its own */
      #FE03 0 50%)                /* pale yellow, from 25% to 50% */
    0 0 / 55vw 5pc                /* tiles of 220 × 80px */
```

## How it works

### 1. A border on the page

`&`, outside any other rule, matches html. The page has no doctype, so it is in quirks mode, and html fills the canvas: 400 × 300px.

`5ch` is five times the width of a 0. In my Chrome, that is 40px. The inside of the border is then 320 × 220px, from x = 40 to 360 and from y = 40 to 260. That is exactly the frame of the six rectangles on the target.

### 2. A tile of 220 × 80px

`55vw` is 55% of the 400px of the canvas: 220px. `5pc` is 5 × 16 = 80px. `0 0` puts the first tile in the top left corner of the inside of the border, at (40, 40). The others repeat from there.

### 3. Four parts around a point

A conic gradient turns around a point, clockwise, starting from the top. Here the point is at `25vw 75%` in the tile: 100px from the left, and 75% of 80px, so 60px from the top. Each quarter of the turn fills one part of the tile:

| quarter | part of the tile | size | color |
| --- | --- | --- | --- |
| 0 to 25% | top right | 120 × 60px | purple |
| 25 to 50% | bottom right | 120 × 20px | yellow |
| 50 to 75% | bottom left | 100 × 20px | purple |
| 75 to 100% | top left | 100 × 60px | yellow |

The list of colors only describes the first half of the turn. `repeating-` plays it again for the second half. So one tile holds a rectangle and a bar, and they touch at the center of the gradient.

### 4. The 25% that stands alone

`25%` is between two commas, with no color. It is a color hint: it moves the middle of the blend between the two colors around it.

The next color has a `0`. A position can't be lower than the one before it, so this `0` becomes 25%. The hint and the start of the yellow are at the same place, and no room is left for a blend. The purple stays plain up to 25%, and the yellow starts right there. With `10%` in place of `25%`, the yellow starts at 10% of the turn.

The purple has no position, so it starts at 0. That matters in a repeating gradient, because the pattern goes from the first position to the last one. With `#504B72 25%` and no hint, the pattern goes from 25% to 50%, and the purple has no room left in it: in my Chrome, all the inside of the border turns yellow.

### 5. The border hides the rest

The tiles go on under the border, on all four sides. With a transparent border, more bars and more rectangles appear up to the edges of the canvas.

- The second column starts at x = 40 + 220 = 260. Only its first 100px are inside the border: the rectangle shows, and its bar is hidden.
- Three rows are 240px high, and there are only 220px inside. The last 20px go under the bottom border, with the third bar.

Six rectangles and two bars are left. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| rectangles | 40 to 140, 260 to 360 | 40 to 100, 120 to 180, 200 to 260 | 100 × 60px each |
| bars | 140 to 260 | 100 to 120, 180 to 200 | 120 × 20px each |

### 6. A bright yellow at 20%

`#FE03` has four digits. The last one is the opacity: 3/15, or 20%. The color is `#FE0`, a bright yellow. Behind the tiles, there is only the white of the page. The mix gives a red of 255, a blue of 204, and a green of 251.6. In my Chrome, the yellow pixels are a mix of `#fffbcc` and `#fffccc`. On the target, the yellow is `#fffbcc`.

## Golf notes

My Chrome mixes two yellows that are one level apart. So below, I count a pixel as changed when it moves by more than one level out of 255, compared with my render of the official code. "The same picture" means that no pixel does.

- The hint saves two characters. With `#504B72 0 25%`, which gives the purple both of its positions, the same picture takes 119 characters.
- `#504B72 25%` has the same length as `#504B72,25%`, but 29,600 pixels change.
- The `0` of `#FE03 0 50%` makes the edge sharp. Without it (115 characters), the purple blends into the yellow, and 70,037 pixels change.
- `repeating-` is ten characters. With a plain `conic-gradient` and the two colors written again, `,#504B72 0 75%,#FE03 0`, the same picture takes 129 characters. With neither (107 characters), the yellow fills the bottom left part of the tiles too, and 8,000 pixels change.
- `#FE03` is two characters shorter than the opaque `#FFFBCC`, which gives the same picture in 119 characters. `#FFC` would save one more (116 characters), but it is another yellow, and all 40,800 yellow pixels change.
- The `+` of `solid+5ch` is the sign of the number. It also separates the two values, in as many characters as a space. With nothing between them (116 characters), `solid5ch` is a single word, the browser drops the border, and 59,200 pixels change.
- Each unit saves one character. With `40px` for `5ch`, `100px` for `25vw`, `60px` for `75%`, `220px` for `55vw` or `80px` for `5pc`, the same picture takes 118 characters.
- `0 0` needs both of its zeros. With `0/55vw 5pc` (115 characters), the tiles are centered vertically, 70px lower, and 16,000 pixels change.
- The size goes in the `background` shorthand, after the slash. With a separate `background-size:55vw 5pc`, the same picture takes 130 characters.
- `&` is three characters shorter than `html`. With `*`, just as short, body gets a border and tiles too, and 41,728 pixels change.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 126 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#504b73`, not `#504b72`. To compare, I give each pixel to the closer of the two colors. In my Chrome (version 159 when this was written), no pixel then differs from the target. In exact values, 95 pixels are more than 10 levels out of 255 away, and none is more than 34 levels away.

The page must have no doctype. With one, html is only 88px high. Its background still covers the whole canvas, but its border stops at y = 88, and 19,200 pixels change. The CSS Battle judge gives the official code a 100% match.
