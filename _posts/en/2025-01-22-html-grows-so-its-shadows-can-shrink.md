---
title: "html grows so its shadows can shrink: a tower with a door in 118 characters"
ref: 2025-01-22
permalink: /2025/01/22/html-grows-so-its-shadows-can-shrink/
description: "How three shadows of one very tall box, two of them shrunk, draw the yellow tower of the January 22, 2025 CSS Battle target."
target: /assets/targets/2025-01-22.png
target_url: https://cssbattle.dev/play/GJ2Gdi3V9G0qIFQEkKhG
colors: ["#de6b67", "#eddf5a"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 118
score: 729.91
match: 100
code: |
  <style>*{background:#DE6B67;box-shadow:0-28q,0-17lh 0-40vw,0-431q 0-198q;color:EDDF5A;margin:60%0-400;*{margin:-90 186
---

The January 22 target shows a yellow tower on a coral red background. It has a thin bar on top and a red door at the bottom, and a yellow band crosses the whole canvas at its foot. James Whitehead draws all the yellow with three shadows of html: one copy of the box, and two that are shrunk on all four sides. For that, html needs a lot of height, so it goes 400px below the canvas. body is the door.

Use **Wide view** to see how far html and body go down, and **Teaching colors** to tell the three shadows apart.

{% include animations/2025-01-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  background: #DE6B67;          /* the canvas, and the door */
  box-shadow:
    0-28q,                      /* 1. the band, 26.46px up */
    0-17lh 0-40vw,              /* 2. the block, 160px off each side */
    0-431q 0-198q;              /* 3. the bar, 187.09px off each side */
  color: EDDF5A;                /* the yellow of the three shadows */
  margin: 60%0-400;             /* html: 400 × 460px, from y = 240 */
  * {                           /* body */
    margin: -90 186             /* 28 × 640px, from y = 150 */
```

## How it works

### 1. Two boxes, two margins

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left.

The outer `*` matches both. The nested `*` only matches what is inside html, so body. It comes later, so body keeps its own margin, `-90 186`. It has the same background, the same text color and the same shadows as html.

### 2. html is 460px high

`margin:60%0-400` has three values: the top, the sides, the bottom.

- Top: a percentage in a margin is counted on the width. 60% of 400px is 240px.
- Sides: 0. html is as wide as the canvas.
- Bottom: the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 240 + 400 = 460px.

html goes from y = 240 to y = 700. Its background also fills the canvas, so html can't be seen as a box.

### 3. The band is what sticks out

None of the three shadows has a blur: they are sharp copies of html. The first one only goes up, by `28q`. A `q` is a quarter of a millimeter, or 0.945px, so that is 26.46px.

A shadow is never painted under its own box. Below y = 240, there is html, so there is no yellow. Only the strip that sticks out at the top is left, from y = 213.54 to y = 240, over the whole width.

### 4. The block and the bar are shrunk copies

In a shadow, the third length is the blur, 0 here, and the fourth one is the spread. When it is negative, the copy loses that much on each side. So it loses it twice in width, and twice in height.

| shadow | spread | size | moves up by | x | y |
| --- | --- | --- | --- | --- | --- |
| 1, band | none | 400 × 460px | `28q` = 26.46px | 0 to 400 | 213.54 to 673.54 |
| 2, block | `-40vw` = -160px | 80 × 140px | `17lh` = 306px | 160 to 240 | 94 to 234 |
| 3, bar | `-198q` = -187.09px | 25.83 × 85.83px | `431q` = 407.24px | 187.09 to 212.91 | 19.84 to 105.67 |

The spread moves the top edge too. For the block: 240 − 306 + 160 = 94.

`vw` is 1% of the width of the canvas, so 4px. `lh` is the height of a line of text, 18px here.

The block stops at y = 234, inside the band. The bar goes 11.67px further down than the top of the block. The three copies overlap, and they have the same yellow: only one shape is left.

### 5. Why -400

The block loses 320px of height, and the bar 374.17px. With `margin:60%0 0`, html is only 60px high. There is nothing left of these two shadows, and only the band remains.

The bar has to reach the block, at y = 94. With `-389`, html is 449px high, and no pixel changes. With `-388`, a line of 26 pixels shows between the bar and the block. Lower is not a problem: with `-999`, no pixel changes either.

### 6. body is the door

body is inside html. Its top margin brings it 90px higher: 240 − 90 = 150. The sides leave 400 − 2 × 186 = 28px. The bottom margin is -90px too, so body is 460 + 2 × 90 = 640px high.

html gave its background to the canvas, so body keeps its own. It is painted after the shadows of html, and it cuts a red door in the block and in the band. Below y = 240, everything is the same red, and body can't be seen anymore.

body has the three shadows as well, but they don't show. The first one is a strip of 28px above the door, yellow on the yellow of the block. The two others lose at least 320px of width, and body is only 28px wide: nothing is left of them.

### 7. Against the target

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bar | 187 to 213 | 20 to 94 |
| block | 160 to 240 | 94 to 214 |
| band | 0 to 400 | 214 to 240 |
| door | 186 to 214 | 150 to 240 |

The block, the door and the bottom of the band are exactly in place. The band starts 0.46px too high, and the bar 0.16px too high. The bar is 0.09px too narrow on each side.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The yellow is written once, in `color`: a shadow without a color takes the one of the text. Written in the three shadows instead, the same picture takes 126 characters.
- `EDDF5A` has no `#`: quirks mode accepts it in `color`. With it, the same picture takes 119 characters.
- `background` and `box-shadow` don't have this tolerance. Without the `#` of the background (117 characters), the declaration is dropped, the canvas is white, and 100,744 pixels change. With `EDDF5A` without a `#` in the three shadows, there is no shadow left.
- `28q` is one character shorter than `26px`. With `26px` (119 characters), the band starts right at y = 214, and 400 pixels change. With `27q` (118 characters too), it starts at y = 214.49, and 800 pixels change.
- `17lh` is one character shorter than `306px`, and `40vw` one shorter than `160px`. Each of these gives the same picture in 119 characters.
- `431q` and `198q` each save one character over `407px` and `187px`. With these two (120 characters), the bar falls on whole pixels, and 174 pixels change.
- The blur has to be written, even at 0. With `0-17lh-40vw` (116 characters), `-40vw` is read as the blur, which can't be negative. The whole list is dropped, and the 19,750 pixels with some yellow turn red.
- `60%` is as long as `240`, but the 0 can touch the `%`. With `240 0-400`, the same picture takes 119 characters.
- Without the -400, `margin:60%0` (114 characters), the bottom margin is 240px too, and html has no height left. 19,022 pixels change.
- `*` gives the background to body too. With `&{` in its place (118 characters too), only html has it, and there is no door: 2,548 pixels change. It is the same count with `margin:186` on body (114 characters), without the -90: body starts at y = 240, below the band.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 120 characters.
- The minus signs need no space before them. With a space in front of six of them and after the `%`, the same picture takes 125 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 124 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 128 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its red is mostly `#de6b68`, not `#de6b67`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), no pixel then differs from the target. The top of the band falls between two pixels: in the row y = 213, 320 pixels are a mix of red and yellow.

`17lh` depends on the font. In my Chrome, a line is 18px high with Times, the default font, and also with Arial or Helvetica. With Georgia or Verdana, it is 19px: the block starts at y = 77, 17px too high.

body ends at y = 790, so the page can scroll down. My render hides the scrollbars. In a window that is only 385px wide, as with a 15px scrollbar, html starts at y = 231, and 11,254 pixels change over those 385 columns.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and no yellow is left: 19,750 pixels change. Adding `px` and the `#` is not enough: html no longer fills the height, it is 0px high, and there is still no yellow. With `height:460px` on html and `height:640px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
