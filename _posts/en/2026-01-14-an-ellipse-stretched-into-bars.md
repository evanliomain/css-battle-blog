---
title: "An ellipse stretched into bars: two figures in 128 characters"
ref: 2026-01-14
permalink: /2026/01/14/an-ellipse-stretched-into-bars/
description: "How one tiled gradient, read with two different fonts, draws the January 14, 2026 CSS Battle target."
target: /assets/targets/2026-01-14.png
target_url: https://cssbattle.dev/play/dGdurOfM5EDe0pJ3acq7
colors: ["#ffd0fa", "#a82973"]
player: emohdaziz
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:radial-gradient(6vh 1lh,#0000.006lh,#ffd0fa 0 3.1ch,#a82973)50vw 50vh/243Q 201Q;*{margin:90 0;font:37.5Q/24"
---

The January 14 target shows two identical pale pink figures on a magenta background. Each one has a disc at the top, two vertical bars side by side, and a disc at the bottom. Mohamed Ali draws everything with one gradient, shared by html and body. Its sizes depend on the font. On html, the default font gives discs. On body, a line height of 850px stretches the discs so much that they look like bars.

**Teaching colors** separate what html paints from what body paints.

{% include animations/2026-01-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background:
    radial-gradient(
      6vh 1lh,                   /* html: 18 × 18px, body: 18 × 850px */
      #0000 .006lh,              /* transparent center */
      #ffd0fa 0 3.1ch,           /* pink */
      #a82973                    /* magenta, up to the edge of the tile */
    )
    50vw 50vh / 243Q 201Q;       /* tiles of 229.6 × 189.9px */
  * {                            /* body */
    margin: 90 0;                /* 400 × 120px */
    font: 37.5Q / 24 "           /* 35.43px, line height 850px */
```

## How it works

### 1. Two rules, two elements

`*` reaches html and body. The nested `*` means "an element inside another element": it matches body, but not html. Both rules also reach head and style, but these are not displayed.

So html and body have the same background, written once. body also gets margins and a font. html keeps the default font: Times at 16px in my Chrome.

### 2. The tiles

`243Q` is 229.61px and `201Q` is 189.92px. `50vw 50vh` is (200, 150): it is where the top left corner of a tile goes. The background then repeats in all directions.

The background of html covers the whole canvas, which shows parts of four tiles. The gradient has its center in the middle of each tile, so at x = 85.2 and 314.8, and at y = 55.04 and 244.96.

### 3. html: an ellipse that is a circle

`6vh 1lh` gives the two radii of the ellipse. `6vh` is 18px. `1lh` is the line height of the element, and for the default font it is 18px in my Chrome. The ellipse is a circle.

The color stops:

- `#0000.006lh`: transparent up to 0.108px. This hole is so small that no pixel of my render shows it.
- `#ffd0fa 0 3.1ch`: pink, from 0 to 3.1ch. A stop can't come before the previous one, so the 0 becomes 0.108px. `1ch` is the width of the digit 0, 8px here, so the pink stops at 24.8px.
- `#a82973`: magenta. It has no position, so it should be at the end of the radius, 18px. This is before 24.8px, so it moves to 24.8px too. The edge is sharp, with no blend.

This gives four discs, 49.6px wide. On the target, they are 50px wide, centered at (85, 55), (315, 55), (85, 245) and (315, 245).

### 4. body: a band of 120px

`margin:90 0` has no unit. This works because there is no doctype: the page is in quirks mode. In this mode, body also fills the height of the window, minus its margins: 300 − 2 × 90 = 120px, from y = 90 to 210. Its width is 400px.

html has its own background, so body paints its background in its own box. The positions start from the corner of this box: its tiles have a corner at (200, 240). The band is inside a single row of tiles, from y = 50.08 to 240, with its centers at y = 145.04.

### 5. The font that ends with a quote

`font:37.5Q/24"` sets three things:

- the size: `37.5Q` is 35.43px;
- the line height: 24 has no unit, so it multiplies the font size. 24 × 35.43 = 850.4px;
- the font family: `font` is ignored without one. Here it is an empty string: the quote opens it, and the end of the file closes it. No font has this name, and in my Chrome the page gives the same picture as with Times.

### 6. The same gradient, much taller

On body, `6vh` is still 18px, but the other lengths change.

| | html | body |
| --- | --- | --- |
| `6vh` | 18px | 18px |
| `1lh` | 18px | 850.1px |
| `.006lh` | 0.11px | 5.1px |
| `3.1ch` | 24.8px | 54.92px |

The ellipse is now 47 times taller than wide. The stops are measured on the horizontal radius, then the height follows with the same ratio. At `3.1ch`, the pink stops 54.92px away from the center on the sides, and about 2,594px above and below it.

body only shows a slice of 120px of this shape, close to its center. By the calculation, the outer edges move by less than 0.02px in this slice. In my render, all the rows of the band are the same: the edges are straight.

### 7. The gap between the bars

The transparent center is now 5.1px on each side, and 240.9px above and below. It is taller than the band, so it cuts the pink shape in two from top to bottom. Through it, the background of html shows: it is magenta there, between its two discs.

By the calculation, each bar is 54.92 − 5.1 = 49.82px wide. On the target, the bars are 50px wide and 120px high, from x = 30 to 80, 90 to 140, 260 to 310 and 320 to 370. The gap is 10px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The bars cost one declaration for the font. Without `;font:37.5Q/24"` (113 characters), body draws two discs, and 22,778 pixels change.
- The gradient uses `ch` and `lh`, so the font changes it without writing it again. With `25px` instead of `3.1ch` (127 characters), the bars are only 20px wide, and 15,456 pixels change.
- `6vh` doesn't follow the font, and this is what stretches the ellipse. With `1lh` as the only radius (124 characters), body gets a large circle with a small hole, and 30,069 pixels change.
- `6vh` is one character shorter than `18px`, for the same picture. With `13vh` (129 characters), which is 39px, the discs of html become flat ellipses with a blurred edge, and 7,323 pixels change.
- The transparent stop makes the gap. Without `#0000.006lh` and the `0` after the pink (114 characters), there is one wide block, and 2,640 pixels change.
- The `0` after the pink repeats the previous position. With `.006lh` written again, the same picture takes 132 characters. With no position at all (126 characters), the pink blends into the transparent center, and 32,138 pixels change.
- No position after `#a82973`. With a `0`, the same picture takes 130 characters.
- `#0000` is shorter than `transparent`. With `transparent.006lh`, the same picture takes 134 characters.
- `font` sets the size and the line height at once. With `font-size:37.5Q;line-height:24`, the same picture takes 144 characters.
- The single quote mark is the shortest family here. With ` a`, a space and a letter, the same picture takes 129 characters. With nothing (127 characters), the declaration is ignored, and the bars disappear.
- `50vw 50vh` is shorter than `200px 150px`: with it, the same picture takes 130 characters. With `50vw` alone (123 characters), the vertical position is centered, the discs of html go behind body, and 9,256 pixels change.
- `243Q 201Q` saves 2 characters over `230px 190px`, and is less than half a pixel away from it.
- The second size is needed. With `243Q` alone (123 characters), the tiles are 300px high on html, the discs go to the top and bottom edges of the canvas, and 12,144 pixels change.
- The `0` in `margin:90 0` keeps body 400px wide. With `margin:90` (126 characters), it is 220px wide, only two bars are left, and 31,920 pixels change.
- No unit in the margin. With `90px 0`, the same picture takes 130 characters.
- The nested `*` is shorter than a `body` rule. With `}body{`, the same picture takes 131 characters.
- No space after `#0000` or after the parenthesis of the gradient. With the two spaces, the same picture takes 130 characters.
- Nothing is closed at the end. With `"}}</style>`, the quote is closed too, and the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,604 pixels differ from the target by more than 8 levels on a channel. 960 of them are eight columns one pixel wide, on the vertical edges of the bars, where Chrome blends the two colors. With `230px 190px` as the tile size (130 characters), the bars are exactly the ones of the target. The 644 others are on the outlines of the four discs. The two colors are exactly the ones of the target.

The page must have no doctype. With one, and with `90px` in the margin, body has a height of 0: the bars disappear, and only the four discs are left. The CSS Battle judge gives the official code a 100% match.
