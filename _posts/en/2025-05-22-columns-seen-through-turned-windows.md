---
title: "Columns seen through turned windows: beige parallelograms in 114 characters"
ref: 2025-05-22
permalink: /2025/05/22/columns-seen-through-turned-windows/
description: "How one background, painted upright on html and turned by 45 degrees on body, draws the beige parallelograms of the May 22, 2025 CSS Battle target."
target: /assets/targets/2025-05-22.png
target_url: https://cssbattle.dev/play/Pq6ITCn92oMLOk33StZp
colors: ["#243d83", "#e3ddd2"]
player: gabriele19
chars: 114
score: 734.95
match: 100
code: |
  <style>*{*{rotate:-45deg;--x:#0000;margin:-135}background:69q/45vh 1%radial-gradient(9q,var(--x,#A975)440%,#243D83
---

The May 22 target shows beige parallelograms on a navy background. Their sides are upright, their other two edges are slanted at 45 degrees, and the pattern runs past the canvas on all sides. Gabriele paints the same columns on html and on body. On body, the beige is replaced by a transparent color, and the box is turned by 45 degrees. The parallelograms are what is left of html's columns, seen through body's slanted windows.

Use **Teaching colors** to tell the bands of html from the ones of body, and **Wide view** to see how far body goes past the canvas.

{% include animations/2025-05-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  * {                           /* body only */
    rotate: -45deg;             /* a turn to the left */
    --x: #0000;                 /* transparent, instead of beige */
    margin: -135                /* one tile more on each side */
  }
  background:
    69q /                       /* the first tile starts at x = 65.2px */
    45vh 1%                     /* tile: 135px wide, 1% of the box high */
    radial-gradient(9q,         /* a circle, radius 8.5px */
      var(--x, #A975) 440%,     /* the first color, up to 37.4px */
      #243D83                   /* then navy, with a sharp edge */
```

## How it works

### 1. A slice of a disc makes a column

After the slash, `45vh 1%` is the size of the tile. `45vh` is 45% of the 300px of the canvas: 135px. `1%` is the height, 1% of the box: 3px on html.

`9q` is the radius of the gradient, 9 × 0.945 = 8.5px. A single length makes a circle. `440%` is counted from that radius: 4.4 × 8.5 = 37.4px. So the first color fills a disc 75px wide, in the middle of the tile. In a tile 3px high, only a thin slice from the middle of that disc fits.

The tile repeats up and down, and the slices pile up into a column. It repeats sideways too. In each 135px, there are 75px of the first color and 60px of navy.

`69q` moves the tiles to the right by 69 × 0.945 = 65.2px. The middle of the first full tile is at 65.2 + 67.5 = 132.7px, and its column goes from about x = 95 to x = 170.

### 2. A see-through brown gives the beige

html has no `--x`. So `var(--x,#A975)` gives the color after the comma. `#A975` is the short form of `#AA997755`: a brown, one third opaque. Behind html, there is only the white page.

The mix gives 0.667 × 255 + 0.333 × 170 = 226.7 for red, 221 for green and 209.7 for blue. In my Chrome, the columns are a mix of `#e3ddd2` and `#e2ddd1` pixels. The beige of the target is `#e3dcd1`.

### 3. Windows on body

`*` matches html and body, so both get the same background. The `*` inside the rule only matches what is inside html. The head is not displayed, so body is the only box it changes.

On body, `--x` is `#0000`, a fully transparent black. The background is the same, but the beige is gone. The navy bands are still there, and html shows between them.

### 4. A margin as wide as a tile

A box of 400 × 300px, once turned, would not cover the corners of the canvas. The page has no doctype, so it is in quirks mode, where body fills the height of html. A margin of -135px makes it 400 + 2 × 135 = 670px wide and 300 + 2 × 135 = 570px high.

135px is also the width of a tile. The background of body starts one full tile further to the left, so its bands land on those of html again. I checked by removing the rotation: only the columns of html are visible.

### 5. The turn

body turns by 45 degrees to the left. It turns around its center, which is the center of the canvas too: (200, 150). Its bands become diagonals that go down to the right. html does not turn.

Beige only shows where a column of html crosses a window of body. html gives the upright sides, body gives the slanted edges. A window is 75px wide, but cut along a vertical line it is longer: 75 × √2 = 106px. The navy between two parallelograms of a column is 60 × √2 = 85px high.

On the target, I measure:

| | position | size |
| --- | --- | --- |
| columns | x = 95 to 170, 230 to 305 | 75px wide |
| cut columns | x = 0 to 35, 365 to 400 | 35px wide |
| parallelogram, along x = 95 | y = 88 to 194 | 106px high |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable lets the two boxes share one background. With a full background written for each box, the same picture takes 157 characters.
- Without `--x:#0000;` (104 characters), body paints its own see-through brown over html. The windows are no longer clear, and 68,284 pixels change.
- The nested rule comes first, so that the background comes last. Its `)` and `}` can then stay open. With the background first, the same picture takes 115 characters.
- Without the `1%` (112 characters), the tile is as high as its box, and each one holds a whole disc. Only two small beige shapes are left on the canvas, and 36,549 pixels change.
- `9q` keeps the gradient round. Without it, the gradient is an ellipse as flat as the tile. With `radial-gradient(var(--x,#A975)39%,#243D83 0` (112 characters), the columns are full of navy lines, and 37,641 pixels change. With `circle` and `55%`, the same picture takes 119 characters.
- `440%` is past the end of the gradient, which is at 100%. So `#243D83` needs no position: it starts right where the first color stops. Without the `440%` (110 characters), the beige fades out within 8.5px, and 38,300 pixels change.
- `#A975` is two characters shorter than `#E3DCD1`. With the opaque beige (116 characters), 36,862 pixels change, by a single level out of 255.
- `45vh` is one character shorter than `135px`, for the same picture.
- `69q` is one character shorter than `65px`. With `65px` (115 characters), the columns move by 0.2px, and 2,416 pixels change on the edges.
- The margin has to be a full tile. With `-99` (113 characters), body still covers the canvas, but its bands shift, and 36,706 pixels change. Without the margin (102 characters), the ends of body show on the canvas, and 10,406 pixels change.
- `rotate:-45deg` is a property of its own. With `transform:rotate(-45deg)`, the same picture takes 125 characters.
- `#0000` is six characters shorter than `transparent`. With the long word, the same picture takes 120 characters.
- No space after `1%`, nor after the `)` of the variable. With both, the same picture takes 116 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 37,641 pixels differ from the target. For 35,740 of them, it is by a single level out of 255: this is the beige, `#e3ddd2` or `#e2ddd1` instead of `#e3dcd1`. The other 1,901 are on the edges of the parallelograms. The upright ones are 0.2px to the right of the ones of the target.

The page must have no doctype. With one, the margin without a unit is ignored and body has no height: only the columns of html are left, and 42,516 pixels change. Adding `px` is not enough: html then has no height either, and the whole page is white. The CSS Battle judge gives the official code a 100% match.
