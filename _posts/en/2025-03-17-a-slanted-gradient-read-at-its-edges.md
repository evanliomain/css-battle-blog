---
title: "A slanted gradient, read at its two edges: a blue cane in 198 characters"
ref: 2025-03-17
permalink: /2025/03/17/a-slanted-gradient-read-at-its-edges/
description: "How one round gradient, used on html and on body, and the two edges of a slanted gradient draw the blue cane of the March 17, 2025 CSS Battle target."
target: /assets/targets/2025-03-17.png
target_url: https://cssbattle.dev/play/cS87KYx6GRAj3PaQNY79
colors: ["#eac049", "#000000", "#65a3c5", "#f1ddf5"]
player: selenit
chars: 198
score: 660.6
match: 100
code: |
  <style>*{*{--c:#EAC049;margin:63 40%34;border-image:linear-gradient(57grad,#0000 33%,#000 0 41.3%,#65A3C5 0).1%/0 27q}background:radial-gradient(1q,#000 5vh,var(--c,#65A3C5)0 5ch,#F1DDF5)0-89q fixed
---

The March 17 target shows a blue upside-down U, like a cane, on a pale lilac background. The left leg is short, the right one is long, and each ends in a black square. In the curve there is a black disc, and under it a yellow shape with a rounded bottom. Ilya Streltsyn draws the curve and the disc with one round gradient, used on html and on body. The two legs are the two edges of a slanted gradient, stretched by a `border-image`.

Use **Teaching colors** to tell html, body and the border image apart, and **Wide view** to see where the image of the round gradient goes.

{% include animations/2025-03-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* everything */
  * {                             /* everything but html: body */
    --c: #EAC049;                 /* yellow, for body only */
    margin: 63 40%34;             /* body: 80 × 203px */
    border-image:
      linear-gradient(57grad,
        #0000 33%,                /* see-through */
        #000 0 41.3%,             /* the black squares */
        #65A3C5 0)                /* the blue legs */
      .1%                         /* a 0.08px slice on each side… */
      /0 27q                      /* …stretched to 25px */
  }
  background:
    radial-gradient(1q,
      #000 5vh,                   /* black disc, 15px radius */
      var(--c,#65A3C5)0 5ch,      /* blue on html, yellow on body, 40px */
      #F1DDF5)                    /* lilac */
    0-89q fixed                   /* 84px up, placed from the window */
```

## How it works

### 1. A page with nothing but a style tag

The code only has a `<style>` tag. The browser adds html, head and body, and puts `<style>` in head. head and style are not displayed. Two boxes are left: html and body.

The first `*` matches everything. The second one, nested in it, matches what is inside another element: body, not html. So both boxes get the background, and only body gets the margin, the border image and the yellow.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 329 | 400 × 329px |
| body | 160 to 240 | 63 to 266 | 80 × 203px |

For the width of body, `40%` of 400px is 160px on each side. For its height, the page has no doctype, so it is in quirks mode. There, an empty body still fills the window, minus its margins: 300 − 63 − 34 = 203px.

### 2. A disc in a disc

`5vh` is 5% of the 300px of the canvas: 15px. `5ch` is 40px in my Chrome. The gradient is black up to 15px, colored from 15 to 40px, then lilac.

`1q` is the size of the circle, less than 1px. The black and colored stops are lengths, so they go past it without any trouble. This size has two uses:

- one single length makes the gradient a circle. The default shape is an ellipse;
- the lilac has no position, so it is at the end of the circle, at 0.94px. But a stop cannot come before the previous one: the browser moves it to 40px. The edge is sharp.

Without `1q,`, the end is far away, the color fades slowly into lilac, and 109,900 pixels change.

### 3. The same place for html and body

With `fixed`, the image of the gradient has the size of the window, 400 × 300px, whatever the box. Its center is at (200, 150). `0-89q` moves it up by 89 × 0.945 = 84.1px. The center gets to y = 65.9.

The image repeats. The next disc starts at y = 326, below the canvas.

The background of html goes to the whole canvas. The one of body only shows inside body, but its disc is at the same place. Without `fixed`, each image has the size of its box. The disc goes from y = 41 to y = 120, instead of 26 to 106, a piece of a second one appears at the bottom of body, and 3,505 pixels change.

### 4. A color with a fallback

`var(--c,#65A3C5)` means: the color `--c`, or blue if there is none. html has no `--c`, so its disc is blue. body has one, so its disc is yellow.

body starts at y = 63 and is painted over html. It hides the bottom of the blue disc. Above y = 63, the arch of the cane is left. The top of the black disc is on html, the rest on body, and nothing shows where they meet.

### 5. A slanted gradient

The second gradient fills an image of the size of body, 80 × 203px. A right angle is 100grad, so `57grad` is 51.3°. The gradient goes from the bottom left to the top right: see-through, then black, then blue.

The limits between the colors are slanted. From the left edge to the right edge, they go down by 80 × tan(51.3°) = 99.9px. By calculation, they cross the two edges here:

| | left edge | right edge |
| --- | --- | --- |
| blue to black (41.3%) | y = 140.9 | y = 240.8 |
| black to see-through (33%) | y = 166.1 | y = 265.9 |

This is the shape of the cane: the right leg ends 100px lower than the left one, and there are 25px of black on both sides.

### 6. The edges become the legs

A `border-image` cuts its image into slices. `.1%` of 80px is 0.08px: a very thin slice on the left, and another on the right. Then `0 27q` gives the size on the page: 0 at the top and at the bottom, 25.5px on the left and on the right. My Chrome draws 25px.

Each slice is stretched in width only. It is so thin that the slant is gone: the limits are horizontal. With `9%`, the slices are 7.2px wide, the ends of the black pieces are slanted, and 492 pixels change.

body has no border at all. The border image is painted anyway, because its width is a length written in `border-image` itself. Without `fill`, the middle of the image is not painted.

### 7. Who covers what

From back to front: the background of html, the one of body, then the border image. The two strips hide the sides of the yellow disc. 80 − 2 × 25 = 30px of it are left in the middle, as wide as the black disc. Under the black squares, the strips are see-through and show the lilac of body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| curve and legs | 160 to 240 | from 26 |
| left black square | 160 to 185 | 141 to 166 |
| right black square | 215 to 240 | 241 to 266 |
| black disc | 185 to 215 | 51 to 81 |
| yellow shape | 185 to 215 | down to 106 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second round gradient. With a blue gradient on both boxes and a yellow one written again for body in `background-image`, the same picture takes 246 characters.
- The fallback in `var()` avoids a second `--c`. With `--c:#65A3C5` on html too, the same picture takes 202 characters.
- Without `--c` (186 characters), the disc of body is blue as well, and 844 pixels change.
- The size in `border-image` avoids a real border. With `border-inline:27q solid`, the same picture takes 216 characters.
- Without any size and without a border (192 characters), nothing is drawn: the legs are missing, and 7,650 pixels change.
- The `0` in front of `27q` keeps the top and the bottom empty. Without it (196 characters), a blue bar crosses the curve and hides part of the discs, and 1,791 pixels change.
- A `0` for a stop means "right after the previous one". With `33%` and `41.3%` written again in the slanted gradient, the same picture takes 209 characters.
- The colored ring gives its two positions at once, `0 5ch`. With the color written once per position, the same picture takes 214 characters.
- `41.3%` needs its decimal. With `41%` (196 characters), the black starts 1px lower on both sides, and 50 pixels change.
- `57grad` takes one character less than `51.3deg`, which gives the same picture in 199 characters.
- `5vh`, `5ch` and `27q` each take one character less than `15px`, `40px` and `25px`. Each of these gives the same picture in 199 characters.
- The third value of `margin:63 40%34` sets where the right leg ends. With `63 40%` (196 characters), body is only 174px high, and 1,950 pixels change.
- The rules are nested. Side by side, with `* *{`, the same picture takes 200 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 202 characters.
- No space after `40%`, after `var(…)`, or before the `-` of `-89q`. With these three spaces, the same picture takes 201 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 207 characters.

## If you try it at home

The target picture is a JPEG: its colors are slightly off, mostly near the edges, so an exact comparison means little. I gave each pixel the closest of the four colors, on the target and on the render of my Chrome (version 159, on macOS, when this was written). 54 pixels differ. All of them are on the edges of the discs, less than 0.5px away from the curve. The straight edges are identical.

The page must have no doctype. With one, body no longer fills the height of the window. It is empty, so it is 0px high. Only the blue disc and its black center are left, and 7,054 pixels change, even with `px` on the margins. With `height:203px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
