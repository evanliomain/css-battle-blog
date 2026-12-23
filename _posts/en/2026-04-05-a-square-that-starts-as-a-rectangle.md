---
title: "A square that starts as a rectangle: a cross and four bars in 127 characters"
ref: 2026-04-05
permalink: /2026/04/05/a-square-that-starts-as-a-rectangle/
description: "How a dashed border, two outlines and two nested scales draw a pink cross and four teal bars in the April 5, 2026 CSS Battle target."
target: /assets/targets/2026-04-05.png
target_url: https://cssbattle.dev/play/PqOmJr58g8ZL4bZsZDAc
colors: ["#d7d7d7", "#457d81", "#c47f7d"]
player: h_blierzt
chars: 127
score: 719.23
match: 100
code: |
  <p><style>&{border:dashed 53q#457D81;scale:.8 1.6;background:#AAA7;*{outline:solid 33q#C47F7D;margin:33.3%39.6%;*{scale:5.333.4
---

The April 5 target shows a pink cross in the middle of a light gray canvas: a square block and a long horizontal bar. Four teal bars come in from the top and the bottom. H_Bliertz draws the four bars with one dashed border, and the cross with two outlines. Nothing has its final shape at first. A `scale` on html then reduces everything in width and stretches it in height.

Use **Wide view** to see the dashes that go off the canvas. With **Teaching colors**, each element gets its own color.

{% include animations/2026-04-05.html lang=page.lang %}

## The code, spaced out

```css
<p>
<style>
& {                              /* html */
  border: dashed 53q #457D81;    /* 50px thick, dashes of 100px */
  scale: .8 1.6;                 /* narrower and taller, with all its content */
  background: #AAA7;             /* translucent gray: the canvas */
  * {                            /* body and p */
    outline: solid 33q #C47F7D;  /* 31px around the box */
    margin: 33.3% 39.6%;         /* almost no box left */
    * { scale: 5.333 .4          /* p: a long, thin bar */
    /* the end of the code closes the rest */
```

## How it works

### 1. A gray veil

`#AAA7` is `#AAAAAA` with an opacity of 7/15. The page behind it is white: 170 × 7/15 + 255 × 8/15 = 215, or `d7` in hexadecimal. The canvas is `#d7d7d7`.

The background of html is painted on the whole canvas, not only on its box. The `scale` of html does not shrink it. I checked with `scale:.4 .5`: the shapes get smaller, and the gray still covers the 400 × 300.

### 2. The dashes

CSS Battle pages have no doctype, so they are in quirks mode, where html fills the page: 400 × 300, border included. `53q` is 53 quarters of a millimeter, 50.08px, and my Chrome computes a border of 50px.

In my Chrome, a dash is twice as long as the border is thick: 100px. On the 400px sides there is room for three dashes, with two gaps of 50px. On the 300px sides there are two, with one gap of 100px: from y = 0 to 100, and from y = 200 to 300. That gap leaves the middle free.

### 3. body, a block made of an outline

The border leaves 300 × 200 inside html. Percentages in a margin are always computed on the width, even at the top and the bottom. So `33.3%` is 99.9px and `39.6%` is 118.8px. For body, 300 − 2 × 118.8 = 62.4px of width is left, and 200 − 2 × 99.9 = 0.2px of height.

The outline is `33q`, 31.18px, and my Chrome computes 31px. It goes around the box and takes no space in the layout. Before the `scale` of html, the block I measure is 124 × 63: Chrome draws the very thin box as a line 1px high.

### 4. p, the same rule again

`<p>` is inside body and gets the same rule. But its percentages are computed on the 62.4px of body: `39.6%` is now 24.7px. That leaves 13px of width, and p has no content, so no height. With the outline, it is a box of 75 × 62, in the center of the block.

### 5. A number with two dots

`5.333.4` looks like a typo. But a CSS number has only one dot, so the second one starts a new number. The browser reads `5.333` and `.4`: I found `scale: 5.333 0.4` when I read the rule back in Chrome.

p becomes 5.333 times wider: 75 × 5.333 = 399.98px, the width of html. Its height becomes 62 × 0.4 = 24.8px. The bar now goes from one side of the border to the other.

### 6. The scale of html, on top

A `scale` also applies to everything inside the element. The one of html is `.8 1.6`, around the center of the canvas:

- the block goes from 124 × 63 to 99.2 × 100.8: almost a square;
- the bar goes from 399.98 × 24.8 to 319.98 × 39.68;
- the side dashes go from 50 to 40px wide. They stop at y = 70 and start again at y = 230;
- the top and bottom borders are now between y = −90 and −10, and between y = 310 and 390. They are off the canvas, so only the side dashes show.

For p, the two scales multiply: 5.333 × 0.8 = 4.27 in width, and 0.4 × 1.6 = 0.64 in height.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The second dot is also the separator. With a space, `5.333 .4`, the code has 128 characters and the picture is the same.
- The decimals set the length of the bar. With `5.3.4` (125 characters), 160 pixels change at its two ends.
- The `scale` of html is useful for everything at once. Without it (114 characters), the dashes frame the canvas, the block stays 124 × 63, and 43,398 pixels change.
- The percentages make one margin work for two elements. With `margin:100 119` (124 characters), body keeps almost the same place. But p gets the same 119px in a body 62px wide: it has no width left and starts too far to the right. The bar goes off the canvas, and 5,860 pixels change.
- The decimals of the margin count too. With `33%39.6%` (125 characters), body is 2px high instead of 0.2: 1,411 pixels change. With `33.3%40%` (125 characters), the block and the bar are narrower: 530 pixels change.
- An outline does not move anything. With `border` in its place (126 characters), the thickness is added to the layout: html grows, the cross moves down and changes shape, and 34,488 pixels change.
- `<p>` is the bar. Without it (124 characters), only the block is left, with a thin gray line in its center, because an outline does not fill the box: 9,020 pixels change.
- `53q` is one character shorter than `50px`, and `33q` one shorter than `31px`. Each longer spelling gives 128 characters and the same picture.
- The neighbors of `53q` do not fit. With `52q`, the border is 49px thick, and a third dash fits on the left and right sides: 10,656 pixels change. With `54q`, 1,316 pixels change.
- `#AAA7` is two characters shorter than the opaque `#D7D7D7`. With the opaque color (129 characters), no pixel changes by more than 1.
- Nesting avoids repeating the selectors. With three separate rules, `&{…}`, `* *{…}` and `p{…}`, the code has 129 characters and the picture is the same.
- `&` is three characters shorter than `html`. With `html` (130 characters), the picture is the same.
- No space before a `#` or after a `%`. With a space in `53q #`, `33q #` and `33.3% 39.6%` (130 characters), the picture is the same.
- The end of the code closes everything. With `}}}</style>` (138 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, but some edges fall inside a pixel. The block goes from y = 100.4 to 201.2 (target edges: 100 and 200). The target file is also a JPEG, with colors that vary a little around the shapes. In total, 1,829 pixels differ from the target by more than 8 in one channel, none of them more than 5.5px away from an edge. The CSS Battle judge gives the official code a 100% match.
