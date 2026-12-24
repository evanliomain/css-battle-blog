---
title: "The shadow in the gaps: a square sun in 168 characters"
ref: 2026-01-10
permalink: /2026/01/10/the-shadow-in-the-gaps/
description: "How a border-image and one shadow written once for html and body draw the January 10, 2026 CSS Battle target."
target: /assets/targets/2026-01-10.png
target_url: https://cssbattle.dev/play/m90z6ArWKRiIEzasM2kJ
colors: ["#e25c57", "#f4da64"]
player: h_blierzt
chars: 168
score: 680.66
match: 100
code: |
  <style>*{box-shadow:0 0 0 30vw#E25C57;rotate:45deg;background:#F4DA64;margin:120;scale:.5}&{margin:30 80;border-image:radial-gradient(#E25C57,58q,#F4DA64 0)476/277q/9lh
---

The January 10 target looks like a sun on a yellow background: a coral red square in the center, four discs at the top, bottom, left and right, and four diagonal bars between them. H_Bliertz paints the same disc in the four corners of html with a `border-image`, then turns everything by 45°. The bars are the shadow of html, seen through the gaps between the corners. The same shadow, on body, makes the square.

**Wide view** shows the pieces that go past the canvas. **Teaching colors** separate the yellow of the pieces from the yellow of the canvas.

{% include animations/2026-01-10.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  box-shadow:
    0 0 0 30vw #E25C57;         /* the bars, and the square */
  rotate: 45deg;
  background: #F4DA64;          /* yellow */
  margin: 120;                  /* body: an empty box, in the center */
  scale: .5;
}
& {                             /* html */
  margin: 30 80;                /* 240 × 240px, in the center */
  border-image:
    radial-gradient(
      #E25C57, 58q, #F4DA64 0   /* a red disc on yellow */
    )
    476 / 277q / 9lh            /* slice / width / outset */
```

## How it works

### 1. A square and a point

`*` matches every element. Only html and body are displayed: head and style are not. `&`, outside any other rule, matches html. Here it weighs no more than `*`, so the last rule wins: html gets `margin:30 80`, and body keeps `margin:120`.

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and html fills the height of the window minus its margins. Before the rotation and the scale, I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 80 | 30 | 240px | 240px |
| body | 200 | 150 | 0 | 0 |

The margins of body take the whole width and the whole height of html. Its box is empty, right at the center of the canvas.

The background of html covers the whole canvas, and does not turn with html. It gives the yellow.

### 2. The shadow of html

`30vw` is 120px on this canvas. The shadow has no offset and no blur, only this spread. So it goes 120px past html on each side, and makes a square of 480px. It is not painted under the box of html itself: the middle stays yellow.

### 3. An image larger than html

`border-image` is painted even though html has no border: the width is given in `border-image` itself. The outset is `9lh`. I measure 1lh = 18px, so this is 162px on each side. The image fills a square of 240 + 162 + 162 = 564px.

In the gradient, `58q` is alone between two commas. It is not a color stop but a hint: it says where the middle of the change between the two colors is. The yellow is at `0`, before the hint, so it is moved to 58q too. There is no room left for a change: the red stops sharply at 58q, or 54.8px. In a square image, this makes a disc.

### 4. The same disc in four corners

A `border-image` is cut into four corners, four edges and a center. The slice, `476`, is counted in pixels of the image. Two slices of 476px are more than 564px, so nothing is left for the edges and the center: they are empty.

Each corner takes 476 × 476px, starting from its own corner of the image. The disc is in the middle of the image, 282px from the sides, so it is complete in each of the four pieces.

The width, `277q`, is 261.7px. Each piece shrinks to this size, and its disc too. Before the rotation and the scale, I measure pieces of 261px in my Chrome, with a gap of 42px between them. The disc is 60px wide, and its center is 155px from the two outer sides of the piece.

### 5. Four discs and four bars

The pieces are painted over the shadow of html, and their yellow hides it. It only shows in the gaps, from the edge of html to the end of the shadow: four bars, 42px wide and 120px long.

Then html turns by 45° around its center, and shrinks by half. The four corners go to the top, bottom, left and right, and the gaps become diagonals. The discs are now 30px wide, 90px from the center. The bars are 21 × 60px.

### 6. A shadow around nothing

body has the same shadow. Around an empty box, 120px on each side make a full square of 240px. It turns and shrinks with html, then again by its own `rotate` and `scale`:

- 45° + 45° = 90°, so the square is upright again;
- 240px × .5 × .5 = 60px.

It is painted over html. I measure it from x = 170 to 230, and from y = 120 to 180.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One shadow for the bars and the square. With body as a red box of its own, with `margin:0` and `background:#E25C57`, and the shadow on html only, the same picture takes 185 characters.
- `rotate` and `scale` are written once too. The quarter turn they give body in total doesn't show on a square. With `transform:rotate(45deg)scale(.5)`, the same picture takes 179 characters.
- `&` instead of `html`: with `html`, the same picture takes 171 characters.
- The order of the rules counts. With the `&` rule first, the length is the same, but `margin:120` wins on html, and 18,072 pixels change.
- No unit in the margins. With `120px` and `30px 80px`, the same picture takes 174 characters.
- The slice is a number, and must not have a unit. With `476px` (170 characters), the whole `border-image` is dropped, and 36,030 pixels change.
- `30vw` is one character shorter than `120px`, and `9lh` two characters shorter than `162px`. Each time, the picture is the same.
- `277q` allows a size between two whole pixels in 4 characters. With `262px` (169 characters), 776 pixels change.
- `58q` can't be dropped. Without it and its comma (164 characters), the red fades slowly to yellow around each center, and 2,856 pixels change.
- The third `0` of the shadow is the blur. Without it (166 characters), `30vw` becomes the blur and there is no spread left. The square disappears, the bars fade out, and 10,302 pixels change.
- No space before the `#` of the shadow color. With one, the same picture takes 169 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 177 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the square is identical to the target. The discs and the bars differ on their edges: 996 pixels in total, 188 around the discs and 808 around the bars. The bars are 21px wide in my render, and 20px on the target.

The page must have no doctype. With one, and with units in the margins, html is only 120px high instead of 240, and 19,350 pixels change. The CSS Battle judge gives the official code a 100% match.
