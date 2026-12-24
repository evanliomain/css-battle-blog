---
title: "Two squeezed discs around a stem: a mushroom in 124 characters"
ref: 2025-05-13
permalink: /2025/05/13/two-squeezed-discs-around-a-stem/
description: "How one radial gradient, cut in two different ways by border-image on html and on body, draws the red mushroom of the May 13, 2025 CSS Battle target."
target: /assets/targets/2025-05-13.png
target_url: https://cssbattle.dev/play/Gdk9p5YZo4u4tNoTYFdE
colors: ["#d95f5b", "#e3cc9e"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <style>*{*{--p:0 68%50%/76%70%/332q;scale:.49.332}border-image:radial-gradient(1q,#D95F5B 127q,#E3CC9E)var(--p,49.9%/50%50%0
---

The May 13 target shows a coral red mushroom on a sand background: a big dome, a round lobe on each side below it, and a vertical stem that goes down to the bottom. Ilya Streltsyn draws a single disc, with a gradient, and gives it to html and to body as a `border-image`. The two boxes cut it in different ways. html turns it into the dome and the stem. body turns it into the two lobes.

Use **Teaching colors** to see which box paints what, and **Wide view** to see the two pieces of body that go past the canvas.

{% include animations/2025-05-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  * {                            /* body only */
    --p: 0 68% 50%               /* slices: top, sides, bottom */
       / 76% 70%                 /* widths: top and bottom, sides */
       / 332q;                   /* outset: 313.7px on each side */
    scale: .49 .332              /* across, then down */
  }
  border-image:
    radial-gradient(1q,          /* a circle, not an ellipse */
      #D95F5B 127q,              /* red up to 120px */
      #E3CC9E)                   /* then sand, with no blend */
    var(--p,                     /* body: the values above */
      49.9%                      /* html: slices */
      / 50% 50% 0                /* html: widths, nothing at the bottom */
```

## How it works

### 1. A disc with a sharp edge

1q is a quarter of a millimeter, so `127q` is 120px. The gradient is red up to there.

The first `1q` is the radius of the gradient. The second color has no position, so it should come at the end of this radius, at 1q. But a color stop cannot come before the previous one. It is moved to 127q, and the red turns into sand at once. The result is a disc with a radius of 120px, in the center of the image.

### 2. Two boxes, one variable

The first `*` gives the `border-image` to html and to body. The second `*`, inside it, matches body: head is not displayed.

`--p` is set in the second rule only. So on body, `var(--p,…)` gives the values of `--p`. On html, `--p` does not exist, and what comes after the comma is used.

No box has a border here. The widths written after the first `/` are enough for the image to be painted.

### 3. html: a dome on a rectangle

The page has no doctype, so it is in quirks mode, and html fills the canvas. Its image is 400 × 300px.

The slice of `49.9%` cuts the image near its middle, on the four sides. The widths `50%50%0` then place the pieces: 150px at the top, 200px on each side, 0 at the bottom.

- The two top corners show the top of the disc, down to y = 150. That is the dome.
- The two bottom corners have no height, so they are not painted.
- The left and right pieces fill the rest. Their part of the image is what the slices leave between the top and the bottom: 0.2% of 300, or 0.6px. It is stretched over 150px.

This thin row crosses the disc at its widest point. Stretched, it is a red rectangle, from x = 80 to x = 320, down to the bottom of the canvas. With html alone, I see an arch, 240px wide.

### 4. body: a much larger image, then a smaller one

With its default margin of 8px, body is 384 × 284px. The outset of `332q` pushes the image out by 313.7px on each side: it is now 1011.4 × 911.4px. The disc keeps its radius of 120px, because it is written in q.

`scale:.49.332` has two values, `.49` and `.332`. The second dot starts a new number. They shrink body and its image around the center of the canvas, to 495.6 × 302.6px. The disc is flattened: its radii are 58.8 and 39.8px.

In the browser, the scale comes after the cuts. The animation shows it before, as the picture is the same in the end.

### 5. Two pieces that show the same half disc

The slices of body are `0 68%50%`:

- 0 at the top: the top half of body is not painted, and the dome of html stays visible;
- 50% at the bottom: the two bottom corners get the bottom half of the image;
- 68% on each side: more than half, so each of the two corners contains the whole half disc.

The two side slices take more than 100% together. Nothing is left for the piece between the two corners, and it is not painted.

### 6. Widths that are too large

`76%70%` is 76% at the top and at the bottom, 70% on each side. Together, that is 152% down and 140% across. When the widths do not fit, the browser divides them all by the same number, here 1.52:

- 76 ÷ 1.52 = 50% of the height for each corner;
- 70 ÷ 1.52 = 46.05% of the width for each corner.

So 68% of the image has to fit in 46.05% of the width. It is squeezed by 46.05 ÷ 68 = 0.677. The flattened half disc becomes round again: 58.8 × 0.677 = 39.8px, the same as its height. The squeeze also moves the two half discs away from each other, and their centers land at x = 120 and x = 280.

### 7. The stem shows between the pieces

The two corners take 2 × 46.05 = 92.1% of the width. The remaining 7.9% is a gap where body paints nothing: 495.6 × 0.079 = 39.1px. The red rectangle of html shows there. That is the stem. Everywhere else in the bottom half, body covers html with its lobes and its sand.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dome | 80 to 320 | 30 to 150 |
| left lobe | 80 to 160 | 150 to 190 |
| right lobe | 240 to 320 | 150 to 190 |
| stem | 180 to 220 | 150 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing the gradient twice. With one full `border-image` for html and one for body, the same picture takes 165 characters.
- `1q` as a radius does two things: it makes a circle, and it lets the second color go without a position. With `circle` and a `0` after the last color, the same picture takes 130 characters. With only the `0` and no radius (123 characters), the disc becomes an ellipse, and 6,162 pixels change.
- `49.9%` leaves the thin row that makes the stem. With `50%` (122 characters), there is nothing to stretch: the stem is white, and 6,064 pixels change.
- The last `0` of the widths of html makes the rectangle go down to the bottom. With `50%` alone (120 characters), html shows the whole disc, the stem stops at y = 270, and 1,224 pixels change.
- The first `0` of the slices of body keeps the dome. With `50%68%` (122 characters), body paints its top half too: the lobes become two full discs, the dome is hidden, and 13,036 pixels change.
- `127q` is one character shorter than `120px`, for the same picture.
- `scale` takes both numbers without a space. With a space, the same picture takes 125 characters. With `transform:scale(.49,.332)`, it takes 136.
- No space after a `%`. With a space after each `%` that is followed by a number, the same picture takes 128 characters.
- Nothing is closed at the end, not even the parenthesis of `var`. With `)}</style>` added, the same picture takes 134 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 659 pixels differ from the target. 300 of them are the two side columns of the stem: it is 39.1px wide in my render, and 40px on the target. The other 359 are on the edges of the dome and of the lobes, less than 1px away from the curves.

The page must have no doctype. With one, html and body no longer fill the height, and 96,630 pixels change. The CSS Battle judge gives the official code a 100% match.
