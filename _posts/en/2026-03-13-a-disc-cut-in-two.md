---
title: "A disc cut in two, then repeated: a string of beads in 94 characters"
ref: 2026-03-13
permalink: /2026/03/13/a-disc-cut-in-two/
description: "How one border-image, read by html and by body, makes the March 13, 2026 CSS Battle target: five pale yellow discs linked by a thin bar."
target: /assets/targets/2026-03-13.png
target_url: https://cssbattle.dev/play/DWIV3SHIYFJ1PCA3W6et
colors: ["#fade8b", "#6d1b24"]
player: selenit
chars: 94
score: 763.29
match: 100
code: |
  <style>*{border-image:radial-gradient(1q,#FADE8B 24q,#6D1B24)51%167/70%9%round;*{margin:145 11
---

The March 13 target shows five pale yellow discs in a row, linked by a thin bar, on a dark red background. It looks like a string of beads. Ilya Streltsyn draws everything with one `border-image`, shared by html and body. Its image holds a single disc. On html, the disc is cut in two and repeated five times. On body, which is only 10px high, the same image gives the bar.

Use **Teaching colors** to tell the two halves of the discs from the bar.

{% include animations/2026-03-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  border-image:
    radial-gradient(
      1q,                        /* a tiny circle, for sharp edges */
      #FADE8B 24q,               /* yellow up to 22.7px */
      #6D1B24                    /* dark red everywhere else */
    )
    51% 167                      /* cuts: top and bottom, left and right */
    / 70% 9%                     /* border widths, same order */
    round;                       /* a whole number of copies */
  * {                            /* body, but not html */
    margin: 145 11               /* a box of 378 × 10px */
```

## How it works

### 1. A disc in the middle

The image is a radial gradient. It is as large as the box, and its center is the center of the box. On html, the image is 400 × 300px.

- Yellow goes up to `24q`. `1q` is a quarter of a millimeter, 0.945px, so the disc has a radius of 22.7px.
- The dark red has no position. By default it is at 100%, the edge of the circle. The circle has a radius of `1q`, less than one pixel, and a stop can't come before the previous one. So this stop is moved up to 24q, and the edge of the disc is sharp.

### 2. Cuts that overlap

A border-image cuts its image into nine pieces: four corners, four sides and a middle. `51%167` says where. With two values, the first one is for the top and the bottom, the second one for the left and the right. A number without a unit is in pixels of the image.

- 167 from the left and 167 from the right: 400 − 334 = 66px are left between the two cuts. The disc is 45.4px wide, so it fits.
- 51% of 300px is 153px. The top piece goes from 0 to 153, and the bottom piece from 147 to 300. They share 6px, and each one keeps a bit more than half of the disc.

The cuts at the top and at the bottom add up to more than 100%. Nothing is left between them: the left piece, the right piece and the middle piece are empty. Only the corners, the top and the bottom are painted.

### 3. Borders that are too thick

After the slash, `70%9%` gives the thickness of the border: 70% of the height at the top and at the bottom, 9% of the width on the left and on the right. On html, that is 210px and 36px.

But 210 + 210 = 420px, and html is only 300px high. In this case, the browser reduces all the widths by the same factor, here 300/420, or 5/7.

- The top and the bottom become 150px each. They meet in the middle of the canvas.
- The left and the right become 25.7px. My Chrome paints them 25px wide.

There is no `border-style` and no `border-width` in the code. The border itself is 0px wide, but the image has its own widths, and it is painted all the same.

### 4. round

The top piece is 66 × 153px. It is reduced to a height of 150px, so its width becomes 64.7px. It has to fill the 350px between the two corners: that is 5.4 copies. `round` takes the closest whole number, 5, and stretches the copies to 70px. The bottom does the same.

The halves meet at y = 150. The disc is 6% wider because of `round`, and 6px higher because of the overlap, minus 2% for the reduction. The two changes almost balance out: the discs are 48.1px wide and 50.3px high.

### 5. The dark canvas

It isn't a background. The corners and the copies contain the dark red of the gradient, and together they cover all of html. To check it, I put a green background on both elements: not a single pixel changes.

html fills the canvas because CSS Battle pages have no doctype. In this mode, called quirks mode, html is as high as the window. With a doctype, html is only 8px high in my Chrome.

### 6. The same image on body

`margin:145 11` leaves a box of 378 × 10px for body. The image is redrawn for this box: it is 10px high, so only a horizontal slice of the disc is left in it.

| | html | body |
| --- | --- | --- |
| Size of the image | 400 × 300 | 378 × 10 |
| Between the cuts at 167 | 66px | 44px |
| Yellow in that part | a disc | everything |
| Height of the top and the bottom | 150px | 5px |
| Left and right sides | 25.7px | 24.3px |
| Copies | 5 | 8 |

The disc is 45.4px wide in the middle, and still 44.2px wide at the top and bottom edges of the image. The 44px between the cuts are all yellow. `round` makes 8 copies of them, and they look like one bar.

The factor is 5/7 again, because 70% + 70% is 140% for any height. The left side of body is 24.3px wide and dark red. The bar starts at 11 + 24.3 = 35.3px, almost where the first disc starts.

## Golf notes

- The bar costs `;*{margin:145 11`, 16 characters, and no new color. Without it (78 characters), body keeps its default margin of 8px and covers html with seven narrower discs: 5,540 pixels change.
- The 11 matters. With `145 0` (93 characters), body is 400px wide, and 66px are left between the cuts, like on html. The yellow parts fall on the five discs, and the bar between them is gone: 900 pixels change.
- `167` works as a number, not as a percentage. With `51%41.75%` (97 characters), html doesn't change. But on body the cuts move with the width, the dark red comes back between them, and the same 900 pixels change.
- `167px` (96 characters) is not valid here: these numbers have no unit. The declaration is dropped, and the canvas is white.
- `70%9%` counts on the reduction. With widths that fit, the shortest way I found to the same picture is `50%6.4%`, 96 characters. With `50%9%` (94 characters too), nothing is reduced: the sides stay 36px wide, the discs are closer together, and 2,828 pixels change.
- `51%` makes the discs higher. With `50%` (same length), nothing overlaps: the discs are 46px high instead of 50, and 1,560 pixels change. With `52%`, the pieces are reduced more, six copies fit instead of five, and 7,376 pixels change.
- `round` costs 5 characters. Without it (89 characters), a single copy is stretched into a long ellipse, and 6,748 pixels change. With `repeat` (95 characters), the copies keep their width and are cut at both ends: 3,144 pixels change. With `space` (94 characters), white gaps open between them: 11,578 pixels change.
- `1q` is the short way to a sharp circle. Without it (91 characters), the yellow fades up to the corners of the image, and 113,915 pixels change. With `circle` and a 0 at the end, `circle,#FADE8B 24q,#6D1B24 0`, the same picture takes 100 characters.
- There is no space after `)` or after a `%`. With `51% 167/70% 9% round`, the same picture takes 97 characters.
- `*{*{` reaches html, then body. With `body{` for the nested rule, the same picture takes 97 characters.
- The end of the code closes everything. With `}}</style>`, the same picture takes 104 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 613 pixels are not identical to the target. They are all on the round edges of the five discs. The top, the bottom and the sides of the shapes are at the same place, and so is the bar. The CSS Battle judge gives the code a 100% match.
