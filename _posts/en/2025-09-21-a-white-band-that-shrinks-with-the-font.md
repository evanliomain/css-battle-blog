---
title: "A white band that shrinks with the font: three linked discs in 184 characters"
ref: 2025-09-21
permalink: /2025/09/21/a-white-band-that-shrinks-with-the-font/
description: "How one background, read at two font sizes and then mirrored, draws the three linked discs of the September 21, 2025 CSS Battle target."
target: /assets/targets/2025-09-21.png
target_url: https://cssbattle.dev/play/otGhmtVlOzmtMHEgsqWr
colors: ["#ffffff", "#5aa4b7", "#30383f"]
player: gunnar
chars: 184
score: 669.25
match: 100
code: |
  <style>*{background:conic-gradient(#FFF)0/52em 38q no-repeat,radial-gradient(1q,#FFF 1.67lh,#5AA4B7 0 53q,#30383F 0 52ch,#0000);*{margin:0 50%0 0;-webkit-box-reflect:right;font:2q/8pt'
---

The September 21 target shows three turquoise discs in a row on a dark blue-grey background. A white band links them. It ends with a round tip inside the two side discs, and it crosses the middle disc, where it swells into a larger circle. Gunnar Bittersmann gives the same background to html and to body. The middle disc comes from html. The left one comes from body, where a tiny font shrinks part of the drawing. A reflection makes the right one.

Use **Teaching colors** to tell html, body and the reflection apart.

{% include animations/2025-09-21.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                   /* html and body */
  background:
    conic-gradient(#FFF)              /* the band, plain white */
      0/52em 38q no-repeat,           /* on the left, centered vertically */
    radial-gradient(1q,               /* the disc, under the band */
      #FFF 1.67lh,                    /* white center */
      #5AA4B7 0 53q,                  /* turquoise, up to 50.08px */
      #30383F 0 52ch,                 /* dark, seen on html only */
      #0000);                         /* then see-through */
  * {                                 /* body */
    margin: 0 50%0 0;                 /* the left half */
    -webkit-box-reflect: right;       /* and its mirror image */
    font: 2q/8pt'                     /* smaller em, lh and ch */
```

## How it works

### 1. Two boxes, one background

The page has no doctype, so it is in quirks mode, and html fills the canvas: 400 × 300px. body fills the height too. Its right margin is 50% of 400px, so it is 200px wide and stands on the left half.

`*` gives the same background to both. The inner `*{…}` only matches what is inside html. It gives body its margin, its reflection and its font.

The two layers use two kinds of units:

- `q` is fixed: 1q is a quarter of a millimeter, or 0.945px;
- `em`, `lh` and `ch` follow the font of each box.

| | html | body |
| --- | --- | --- |
| font size | 16px | 2q = 1.89px |
| line height | 18px | 8pt = 10.67px |
| `52em`: width of the band | 832px | 98.27px |
| `1.67lh`: radius of the white circle | 30.06px | 17.81px |
| `52ch`: end of the dark part | 416px | 48.88px |
| `38q`: height of the band | 35.91px | 35.91px |
| `53q`: radius of the disc | 50.08px | 50.08px |

These are the values in my Chrome.

### 2. html draws the middle disc

The radial gradient is centered on html, at (200, 150). It is white up to 30.06px, turquoise up to 50.08px, then dark up to 416px. The corners of the canvas are 250px away from the center, so the dark part covers everything, and `#0000` never shows here.

The white band is painted over the gradient. In `0/52em 38q`, the `0` is the horizontal position. The vertical one is not written, so it is `center`: the band is in the middle of the height. At 832px wide, it crosses the whole canvas. The white circle is larger than the band, so it sticks out above and below.

### 3. body draws the left disc

body is 200px wide, so its gradient is centered at (100, 150). The turquoise still stops at 50.08px. But the white circle is smaller, and `52ch` is now 48.88px, less than `53q`. A stop cannot go back before the previous one. The dark part has no width left, and `#0000` starts right after the turquoise.

So body is see-through around its disc, and the disc of html stays visible.

The band of body stops at x = 98.27, almost at the center of the disc. The white circle has a radius of 17.81px, and half of the band is 17.95px: they have nearly the same height. The circle gives the band its round tip, close to x = 118.

Between x = 118 and x = 150, the turquoise of body covers the band of html. That is why the band seems to stop inside the disc, then to start again behind it.

### 4. The reflection draws the right disc

`-webkit-box-reflect:right` adds a mirror image of body right next to it, from x = 200 to x = 400. The disc lands at (300, 150), and the band now comes in from the right. The mirror image is see-through in the same places as body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| discs | 53 to 147, 153 to 247, 253 to 347 at y = 131, just above the band | 100 to 200 |
| band | 0 to 118, 150 to 250, 282 to 400 at y = 150 | 132 to 168 |
| circle in the middle | 176 to 224 at y = 131 | 120 to 180 |

### 5. Why the gradient has a size of 1q

With a single length, the gradient is a circle with a radius of 1q. The last stop has no position, so it goes to the end of the gradient: 1q. That is far before 53q, so it is pushed to the previous stop. The change from the disc to `#0000` is sharp.

With `circle` instead of `1q`, the end is the farthest corner. In body, the dark part then fades out slowly, up to 180px from the center, and it veils the middle disc.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The background is 118 characters long. It is written once and used three times: on html, on body and in the reflection.
- `52em` does two jobs. With `832px` (185 characters), the band of body crosses its whole box, and 2,582 pixels change. With `98px` (184 characters), the band of html stops too early, and 1,697 pixels change.
- `1.67lh` does the same for the white circle. With `30px` (182 characters), the side discs get the large circle, and 2,682 pixels change. With `18px` (182 characters), the middle disc loses it, and 874 pixels change.
- `52ch,#0000` makes the dark part disappear on body. If the gradient ends at `#30383F 0` (173 characters), body and its reflection hide the middle disc, and 8,126 pixels change.
- `1q` is also shorter than `circle`: with `circle`, the code takes 188 characters, and 56,652 pixels change. With no size at all (181 characters), the discs become ellipses, and 61,328 pixels change.
- The band needs only one position value. With `50%` instead of `0` (186 characters), the band of body is centered on its disc, and 2,630 pixels change.
- `conic-gradient(#FFF)` is a plain color with a single stop. With `linear-gradient(#FFF)`, the same picture takes 185 characters.
- `margin:0 50%0 0` removes the default margin of body and sets its width at the same time. With `margin:0;width:50%`, the same picture takes 187 characters.
- `font:2q/8pt'` sets the font size and the line height together. With `font-size:2q;line-height:8pt`, the same picture takes 200 characters.
- `font` needs a font name. The single `'` opens an empty one, and the end of the file closes it. With a one-letter name, ` a`, the same picture takes 185 characters.
- `38q` is one character shorter than `36px`, and `53q` one shorter than `50px`.
- `#0000` is six characters shorter than `transparent`: with it, the same picture takes 190 characters.
- `*{*{` is shorter than two separate rules: with `*{…}&>*{…`, the same picture takes 186 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 195 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 797 pixels differ from the target. 567 of them are on the edges of the circles, less than 1px away from the curve. The other 230 are on the last row of the band, at y = 167: `38q` is a bit less than 36px, so this row is not quite white. With `36px`, those 230 pixels are identical to the target, and only pixels on the edges of the circles differ.

The page must have no doctype. With one, the whole canvas is white in my Chrome. The CSS Battle judge gives the official code a 100% match.
