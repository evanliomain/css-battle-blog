---
title: "Same gradient, three box heights: a notched dome in 136 characters"
ref: 2025-03-26
permalink: /2025/03/26/same-gradient-three-box-heights/
description: "How one shared radial gradient, on html, body and an empty img of different heights, draws the notched dome of the March 26, 2025 CSS Battle target."
target: /assets/targets/2025-03-26.png
target_url: https://cssbattle.dev/play/AItSgneucDUxqPuTAZk1
colors: ["#dab897", "#2d3464"]
player: copper_forest
chars: 136
score: 709.43
match: 100
code: |
  <img><style>*{background:radial-gradient(1q at 50%107.7%,#DAB897 106q,#2D3464)0-128q;*{margin:120 185 90;*{margin:141-35 0;padding:20 50
---

The March 26 target shows a beige dome on a night blue background. The dome is cut flat at the bottom and stands on a narrower foot. A blue notch splits it in the middle, and a small upright rectangle floats above the notch. Copper Forest gives the same background to html, body and an empty img. The center of the gradient depends on the height of the box, so each box shows something else.

Use **Wide view** to see the tiles of the background go past the canvas, and **Teaching colors** to tell the three boxes apart.

{% include animations/2025-03-26.html lang=page.lang %}

## The code, spaced out

```css
<img>                          /* body > img, with no picture */
<style>
* {                            /* html, body and img */
  background:
    radial-gradient(
      1q at 50%107.7%,         /* center below the bottom of the box */
      #DAB897 106q,            /* beige disc, 100.2px radius */
      #2D3464                  /* night blue around it */
    )
    0-128q;                    /* the tile goes up by 120.9px */
  * {                          /* body and img */
    margin: 120 185 90;        /* body: 30px wide */
    * {                        /* img */
      margin: 141-35 0;
      padding: 20 50           /* 100 × 40px */
```

## How it works

### 1. Three boxes, three heights

The browser adds html, head and body. The `<img>` tag opens body, and the `<style>` tag comes after it, in body too. head and style are not displayed. Three boxes are left.

The rules are nested, and each level goes one step deeper. The first `*` matches everything. `* *` leaves html out. `* * *` leaves html, head and body out. The last margin written wins, so img keeps its own.

The page has no doctype, so it is in quirks mode, where a margin or a padding without a unit is in pixels.

- img has no `src`. It is an inline box with an empty content of 0 × 0px. Its padding makes it 100 × 40px. The margins of -35px leave it 100 − 70 = 30px on the line, the width of body.
- body is 400 − 2 × 185 = 30px wide. Its height comes from img: 141px of margin and 40px of box, so 181px.
- html takes the height of body and its margins: 120 + 181 + 90 = 391px. That is 91px more than the canvas.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 391 | 400 × 391px |
| body | 185 to 215 | 120 to 301 | 30 × 181px |
| img | 150 to 250 | 261 to 301 | 100 × 40px |

### 2. A sharp disc

`1q` is a quarter of a millimeter, 0.945px. It is the radius of the gradient, but the beige goes on until `106q`, or 100.2px, far past it. The blue has no position. By default it would be at the end of the gradient, at 1q. A stop can't come before the previous one, so it moves to 106q as well. Both colors change at the same place: the edge is sharp.

The center is at 50% of the width and `107.7%` of the height. The radius never changes, but the center moves with the height of the box.

### 3. html: a dome cut flat

The tile of the background is as big as html, 400 × 391px. The center of the disc is at 107.7% of 391px, so at y = 421.1, under the bottom of the tile. Only the top of the disc is in the tile.

`0-128q` then moves the tile up by 120.9px:

- the center goes to y = 300.2;
- the tile ends at y = 391 − 120.9 = 270.1, and this is the flat cut of the dome;
- below, the background repeats. The disc of the next tile is much lower, so this part is blue.

### 4. body: a rectangle and a notch

In body, the tile is 30 × 181px. The center is at 107.7% of 181px, 194.9px from the top of the tile. The tile also goes up by 120.9px, and ends at y = 120 + 181 − 120.9 = 180.1.

- From y = 120 to y = 180.1, body only shows the inside of the disc. It is 30px wide, all beige: this is the small rectangle.
- From y = 180.1, the next tile starts. Its disc only begins at y = 274.8. Until there, body is blue, and it is painted over the dome: this is the notch.

### 5. img: a plain beige foot

In img, a tile is only 40px high. The center of the disc is 43.1px under the top of the tile. The farthest corners are 66px away, and the radius is 100.2px. The disc covers the whole tile, and every copy of it: img is plain beige.

img is painted last. It closes the notch at y = 261. It also makes the foot, under the cut of the dome, down to the bottom of the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| rectangle | 185 to 215 | 120 to 180 |
| dome, on a circle around (200, 300) with a radius of 100px | 104 to 295 | 200 to 270 |
| notch | 185 to 215 | down to 261 |
| foot | 150 to 250 | 270 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background serves three boxes, and the code never says which color goes where. The heights decide.
- The rules are nested. With `body{` and `img{` written side by side after the first rule, the same picture takes 141 characters. With `img{` nested in the first `*`, it takes 138.
- `<img>` is inline, so its top margin stays inside body and makes it taller. With `<p>` in its place (134 characters), the margin goes out through the top of body, which starts at y = 141 and is only 69px high. 21,638 pixels change.
- The padding gives img its size. With `width:100;height:40` (142 characters), Chrome also draws the gray frame of a missing image, and 176 pixels change.
- The bottom margin of body sets where the dome is cut. With `120 185` (133 characters), html is 421px high, the dome goes down to the bottom of the canvas, and 7,150 pixels change.
- `107.7%` needs its decimal. With `108%` (134 characters), the dome is 1.2px lower and 352 pixels change. With `107%` (134 characters), it is 2.7px higher and 604 pixels change.
- The tile has to move. Without `0-128q` (130 characters), the dome stays below the canvas, and 10,398 pixels change.
- The copies are useful too. With `no-repeat` (146 characters), the canvas is white under the dome, the notch is gone, and 14,010 pixels change.
- A radius of `1q` is the shortest way to a circle. With `circle at` and a `0` after the blue, the same picture takes 142 characters.
- The blue has no position. With a `0`, the same picture takes 138 characters.
- Short units: `1px` in place of `1q` gives the same picture in 137 characters. With `100px` in place of `106q` (137 characters), 88 pixels change. With `-121px` in place of `-128q` (137 characters), 280 pixels change.
- No space after a `%`, after the `)` or before a minus sign. With `50% 107.7%`, `) 0 -128q` and `141 -35`, the same picture takes 140 characters.
- With `px` on the margins and the padding, the same picture takes 151 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 147 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 358 pixels differ from the target:

- 120 are on two rows. The tiles end at y = 180.06 and y = 270.06, not at 180 and 270, so the rows just below are very slightly tinted: 30 pixels under the rectangle and 90 on both sides of the foot;
- 238 are on the edge of the dome, less than 1px away from the circle.

The page is 391px high, so it can scroll. I rendered it with the scrollbars hidden. With a visible scrollbar 15px wide, body is only 15px wide, and 7,514 pixels change.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 46,198 pixels change. Adding `px` is not enough: body is 4px taller, the dome is 4px lower, and 1,452 pixels change. The CSS Battle judge gives the official code a 100% match.
