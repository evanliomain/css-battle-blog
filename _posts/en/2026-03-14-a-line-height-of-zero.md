---
title: "A line height of zero: a ring and a quarter disc in 127 characters"
ref: 2026-03-14
permalink: /2026/03/14/a-line-height-of-zero/
description: "How one radial gradient, shared by html and body, makes the March 14, 2026 CSS Battle target: an open blue ring with a quarter disc in its opening."
target: /assets/targets/2026-03-14.png
target_url: https://cssbattle.dev/play/LSMLqJCma0O0S1rAqGeo
colors: ["#f5e3b5", "#328fc1"]
player: selenit
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:radial-gradient(1q at 10lh 180q,#F5E3B5 3.9lh,#328FC1 0 106q,#F5E3B5)5vw -5vw;*{margin:-5%0 150 200;font:0'
---

The March 14 target shows a blue ring on a cream background. Its top right quarter is missing, and a quarter disc sits in the opening, a bit further out. Ilya Streltsyn draws both with the same radial gradient, on html and on body. The gradient is measured in `lh`, the height of a line of text. On body, that height is 0: the ring loses its hole and its center moves to the left.

Use **Teaching colors** to tell the background of html from the one of body, and **Wide view** to see the part of body above the canvas.

{% include animations/2026-03-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background: radial-gradient(
    1q at 10lh 180q,             /* center: 180px on html, 0 on body */
    #F5E3B5 3.9lh,               /* hole: 70.2px on html, 0 on body */
    #328FC1 0 106q,              /* blue up to 100.2px */
    #F5E3B5                      /* cream everywhere else */
  ) 5vw -5vw;                    /* 20px to the right, 20px up */
  * {                            /* body, but not html */
    margin: -5% 0 150 200;       /* top, right, bottom, left */
    font: 0 '                    /* lh = 0 */
```

## How it works

### 1. Three colors around a point

On html, the font is the default one: 16px, with a normal line height. In my Chrome a line is then 18px high, so `1lh` is 18px. `1q` is a quarter of a millimeter, 0.945px.

- The center is at `10lh 180q`: 180px from the left, 170.1px from the top.
- Cream goes up to `3.9lh`, 70.2px from the center.
- `#328FC1 0 106q` counts as two blue stops, one at 0 and one at 106q. A stop can't come before the previous one, so the 0 is moved up to 70.2px. The change from cream to blue is sharp. Blue then goes on up to 106q, 100.2px.
- The last cream has no position. By default it is at 100%, the edge of the circle. The circle has a radius of `1q`, less than one pixel, so this stop is moved up to 106q. This edge is sharp too.

The result is a ring, 30px thick.

### 2. A shift of 20px

`5vw -5vw` is the position of the background. `5vw` is 5% of the width of the canvas: 20px. The image goes 20px to the right and 20px up, and the center of the ring is now at (200, 150.1).

The image is as large as html, 400 × 300px. Once moved, it no longer covers the left 20px and the bottom 20px. But a background repeats: copies of the image fill these strips, and only their cream part shows there.

### 3. The box of body

`margin:-5%0 150 200` goes clockwise from the top. The numbers without a unit are pixels, because CSS Battle pages have no doctype and are in quirks mode.

- Left, 200: body starts in the middle of the canvas. Its width is 400 − 200 = 200px.
- Bottom, 150: body stops at y = 300 − 150 = 150.
- Top, −5%: a margin in % is always a part of the width, here 5% of 400px. body starts at y = −20.

In quirks mode, body also fills the height of html. Its box is 200 × 170px, from (200, −20) to (400, 150).

### 4. font:0'

`font` needs a size and a font name. The size is 0. The name is an apostrophe that opens a string, and the code stops there. At the end of the code, CSS closes the string by itself. The name is an empty string, and the declaration is valid: in my Chrome, body gets a font size of 0 and an empty font name.

The line height stays `normal`, but for a font of 0px it is 0. So `lh` is 0 on body. html is not affected, because only body has this `font`.

### 5. The same gradient on body

The background is written once, but each element reads it with its own `lh`:

| | html | body |
| --- | --- | --- |
| Size of the image | 400 × 300 | 200 × 170 |
| `10lh` | 180px | 0 |
| `3.9lh` | 70.2px | 0 |
| `106q` | 100.2px | 100.2px |
| Center on the canvas, after the shift | (200, 150.1) | (220, 130.1) |

On body, the first cream stops at 0 and blue starts at 0. There is no hole left: it is a full disc.

Its center is at 0 from the left and 170.1px from the top, in an image 170px high. That is the bottom left corner. Only the top right quarter of the disc is inside the image.

### 6. Two strips hide the ring

body is painted over html. The shift applies to its background too, so there is a 20px strip on its left and another one at its bottom. The copies of the image fill them with cream. They cover the ring and leave a gap around the quarter disc.

To check it, I added `no-repeat` (137 characters). The strips become transparent: the ring shows through on body, and the strips of html turn white.

### 7. The canvas

The background of html goes to the whole canvas. body has a background too, but it stays in its own box, because html already has one. When I hide body, a complete ring appears on the canvas.

## Golf notes

- The quarter disc costs `;font:0'` and the margins, but no color and no second gradient. Without `;font:0'` (119 characters), body shows pieces of a second ring, and 11,290 pixels change.
- The unclosed apostrophe is the shortest font name here. With `font:0''` or `font:0 a`, the same picture takes 128 characters. With `font-size:0` it takes 131, and with `line-height:0` it takes 133. Without a name, `font:0` (126 characters) is not valid: the picture is the same as without `font`.
- `10lh` has to be in `lh`. With `180px` (128 characters), html doesn't change, but the center stays 180px from the left on body, and 16,541 pixels change.
- `3.9lh` too. With `74q` (125 characters), the hole is 69.9px on both elements: the quarter disc becomes a quarter of a ring, and 3,934 pixels change. `4lh` (125 characters) keeps the quarter disc, but the hole of the ring is 72px, and 603 pixels change.
- `#328FC1 0 106q` writes the blue once for two stops. With `#328FC1 0,#328FC1 106q`, the same picture takes 135 characters. Without the 0 (125 characters), cream fades into blue, and 19,837 pixels change.
- `1q` makes a circle, and it is shorter than `circle`. With `circle at` (131 characters), the last stop is at the farthest corner of the image. The blue fades slowly, and 88,478 pixels change.
- `5vw -5vw` can't be in %. With `5%-5%` (124 characters), nothing moves: the percentage applies to the space left between the box and the image, and there is none. 20,403 pixels change. With `20px -20px`, the same picture takes 129 characters.
- The space in `5vw -5vw` is needed. `5vw-5vw` (126 characters) is read as one number with a strange unit, the declaration is dropped, and the canvas is white.
- `-5%0` needs no space, since `%` ends the number. With `-20 0`, the same picture takes 128 characters.
- The top margin matters. With `0 0 150 200` (126 characters), body and its image are 150px high. The disc is 20px lower and its last 20px are cut: 1,989 pixels change.
- `background` is in the `*` rule. Written only in the nested rule (127 characters too), it goes from body to the canvas: the ring is gone, a half disc is left, and 33,259 pixels change.
- The end of the code closes everything. With `'}}</style>`, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 552 pixels are not identical to the target. They are all on the round edges: 273 on the outside of the ring, 199 on the inside, 80 on the quarter disc. My render has only two colors, with no smoothing between them. In the target, 466 of these pixels have a color in between. The straight edges are at the same place. The CSS Battle judge gives the code a 100% match.
