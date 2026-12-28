---
title: "A disc cut so thin that it looks flat: a band and two half discs in 121 characters"
ref: 2024-11-07
permalink: /2024/11/07/a-disc-cut-so-thin-that-it-looks-flat/
description: "How one radial gradient, read with two fonts, draws the band and the two half discs of the November 7, 2024 CSS Battle target."
target: /assets/targets/2024-11-07.png
target_url: https://cssbattle.dev/play/mhhEJfJJMqghCk3GXvR2
colors: ["#243d83", "#6592cf"]
player: eguiluz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{background:radial-gradient(1Q at bottom,#243d83 8.13em,#6592cf)0 215px/.7lh 15em;margin:0 65 42;*{font:54%/50vw"
---

The November 7 target shows a navy band across a light blue background. A navy half disc stands on the band. Right under it, a light window is open in the band, with a second half disc at the bottom. David Eguiluz draws all of it with one gradient, a disc, given to html and to body. On html, the disc is large and its tile is only 12.6px wide. Such a thin slice looks flat, and its copies make the band. On body, another font makes the disc smaller and the tile wider, and the half discs show.

Use **Teaching colors** to tell what html paints from what body paints, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2024-11-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  background:
    radial-gradient(
      1Q at bottom,          /* a circle, centered at the bottom of the tile */
      #243d83 8.13em,        /* navy up to 130.08px, or 70.24 on body */
      #6592cf                /* light blue beyond */
    )
    0 215px /                /* a tile starts at y = 215, so another ends there */
    .7lh 15em;               /* tile: 12.6 × 240px, or 140 × 129.6 on body */
  margin: 0 65 42;           /* on html, then again on body */
  * {                        /* body only */
    font: 54%/50vw"          /* 8.64px, with lines 200px high */
```

## How it works

### 1. Two boxes, the same margins

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both, so both get the background and the margins. The second `*` is nested in it. Of the two boxes, it only matches body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height, minus their margins. Here is what I read:

| | x | y | size | font size |
| --- | --- | --- | --- | --- |
| html | 65 to 335 | 0 to 258 | 270 × 258px | 16px |
| body | 130 to 270 | 0 to 216 | 140 × 216px | 8.64px |

The two margins of 65px add up: body starts at x = 130.

The background of html is not limited to its box. It covers the whole canvas.

### 2. A disc that depends on the font

The disc is centered at the bottom of its tile, so only its top half shows. All its sizes follow the font:

| | html | body |
| --- | --- | --- |
| font size, `1em` | 16px | 8.64px |
| line height, `1lh` | 18px | 200px |
| radius, `8.13em` | 130.08px | 70.24px |
| tile width, `.7lh` | 12.6px | 140px |
| tile height, `15em` | 240px | 129.6px |

The 18px are the default line height in my Chrome.

`1Q` is a quarter of a millimeter, 0.945px. A single length asks for a circle, not an ellipse. The light blue has no position, so it would be at the end of this tiny radius. It can't come before the navy, so the browser moves it to `8.13em`. Navy stops there and light blue starts there, with no fade.

### 3. On html, a slice of the disc

The disc is 260.16px across, and the tile only 12.6px wide. It keeps the very middle of the disc. From the center of the tile to its side, there are 6.3px. Over that distance, the edge of a circle with a radius of 130.08px goes down by 0.15px. It looks flat.

The tiles repeat across the canvas, side by side, and the slices make a straight band. The position puts the bottom of the tiles at y = 215. The top of the band is at 215 − 130.08 = 84.92. On my render, the band goes exactly from y = 85 to y = 215.

As all the slices are the same, it doesn't matter where they start. With the tiles of html moved by 6px to the right, no pixel changes.

With tiles as wide as html, `100% 15em`, the band is gone: large half discs show in its place.

### 4. On body, a whole half disc

`font:54%/50vw"` changes both units at once. 54% of 16 is 8.64px, and `50vw` is half of the 400px of the canvas: 200px. The disc gets smaller, and the tile gets eleven times wider.

A tile is now 140px wide, exactly like body, and the disc is 140.48px across. The whole half disc fits, give or take 0.24px on each side.

Without the font rule, body still has its background, but it paints the same band as html, at the same place. Only the band is left on the canvas.

### 5. Two half discs, 129.6px apart

The tiles of body are 129.6px high. One ends at y = 215. The one above it ends at 215 − 129.6 = 85.4. That is where the first half disc stands, right on the top of the band.

The light blue of these tiles hides the band of html, from x = 130 to x = 270. That is the window.

The tile above ends at y = -44.2, off the canvas.

### 6. The bottom margin hides a third half disc

A new row of tiles starts at y = 215. On body, its half disc starts at 215 + 129.6 − 70.24 = 274.4. The two margins of 42px stop body at 300 − 2 × 42 = 216, well before that. With `margin:0 65`, body goes down to y = 300, and the top of a third half disc shows at the bottom of the canvas.

There is room to spare. In my Chrome, any whole number from 13 to 47 gives the same picture as `42`.

### 7. On the target

| | x | y | size |
| --- | --- | --- | --- |
| band | 0 to 400 | 85 to 215 | 400 × 130px |
| window | 130 to 270 | 85 to 215 | 140 × 130px |
| half disc on the band | 130 to 270 | 15 to 85 | 140 × 70px |
| half disc in the window | 130 to 270 | 145 to 215 | 140 × 70px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The font is what saves a second gradient. With one gradient for html and one for body, sizes `130px` and `5%15em`, then `70.24px` and `100%60%`, the same picture takes 182 characters.
- With the same values in two variables, `var(--r,130px)` and `var(--s,5%15em)`, set again on body, it takes 144.
- Without the font rule (104 characters), only the band is left, and 18,340 pixels change.
- The font must be on body only. On both boxes (119 characters), html gets half discs instead of the band, and 53,657 pixels change.
- The line height is what widens the tile. Without `/50vw` (116 characters), body has narrow tiles too: it paints flat strips, and 4,300 pixels change. `9px` in place of `.7lh` (120 characters) gives this same count.
- The tile must be as wide as body. With `1lh` (120 characters), it is 200px wide, the half discs are off center and cut on the right, and 6,164 pixels change.
- The height of the tile brings the upper half disc. Without `15em` (116 characters), the tiles are as high as their box, that half disc is gone, and 8,046 pixels change.
- The quote opens an empty font name. `font` needs a name, and `"` does the job in one character, with no space before it and no closing quote. With ` a`, the same picture takes 122 characters. With nothing (120 characters), the whole `font` is ignored, and 18,340 pixels change.
- `50vw` is one character shorter than `200px`, which gives the same picture in 122 characters. `54%` is shorter than `8.64px`, which gives it in 124.
- The margins apply twice, so `65` is enough for 130px. On body only, `margin:0 130 42` gives the same picture in 122 characters.
- The third margin is needed. Without `42` (118 characters), the third half disc shows, and 2,018 pixels change. With `9` (120 characters), it still shows, and 374 pixels change.
- The top margin is `0`, so html and body start at the same height, and one `215px` is right for both. This one needs its unit: with `0 215` (119 characters), the background is ignored, and the page is white.
- `1Q` is shorter than `circle`, and the light blue needs no position. With `circle`, it needs a `0` after the light blue, and the same picture takes 127 characters. Without that `0` (125 characters), the navy fades out, and 70,822 pixels change.
- `)0 215px` needs no space after the parenthesis. With one, the same picture takes 122 characters.
- The rules are nested. With `}* *{` for the second one, the same picture takes 124 characters. With a nested `body{`, it takes 124 too.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 125 characters.
- Nothing is closed at the end. With `"}}</style>` added, the same picture takes 132 characters.

## If you try it at home

The target is a JPEG image, so its colors vary a little around those of the code. To compare, I give each of its pixels, and each pixel of my render, the closer of the two colors. In my Chrome (version 159 when this was written), 165 pixels then differ, all on the curves of the two half discs. On the straight edges, no pixel differs.

In my render, the top row of the window, at y = 85, is a blend of the two colors, because the upper half disc stops at y = 85.4.

The band follows the default font size. With `monospace` on html, my Chrome uses 13px there: the band starts too low, and 11,440 pixels change. With Arial or Verdana, I get the same picture.

The page must have no doctype. With one, the margins are ignored because `65` and `42` have no unit. body has no height, only the band is left, and 18,340 pixels change. Adding `px` is not enough: body still has no height, and the count is the same. With `height:216px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
