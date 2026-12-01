---
title: "One border-image, two boxes: an eye and two bars in 127 characters"
lang: en
ref: 2026-11-30
permalink: /2026/11/30/one-border-image-two-boxes-an-eye/
description: "How one border-image rule, shared by html and a body under zoom:2.24, draws the November 30, 2026 CSS Battle target: a plum eye cut in two, between two bars."
target: /assets/targets/2026-11-30.png
target_url: https://cssbattle.dev/play/vZUL2gpDIWTYD0imDvcJ
colors: ["#0b1e41", "#8d3f63"]
player: benjamintordjman
chars: 127
score: 719.23
match: 100
code: |
  <body bgcolor=0B1E4><style>*{zoom:2.24;border-image:radial-gradient(70Q 44Q,#8d3f63 99.5%,#0000)34 50%/51%94Q;*{margin:14.65 17
---

The November 30 target is navy blue, with two plum bars, one above the other, and between them an eye: an almond shape cut in two by a thin vertical gap. Benjamin Tordjman draws all of it with one `border-image` rule, given to `html` and to `body`. The widths of the border image do not fit in the boxes, so Chrome scales them down. The same numbers give a wide gap on `html` and two thin bars on `body`.

Use **Teaching colors** to see which box paints what.

{% include animations/2026-11-30.html lang=page.lang %}

## The code, spaced out

```css
<body bgcolor=0B1E4>                /* the canvas color: #0b1e40 */
<style>
* {                                 /* html and body */
  zoom: 2.24;                       /* html × 2.24, body × 2.24² = 5.02 */
  border-image:
    radial-gradient(70Q 44Q,        /* an ellipse, radii 66.1 × 41.6 */
      #8d3f63 99.5%,                /* plum up to the edge */
      transparent)                  /* then nothing */
    34 50%                          /* slices: 34 down, half across */
    / 51% 94Q;                      /* widths: 51% down, 94Q across */
  * {                               /* inside html: the body */
    margin: 14.65 17;               /* 73.5 85.3 */
  }
}
</style>
```

## How it works

### 1. Two boxes, one recipe

`*` matches `html` and `body`, so both get the same `border-image`. There is no `border`: the widths after the `/` are enough to place the image.

`zoom:2.24` also applies to both. Zoom adds up from parent to child, so the `body` is zoomed 2.24 × 2.24 = 5.0176. Its margin `14.65 17` becomes 73.5 at the top and 85.3 on the sides. The page has no doctype, so it runs in quirks mode: the `body` fills the height of `html` minus its margins. I measured the `body` at (85.3, 73.5), 229.4 × 153. `html` is the canvas, 400 × 300.

### 2. An ellipse, cut in slices

The border image is a gradient: `radial-gradient(70Q 44Q, …)` is an ellipse with two radii, 70Q = 66.1px and 44Q = 41.6px (1Q = 0.945px). Plum up to `99.5%` of the radius, then transparent.

A gradient has no size of its own, so it takes the size of the border image area. Chrome makes it at the size of the box before the zoom: for `html`, 400 ÷ 2.24 = 178.6 by 300 ÷ 2.24 = 133.9. I could not read this value in Chrome, but with it all the numbers below match what I measured in the render. The ellipse is centered, at (89.3, 67.0), so it starts 25.4 from the top.

`34 50%` is the slice: the image is cut 34 from the top, 34 from the bottom, and in half at 50%. The top slice is the first 34 rows. The ellipse enters it at row 25.4: only a small cap of 8.6 is inside.

### 3. Widths that don't fit

`51% 94Q` is the width of the border: how big each piece is drawn. The first value is for the top and bottom, the second for the sides.

- Top and bottom: 51% of 300 = 153 each.
- Sides: `94Q` = 88.8px, × 2.24 = 199 each.

Vertically, 153 + 153 = 306 is more than the 300 of the box. When widths do not fit, Chrome multiplies all four by the same factor, the smallest that makes them fit: here 300 ÷ 306 = 0.98. The widths become 150 and 195.

The four corners are 195 × 150. They leave a gap of 400 − 2 × 195.05 = 9.9 in the middle (I measured the gap at x = 195 to 204). And the edge pieces get 300 − 2 × 150 = 0 of height: they are not drawn.

### 4. Stretched into the corners

Each corner shows its slice, stretched to fill it: 195.05 ÷ 89.3 = 2.18 across, and 150 ÷ 34 = 4.41 down.

The cap of the ellipse, only 8.6 tall, becomes 38 tall. Its top is at 25.4 × 4.41 = 112. Its left end is where the ellipse crosses row 34, at x = 49 in the image, 49 × 2.18 = 107 on the canvas. The two top corners make the top half of the eye, the two bottom ones make the bottom half, mirrored. I measured the eye from x = 108 to 291 and from y = 112 to 187, with the gap in the middle.

### 5. The body: the same rule gives two bars

The `body` has the same slices, but its image is 229.4 ÷ 5.0176 = 45.7 by 153 ÷ 5.0176 = 30.5. The slice of 34 is more than half of 30.5: the top and bottom slices are each the whole image, and the sides have nothing left. Only the four corners are drawn. The image is entirely inside the ellipse, so it is solid plum.

The widths: `94Q` × 5.0176 = 445.7 on each side, but the `body` is 229.4 wide. The factor is 229.4 ÷ (2 × 445.7) = 0.257, which is smaller than the vertical one (0.98), so it wins. The top and bottom widths become 78.0 × 0.257 = 20.1, and the sides 114.7: half of the box each. The four corners are 114.7 × 20.1: they join into two bars, 229.4 wide, at y = 73.5 and 206.4. I measured them at rows 74 to 93 and 207 to 226.

To check, I changed the slice to `10`: the sides then have a source, and the `body` fills as a full block.

### 6. The background

`bgcolor=0B1E4` sets the `body`'s background. It goes to the canvas, because `html` has none. The old color rule pads the five digits on the right with a zero: `0B1E40`, which is `#0b1e40`.

## Golf notes

- One rule for two jobs. `*` gives the same `border-image` to `html` and `body`, and the nested `*` only adds the margin.
- `zoom:2.24` works on three things at once: the widths (`94Q` becomes 199, just under half of the canvas), the margin of the `body`, and the size of the image, so the slice of 34 only touches the cap of the ellipse. The `body` is zoomed twice, which is why its numbers are different.
- No `border` is needed: the widths after the `/` place the image.
- `99.5%` and `#0000`: the plum ends with a soft edge, like the target's. With a hard stop, 286 edge pixels differ from the target in my render, against 255 here.
- `bgcolor=0B1E4` is shorter than `background:#0b1e41`, and the five digits are completed to a valid color. The rule is not closed, and `34`, `14.65 17` have no units.

## If you try it at home

In my local Chrome, the canvas is (11, 30, 64), and the target is (11, 30, 65): the last digit of the color is completed with a `0`, not a `1`. No flat pixel is wrong, 255 edge pixels differ by anti-aliasing, and the site gives this code a 100% match.
