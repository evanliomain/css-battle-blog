---
title: "A tile as tall as body: six squares on a band in 97 characters"
ref: 2026-01-24
permalink: /2026/01/24/a-tile-as-tall-as-body/
description: "How one conic gradient and one margin draw six squares on a band in the January 24, 2026 CSS Battle target."
target: /assets/targets/2026-01-24.png
target_url: https://cssbattle.dev/play/jcZG5eWb8eLqs2AmUCz4
colors: ["#37b4bd", "#394257", "#f9eaf1"]
player: levito
chars: 97
score: 758.69
match: 100
code: |
  <style>&{background:#37B4BD;*{margin:30%20;background:conic-gradient(#394257 25%,#F9EAF1 0)0/60px
---

The January 24 target shows a long pale pink band on a turquoise background. Six small dark blue squares are lined up along its top edge. Veit Lehmann draws the band and the squares with a single background on body. It is a conic gradient in tiles: one quarter of each tile is dark blue, and the rest is pale pink.

With **Teaching colors**, the tiles take turns between two colors, so you can see where each one starts.

{% include animations/2026-01-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                          /* html */
  background: #37B4BD;       /* turquoise */
  * {                        /* body */
    margin: 30% 20;          /* 120px and 20px */
    background:
      conic-gradient(
        #394257 25%,         /* dark blue: one quarter */
        #F9EAF1 0            /* pale pink: the rest */
      )
      0 / 60px;              /* position / width of a tile */
```

## How it works

### 1. Two boxes, two backgrounds

The page only holds html, head, body and `<style>`. Head and `<style>` are not displayed, so html and body are the only boxes.

- `&`, outside any other rule, is html. It gets the turquoise.
- `*` is written inside `&`, so it means "everything inside html". It doesn't touch html itself. body gets the margin and the gradient.

The background of html goes to the whole canvas. This is also why the gradient stays in the box of body. Without a background on html, the one of body would go to the canvas in its place.

### 2. body, 360 × 60px

A margin in percent is taken from the width of the parent, even at the top and the bottom. html is 400px wide, so `30%` is 120px. The left and right margins are 20px.

There is no doctype, so body fills the height of html, minus its margins: 300 - 2 × 120 = 60px. The width is 400 - 2 × 20 = 360px. The box goes from (20, 120) to (380, 180). This is exactly the band.

### 3. A square tile

`0/60px` holds the position and the size of the background. There is only one value for the size: it is the width. The height is `auto`.

An image would keep its proportions here. A gradient has none, so `auto` gives it the whole height of the box: 60px. The tile is 60 × 60px.

I checked by making body taller. With `margin:20%20`, body is 140px high. The tiles are still 60px wide, but now 140px high, and the squares turn into rectangles of 30 × 70px.

### 4. A quarter turn

A conic gradient turns around a point: here, the center of the tile. It starts at the top and goes clockwise.

- `#394257 25%`: dark blue for the first quarter of the turn.
- `#F9EAF1 0`: the 0 is smaller than the 25% before it, so the browser raises it to 25%. The pink starts right where the blue ends, with a sharp edge, and fills the rest of the turn.

The first quarter of the turn goes from the top to the right. In a square tile, it is the top right quarter: a square of 30 × 30px.

### 5. Six tiles

A background repeats by default. The position `0` puts the first tile against the left edge of body. The second value, for the vertical, is not written: it is `center`. It has no effect here, because the tile is as tall as the box.

360 / 60 = 6, so there are six whole tiles, and none is cut. In each one, the three pink quarters touch each other, and touch the ones of the next tile. Together they make the band.

### 6. On the target

| Shape | Position | Size |
| --- | --- | --- |
| Band | (20, 120) | 360 × 60px |
| Squares | x = 50, 110, 170, 230, 290 and 350, y = 120 | 30 × 30px |

The band starts with 30px of pink, and the last square touches its right end, at x = 380.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&` is html in one character. With `html`, the same picture takes 100 characters.
- `*` can stand for body because it is nested. With `body` in its place, the same picture takes 100 characters. With the two rules side by side, `*` first (97 characters too), html takes the margin as well, body is 0px high, and the band is gone: 21,600 pixels change.
- `30%` needs no space after it. With `120 20`, the same picture takes 98 characters.
- The `0` after the pink replaces a second `25%`: with it, the same picture takes 99 characters. With no value at all (95 characters), the blue fades slowly into the pink, and 16,182 pixels change.
- The size goes in the `background` shorthand, after a `/`. With a separate `background-size:60px`, the same picture takes 112 characters.
- A size has to come after a position, so the `0` is needed. Without it (96 characters), the whole background is ignored: the band is gone, and 21,600 pixels change.
- The size needs its unit, even without a doctype. With `60` (95 characters), the background is ignored here too.
- Without `0/60px` (91 characters), there is only one tile, as big as body. The six squares become one bar of 180 × 30px on the right, and 5,400 pixels change.
- The height of the tile is free. With `60px 60px`, the same picture takes 102 characters.
- `17%` is one character shorter than `60px`, but it is 61.2px. The squares move further to the right at each tile, and 1,320 pixels change.
- The page has no doctype, so the `20` can go without a unit. With `20px`, the same picture takes 99 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 107 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel differs.

With a doctype, a margin of 20 without a unit is not valid, and the band is gone. Even with `20px`, body no longer fills the height: it is 0px high, and only the turquoise is left. The CSS Battle judge gives the official code a 100% match.
