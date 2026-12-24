---
title: "2px of a circle make a straight line: two triangles and a hexagon in 108 characters"
ref: 2025-11-09
permalink: /2025/11/09/2px-of-a-circle-make-a-straight-line/
description: "How the corners of two round gradients, stretched by border-image, draw the triangles and the hexagon of the November 9, 2025 CSS Battle target."
target: /assets/targets/2025-11-09.png
target_url: https://cssbattle.dev/play/4QYPrdduN1r6DhCGVuuX
colors: ["#394257", "#d9d9d9", "#6f9893"]
player: selenit
chars: 108
score: 742.9
match: 100
code: |
  <style>*{*{--c:#394257 4271%;margin:-8 160}border-image:2/50%radial-gradient(4q,var(--c,#cccb 6578%),#6F9893
---

The November 9 target shows two large light grey triangles on a teal background. They point outwards, to the left and to the right. Between them sits a blue-grey hexagon. Ilya Streltsyn draws all these slanted edges with round gradients. `border-image` keeps only 2px in each corner of the gradient, and stretches them a lot. On such a short piece, the edge of a circle looks straight.

Use **Teaching colors** to tell html and body apart, and **Wide view** to see the two circles.

{% include animations/2025-11-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and everything inside */
  * {                           /* body, inside html */
    --c: #394257 4271%;         /* its own color and radius */
    margin: -8 160              /* 80 × 316px */
  }
  border-image:
    2 / 50%                     /* 2px corners, stretched to half the box */
    radial-gradient(
      4q,                       /* a circle, 100% = 3.78px */
      var(--c, #cccb 6578%),    /* html has no --c: it takes #cccb 6578% */
      #6F9893                   /* everything outside the disc */
```

## How it works

### 1. One rule, two boxes

`*` matches html and body. Both get the same `border-image`. The nested `*` only matches what is inside html, so body gets a margin and a variable, `--c`, and html does not.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 160 to 240 | -8 to 308 | 80 × 316px |

There is no doctype, so the page is in quirks mode, where body fills the height of html minus its own margins. They are negative here: 300 + 2 × 8 = 316px. On the sides, 400 − 2 × 160 = 80px.

### 2. Two sharp discs

`4q` is 3.78px (1q is a quarter of a millimeter, 0.945px). It is the radius of the gradient, so the percentages of the stops count from it:

- on html, `var(--c,…)` finds no `--c` and uses what comes after the comma: `#cccb` up to 6578%, which is 248.6px;
- on body, `--c` exists: `#394257` up to 4271%, which is 161.4px.

`#6F9893` has no position. As the last stop, it would be at 100%, but a stop cannot come before the previous one. So it starts at the same place, and the edge of the disc is sharp.

The gradient has the size of its box. The corner of html is 250px from the center, 1.4px further than the edge of the disc. The corner of body is 163px from the center, 1.6px further than the edge. Each image is a disc that fills almost everything, with a tiny teal tip in each corner.

### 3. A border image without a border

No border is declared, and the computed `border-width` is 0px. In my Chrome, the image is painted anyway, because the `50%` gives it a width of its own: half of the box on each side.

The `2` cuts the image at 2px from each side. That gives four corners of 2 × 2px. With `50%` on each side, these four corners cover the whole box, and there is no room left for the sides or the middle.

| | corner | stretched to | width | height |
| --- | --- | --- | --- | --- |
| html | 2 × 2px | 200 × 150px | × 100 | × 75 |
| body | 2 × 2px | 40 × 158px | × 20 | × 79 |

### 4. Why the edges are at 45°

Near a corner, the edge of the circle is at right angles to the line that goes from the center to the corner. On html, that line goes 200px sideways and 150px up. The edge goes 3px to the side for every 4px down: it is too steep.

But the corner is stretched to 200 × 150px, the same proportions as that line. The 3px become 300, and the 4px become 300 too: 3 × 100 = 4 × 75. The edge is at 45°. The same thing happens on body, with 40 and 158. It works for any box, as long as the gradient is a circle and each corner takes half of the box.

The edge is still an arc, but it is almost flat. I computed the bend: at most 0.3px on html, and 0.2px on body.

### 5. body covers html

Alone, html shows a large grey diamond, from x = 24 to x = 376 in my Chrome. Its top and its bottom are cut by the canvas. `#cccb` is translucent: over the white page, it gives a mix of `#d9d9d9` and `#dadada` in my Chrome. The target has `#d9d9d9`.

On body, the same construction gives a diamond too, but it is wider than the box. The sides of body cut it, and it becomes a hexagon.

body is painted over html. Outside the hexagon, it is opaque teal, so it hides the middle of the grey diamond. What is left of it is two triangles.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left triangle | 23 to 160 | 13 to 287 |
| right triangle | 240 to 377 | 13 to 286 |
| hexagon | 160 to 240 | 79 to 220 |

These limits include the pixels that are only partly covered.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. When pixels change, I count those that move by more than 2 levels out of 255.

- The gradient is written once for two boxes. With one `border-image` for html and one for body, and no variable, the same picture takes 141 characters.
- The variable holds a color and its position, `#394257 4271%`, not only a color. One `--c` changes both.
- The values of html are in the fallback of `var()`. With `--c:#cccb 6578%` declared on `*` and `var(--c)` in the gradient, the same picture takes 112 characters.
- body's rule is nested. With `* *{…}*{…}`, side by side, the same picture takes 110 characters.
- `4q` makes the gradient a circle. Without it (105 characters), the gradient is an ellipse, its percentages count from a much bigger size, and the teal disappears: 74,266 pixels change.
- `4q` is also a small unit for the stops: 1% is 0.04px. Such a small step matters, because the corners are stretched. With `6577%`, the grey triangles are 5px shorter and 2,570 pixels change. With `4270%`, the hexagon loses 3px at the top and at the bottom, and 480 pixels change.
- In pixels, with `248.62px` and `161.42px`, the code takes 114 characters, and 166 pixels change.
- `#cccb` takes two characters less than `#d9d9d9`. With `#d9d9d9` (110 characters), no pixel moves by more than 1 level. The `b` is needed: with `#ccc` (107 characters), the triangles are too dark, and 37,654 pixels change.
- The `-8` makes body higher. With `margin:0 160` (107 characters) and the same percentages, the corner of body is only 155px from the center, inside the disc. All of body is blue-grey, and 15,920 pixels change.
- No border has to be declared, thanks to the `50%`. Without it, `border-image:2 radial-gradient(…` (105 characters) paints nothing, and the page is white.
- No space after the `%`. With it, the same picture takes 109 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 112 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 842 pixels differ from the target by more than 2 levels. All of them are along the edges of the shapes, 1px away at most. On the target, the slanted edges are smoothed. In my render, they are made of small steps. The grey also moves by 1 level from one pixel to the next.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, and the picture is lost. With `px` added, html and body have no height at all, and the page is white. The CSS Battle judge gives the official code a 100% match.
