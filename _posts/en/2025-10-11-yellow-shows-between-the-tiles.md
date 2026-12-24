---
title: "Yellow shows between the tiles: twelve discs and two bars in 126 characters"
ref: 2025-10-11
permalink: /2025/10/11/yellow-shows-between-the-tiles/
description: "How one background on html and body, with tiles spread by space, draws the twelve discs and the two bars of the October 11, 2025 CSS Battle target."
target: /assets/targets/2025-10-11.png
target_url: https://cssbattle.dev/play/8GV4THuZMLIMu3I3dVnZ
colors: ["#7e6293", "#de817e", "#ebe77e"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <style>*{padding:1.2lh 32;background:0 3%/85em 25%radial-gradient(1q,#DE817E 5vw,#7E6293)space,content-box#EBE77E;*{font:1q/9'
---

The October 11 target shows twelve salmon discs on a mauve background, in three columns of four. Two tall yellow bars stand between the columns. Ilya Streltsyn writes a single background for the whole page. On body, it makes tiles with one disc each, and `space` spreads them. The yellow bars are what shows through the gaps between the tiles.

Use **Wide view** to see where the discs of html go, and **Teaching colors** to tell the tiles of html from the tiles of body.

{% include animations/2025-10-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  padding: 1.2lh 32;       /* 21.6px on html, 10.1px on body, at the top and bottom */
  background:
    0 3% / 85em 25%        /* tiles: 1360px wide on html, 80.3px on body */
    radial-gradient(1q, #DE817E 5vw, #7E6293)  /* one disc of 40px per tile */
    space,                 /* whole tiles only, spread out */
    content-box#EBE77E;    /* yellow under the tiles, not under the padding */
  * {                      /* body */
    font: 1q/9'            /* 1em = 0.945px, 1lh = 8.5px */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head is not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 40 to 360 | 29.6 to 270.4 | 320 × 240.8px |

The page has no doctype, so it is in quirks mode, and both boxes fill the height. On each side, body has the 32px of padding of html, plus its own default margin of 8px: 40px. At the top, `1.2lh` is 1.2 lines of html, 21.6px in my Chrome. With the 8px, body starts at 29.6px.

### 2. One font, two scales

html keeps the default font of 16px. body gets `font:1q/9'`: a font size of `1q`, a quarter of a millimeter (0.945px), and a line of 9 times this size, 8.5px. The background and the padding are written once, in `em` and in `lh`, and each box reads them with its own font:

| | html | body |
| --- | --- | --- |
| `85em` | 1360px | 80.3px |
| `1.2lh` | 21.6px | 10.1px |

The `'` opens the name of the font, which `font` requires. Here the name is empty.

### 3. One disc per tile

`radial-gradient(1q,#DE817E 5vw,#7E6293)` starts with a size: a circle with a radius of 1q. The salmon stops at `5vw`, 20px. The mauve has no position, so it should be at 100% of the radius, 0.945px. A color stop cannot come before the previous one, so it moves to 20px too. Both colors meet at the same place, and the edge is sharp: a disc of 40px across, with mauve all around.

### 4. html: a tile wider than the canvas

A tile of html is 1360px wide and 25% of the height: 75px. Four tiles fit in the height, but only one in the width. A single tile follows the position: the first `0` puts it against the left edge. Its center is at 1360 / 2 = 680px, far outside the canvas. Only its mauve part is visible.

The background of html goes to the whole canvas. Its mauve covers its own yellow everywhere.

### 5. body: three columns and two gaps

On body, a tile is 80.3px wide and 60.2px high. Four fit in the height. In the 320px of the width there is room for three whole tiles. `space` keeps whole tiles only: it puts the first and the last against the edges, and shares the rest between them. (320 − 3 × 80.315) / 2 = 39.53px, so there are two gaps of almost 40px.

| tiles | x | center |
| --- | --- | --- |
| column 1 | 40 to 120.3 | 80.2 |
| column 2 | 159.8 to 240.2 | 200 |
| column 3 | 279.7 to 360 | 319.8 |

### 6. The bars are the gaps

The second layer of the background, `content-box#EBE77E`, is painted under the tiles. The tiles are opaque: the yellow only shows in the two gaps.

`content-box` paints this color inside the padding only. On body, the padding is 10.1px at the top and at the bottom, so the yellow goes from y = 40 to y = 260 instead of 30 to 270. In the gaps, nothing is painted above and below the bars: the mauve of html shows. On the sides, the yellow goes from x = 72 to x = 328, which is wide enough for both gaps.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| discs | 60 to 100, 180 to 220, 300 to 340 | 40 to 80, 100 to 140, 160 to 200, 220 to 260 |
| bars | 120 to 160, 240 to 280 | 40 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The font of body changes the padding and the tiles at once. Without it, with `padding:22 32` on html and `padding:10 32;background-size:85q 25%` on body, the same picture takes 150 characters.
- `/9` is there for the padding only. With `font:1q'` (124 characters), the padding of body is only 1.2px high, the bars go from y = 31 to y = 269, and 1,476 pixels change. To get the same picture back with `padding:22 32` on html and `padding:10 32` on body, it takes 135 characters.
- `85em` is one character longer than `85q`, but it depends on the font. With `85q` (125 characters), html gets small tiles too. Its own discs and yellow stripes show around body, and 14,058 pixels change.
- The `0` of the position keeps the discs of html out of the picture. With `50%` in its place, a column of discs is centered behind body and sticks out at the top and at the bottom: 664 pixels change.
- Without `space` (121 characters), the tiles touch: there are four columns of discs, no bars, and 32,987 pixels change.
- `1q` does two jobs in the gradient. It makes a circle, and it is small enough for the last color to need no position. With `circle` and a `0` after the last color, the same picture takes 132 characters. Without any size (123 characters), the colors blend, and 91,946 pixels change.
- Without `content-box` (115 characters), the bars go from y = 30 to y = 270, and 1,880 pixels change.
- `5vw` is one character shorter than `20px`, which gives the same picture in 127 characters.
- The padding of 32 has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 128 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 128 characters.
- No space after `25%`, nor before the `#` of the yellow. Each of these spaces gives the same picture in 127 characters.
- Nothing is closed at the end, not even the quote. With `'}}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,506 pixels differ from the target. 1,330 of them are in the six columns of pixels at the sides of the bars: the gaps go from 120.3 to 159.8 and from 240.2 to 279.7, and the bars of the target from 120 to 160 and from 240 to 280. The 1,176 others are on the edges of the discs, less than 1px away from the curve.

The page must have no doctype. With one, the padding is ignored, body has no height, and only the mauve is left: 33,650 pixels change. Adding `px` is not enough: body does not fill the height any more, it is only 20px high, and 34,628 pixels change. The CSS Battle judge gives the official code a 100% match.
