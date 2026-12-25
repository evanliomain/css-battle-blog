---
title: "The bar ends where the ring begins: a round trident in 111 characters"
ref: 2025-01-10
permalink: /2025/01/10/the-bar-ends-where-the-ring-begins/
description: "How one gradient, read with two font sizes, draws the half ring and the vertical bar of the January 10, 2025 CSS Battle target, edge to edge."
target: /assets/targets/2025-01-10.png
target_url: https://cssbattle.dev/play/yR1YMEZEO78DGeVBxnAQ
colors: ["#ffe4e0", "#e05947"]
player: h_blierzt
chars: 111
score: 738.87
match: 100
code: |
  <stylE>*{background:radial-gradient(1q at top,#F763,6.25em,#E05947 0 50vh,#F763)0 110px;*{margin:90 175;font:0'
---

The January 10 target shows a thick coral red half ring, open at the top, on a very pale pink background. A vertical bar of the same red stands in the middle, so the whole looks like a trident with round prongs. H_Bliertz gives the same gradient to html and to body. On html, it draws the half ring. On body, the font size is 0, the hole of the ring closes, and the box is a plain red bar. The bar stops exactly where the ring begins.

Use **Teaching colors** to tell the tiles of html from body, and **Wide view** to see the tile above the canvas.

{% include animations/2025-01-10.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  background:
    radial-gradient(
      1q at top,                /* a circle, centered on the top edge */
      #F763,                    /* a see-through red: pale pink on white */
      6.25em,                   /* a color hint: 100px on html, 0 on body */
      #E05947 0 50vh,           /* red, up to 150px */
      #F763)                    /* pale pink beyond */
    0 110px;                    /* the tiles move down by 110px */
  * {                           /* body only */
    margin: 90 175;             /* 50 × 120px */
    font: 0'                    /* on body, 1em = 0 */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it needs a parent that matches too: of the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given. Here is what I read:

| | x | y | size | font size |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 16px |
| body | 175 to 225 | 90 to 210 | 50 × 120px | 0px |

### 2. A half ring on html

`at top` puts the center of the gradient in the middle of the top edge of the tile. The upper half of the circle would be outside the tile, so it is never painted.

From the center, the gradient is pink up to `6.25em`, red up to `50vh`, then pink again. On html, 6.25em is 6.25 × 16 = 100px. `50vh` is half the height of the canvas, 150px.

### 3. A length with no color, then a 0

`6.25em` stands alone between two commas. It is not the position of a color. It is a color hint: it tells where the middle of the blend between the pink and the red falls.

The red asks for the position 0. But a position can't come before the previous one, and the hint counts too: the 0 is pushed to 100px. The middle of the blend is now at its very end, so nothing is blended. The pink stays plain up to 100px, and the red starts at once. I checked it in two ways:

- with `6.25em` written in place of the `0`, no pixel changes;
- on html alone, with the red at `150px` in place of `0`, the blend shows. It runs from the center to 150px, and it is halfway at 100px: `#ef9d93`.

### 4. An edge without a 0

The last pink has no position. It would be at the end of the radius, `1q`: a quarter of a millimeter, 0.945px. It is pushed too, to 150px, where the red ends. So this edge is sharp as well, and no `0` has to be written for it.

### 5. The tile above cuts the ring

`0 110px` moves the tile down by 110px. The center of the ring is now at (200, 110).

The background repeats, so there is another tile right above, from y = -190 to y = 110. Its own half ring ends 150px below its top edge, at y = -40, outside the canvas. The part that shows in the canvas is all pink. That is why the ring is cut flat at y = 110.

### 6. No hole on body

body has the same gradient, but its tiles are 50 × 120px, the size of the box. They start 110px lower too, at y = 90 + 110 = 200. So body shows two pieces: the end of one tile over 110px, then the start of the next one over 10px.

An `em` is counted with the font size of the element. `font:0'` sets it to 0 on body, so 6.25em is 0 too, and the first pink has no room left.

`50vh` does not depend on the font: the red still goes up to 150px. The furthest point of a tile is at √(25² + 120²) = 122.6px from its center. So the last pink does not show either. With blue in place of the two pinks, on body only, no pixel changes. body is all red, and the seam between the two pieces does not show.

Without `font:0'`, body has a hole of 100px. Its see-through pink adds up with the one of html, and most of the bar turns to a darker pink, mostly `#ffcec8`.

### 7. The bar stops at the ring

`margin:90 175` has only two values, so the 90 is used at the top and at the bottom. The bar ends at y = 300 − 90 = 210. The hole of the ring ends at 110 + 100 = 210, on the vertical line x = 200. The two edges meet there.

On the sides of the bar, the hole ends a little higher, at y = 206.8. The two bottom corners of body go over the ring, and it is red on red.

With `margin:90 175 91`, the bar is 1px shorter. A gap of 20 pixels opens on the row just above y = 210, from x = 190 to x = 210.

### 8. A see-through pink

`#F763` has four digits: F, 7, 6 for red, green and blue, and 3 for the opacity. It is `#ff7766` at 3/15, or 20%. The page under it is white. In my Chrome, the mix is `#ffe4e0`, the pink of the target, give or take one level out of 255.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| half ring, outside | 50 to 350 | 110 to 260 |
| half ring, inside, at the top | 100 to 300 | from 110 |
| bar | 175 to 225 | from 90 |

## Golf notes

My Chrome does not give the see-through pink a single value: it wavers by one level from one pixel to the next. So below, "the same picture" means that no pixel moves by more than 2 levels out of 255, compared with my render of the official code. A changed pixel is one that moves by more than that.

- `;font:0'` costs 8 characters and saves naming the red twice. With the gradient on html only, `25vw` in place of `6.25em`, and `background:#E05947` on body, the same picture takes 120 characters.
- The hole has to be in `em`. `25vw` is also 100px and saves 2 characters (109), but body keeps the hole, and 4,948 pixels change.
- The end of the red must not be in `em`. With `9.375em` (114 characters), there is no red left on body, and 6,000 pixels change: the whole bar.
- `50vh` is one character shorter than `150px`, for the same picture.
- The hint saves nothing by itself: `#F763,6.25em` and `#F763 6.25em` have the same length, and both give the same picture in 111 characters.
- Without `6.25em,` (104 characters), the red starts at the center on html too. The half ring is a half disc, and 10,766 pixels change.
- The `0` after the red keeps the inner edge sharp. Without it (109 characters), the pink turns to red little by little, up to 150px, and 29,654 pixels change. Repeating `6.25em` there gives the same picture in 116 characters.
- `1q` is shorter than `circle`, and it lets the last pink go without a position. With `circle` (115 characters), the red fades out up to the corners of the tile, and 83,634 pixels change. It needs a `0` after the last pink, and then the same picture takes 117 characters.
- With a size of `0` in place of `1q` (110 characters), no red is painted at all.
- `top` is a full position: the browser adds the horizontal center. With `50%0`, the same picture takes 112 characters. Without ` at top` (104 characters), the ring is whole, and 44,850 pixels change.
- The repeat of the background is useful. With `no-repeat` after the position (121 characters), the canvas is white above y = 110, the bar loses its first 110px, and 48,500 pixels change.
- `110px` needs its unit. Without it (109 characters), the whole background is dropped, and the canvas is white.
- One value for the top and the bottom is enough, because the bar has to stop at 90px from the bottom too. With `91 175` (111 characters), 70 pixels change: the 50 of its top row, and the 20 of the gap.
- `#F763` is written twice, and each time it is 2 characters shorter than `#FFE4E0`. With the opaque pink, the same picture takes 115 characters. The opacity has to be 3: with `#F762`, the background is `#ffedeb`, and with `#F764`, it is `#ffdbd6`.
- `font` needs a size and a family. The apostrophe opens an empty name, and the end of the file closes it. With `font:0` alone (110 characters), the declaration is dropped, and 4,948 pixels change. With `font:0 a`, the same picture takes 112 characters, and with `font-size:0`, 115.
- This open apostrophe has to come last. With the nested rule placed before the background, it swallows the rest of the code, and the canvas is white. Closed, `font:0''}`, the same picture takes 112 characters.
- The rules are nested. With `*{` and `* *{` written one after the other, the same picture takes 113 characters. With `body{` in place of the nested `*{`, it takes 114.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 115 characters.
- No space between the `)` and the `0`. With one, the same picture takes 112 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 122 characters.
- The capital `E` of `<stylE>` saves nothing: `<style>` gives the same picture in 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 387 pixels differ from the target by more than one level. All of them are on the two curves of the ring, less than 0.6px away from the edge. In my Chrome, the edges of the gradient have no smoothing, and those of the target do. The straight edges are identical.

The page has no text, but the hole depends on the default font size. With 20px on html in place of 16px, its radius is 125px, and 8,774 pixels change. The font itself changes nothing: with 16px Arial or 16px monospace on html, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 40,086 pixels change. Adding `px` is not enough: body has no height, html is only 90px high, and 38,412 pixels change. It also takes a height of 120px on body to get the same picture back. The CSS Battle judge gives the official code a 100% match.
