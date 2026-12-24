---
title: "Half a tile down, half a tile across: two half rings and two half discs in 121 characters"
ref: 2025-05-03
permalink: /2025/05/03/half-a-tile-down-half-a-tile-across/
description: "How one radial gradient, shared by html and body, draws the two half rings and the two half discs of the May 3, 2025 CSS Battle target."
target: /assets/targets/2025-05-03.png
target_url: https://cssbattle.dev/play/lPS2rJvDHe10t9s3fLQi
colors: ["#5c8d8f", "#f4da64"]
player: selenit
chars: 121
score: 726.24
match: 100
code: |
  <style>*{*{--x:50vw;margin:0;font:0%a}background:radial-gradient(1q,#0000 5em,#F4DA64 0 130px,#0000)var(--x,0 50vh#5C8D8F
---

The May 3 target shows large yellow shapes on a grayish green background. A half disc sits on the left edge, another one on the right edge. Two thick half rings are cut by the top and the bottom of the canvas. Ilya Streltsyn draws all four with a single radial gradient, shared by html and body. On html it makes the rings, on body it makes the discs. Each box moves the gradient by half a tile, in its own direction.

Use **Teaching colors** to tell the rings from the discs, and **Wide view** to see the halves that fall outside the canvas.

{% include animations/2025-05-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  * {                           /* body only */
    --x: 50vw;                  /* 200px: where body puts its tile */
    margin: 0;                  /* body fills the canvas */
    font: 0%a                   /* font size 0, so 5em is 0 */
  }
  background:
    radial-gradient(
      1q,                       /* a circle, 0.945px */
      #0000 5em,                /* the hole: 80px on html, 0 on body */
      #F4DA64 0 130px,          /* yellow up to 130px */
      #0000                     /* transparent after that */
    )
    var(--x,                    /* html has no --x: it uses what follows */
      0 50vh                    /* 150px down */
      #5C8D8F                   /* the background color, html only */
```

## How it works

### 1. Two boxes the size of the canvas

`*` matches html and body. The nested `*` only matches what is inside another element: body, but not html. The head and the `<style>` tag match too, but they are not displayed.

The page has no doctype, so it is in quirks mode, and html and body fill the height of the window. With `margin:0`, both boxes are 400 × 300px, one on top of the other. Their gradient image has the same size, and it repeats: I call it a tile.

### 2. One gradient, a hole that depends on the font

The gradient starts from the middle of the tile. It is transparent up to `5em`, yellow up to 130px, then transparent again. The `0` before `130px` is smaller than the stop before it, so the browser raises it to `5em`: the edge is sharp.

The last `#0000` has no position. It should be at the end of the radius, at `1q`, which is 0.945px. That is less than 130px, so it is raised to 130px, and this edge is sharp too.

`5em` is five times the font size of the box:

- on html, the font size is 16px in my Chrome. The hole has a radius of 80px, and the yellow is a ring 130 − 80 = 50px thick;
- on body, `font:0%a` sets the font size to 0. `5em` is 0, the hole is gone, and the yellow is a full disc.

### 3. html: half a tile down

`var(--x,…)` reads the variable `--x`. It does not exist on html, so the fallback is used: `0 50vh#5C8D8F`, a position and a color.

`50vh` is half of 300px. The tile moves down by 150px, and the center of the ring goes from (200,150) to (200,300), on the bottom edge. The copy above it has its center at (200,0), on the top edge. The canvas shows half of each.

### 4. body: half a tile across

On body, `--x` is `50vw`, half of 400px. With a single value, the vertical position is `center`, and since the tile is as high as body, it does not move up or down.

The tile moves 200px to the right. The center of the disc goes to (400,150), on the right edge. The copy to its left has its center at (0,150), on the left edge.

### 5. The color stays on html

The color is inside the fallback. On body, `--x` takes the place of the whole fallback, so body only gets a position. My Chrome computes `rgb(92, 141, 143)` for the background color of html, and `rgba(0, 0, 0, 0)` for body.

This matters, because body is painted over html. It is transparent around its discs, so the rings stay visible. The discs and the rings overlap a little, yellow on yellow.

On the target, I measure:

| | center | visible part |
| --- | --- | --- |
| top ring | (200,0) | yellow from y = 80 to y = 130, at x = 200 |
| bottom ring | (200,300) | yellow from y = 170 to y = 220, at x = 200 |
| left disc | (0,150) | yellow from x = 0 to x = 130, at y = 150 |
| right disc | (400,150) | yellow from x = 270 to x = 400, at y = 150 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does the work of two. With a second background written for body, `radial-gradient(1q,#F4DA64 130px,#0000)50vw`, and no variable and no font, the same picture takes 150 characters.
- The color is inside the fallback. With the `var()` closed before it (122 characters), body is green too and hides the rings: 31,092 pixels change.
- Without `--x:50vw;` (112 characters), body gets the position and the color of html. Its discs land on the rings, the sides are empty, and 71,308 pixels change.
- `5em` can follow the font, `80px` can't. With `80px` (122 characters), the two discs keep a hole, and 20,108 pixels change.
- `font:0%a` is short, but the `a` is needed: the shorthand must have a font name. With `font:0` (119 characters), the declaration is ignored, and the same 20,108 pixels change. With `font-size:0`, the same picture takes 124 characters.
- `1q,` does two things: it makes a circle, and it puts the last stop before 130px. With `circle,`, the last stop needs a `0`, and the same picture takes 127 characters.
- `#F4DA64 0 130px` does not repeat the size of the hole. With `5em` in place of the `0`, the same picture takes 123 characters.
- `50vw` is one character shorter than `200px`, and `50vh` one shorter than `150px`. Each of these gives the same picture in 122 characters.
- `margin:0;` costs 9 characters. Without it, body is 384 × 284px and starts at (8,8). Its discs are cut 8px from the edges, the left one is centered at x = 16, and 6,048 pixels change.
- The nested rule comes first. The `var()` is then the last thing in the code, and it can stay open. With the nested rule at the end, the same picture takes 122 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 795 pixels differ from the target. All of them are on the edges of the rings and the discs, less than 1px away from the curves. The target has intermediate shades there, and my render only has the two colors of the code.

The page must have no doctype. With one, html and body are 0px high, no yellow is painted, and 84,188 pixels change. The CSS Battle judge gives the official code a 100% match.
