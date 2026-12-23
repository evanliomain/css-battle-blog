---
title: "Room for one tile: two framed arcs in 127 characters"
ref: 2026-04-08
permalink: /2026/04/08/room-for-one-tile/
description: "How html's border makes a frame, and how one gradient tile, 70% wide and kept single by space, cuts a ring into two arcs, in the April 8, 2026 CSS Battle target."
target: /assets/targets/2026-04-08.png
target_url: https://cssbattle.dev/play/ZdPquusA1M62ZRNrSzkt
colors: ["#4a9a86", "#fae29e"]
player: koenh
chars: 127
score: 719.23
match: 100
code: |
  <style>&{margin:30 130;border:5vw solid#FAE29E;background:50%/70%space#4A9A86 radial-gradient(1q,#0000 45px,#FAE29E 0 90q,#0000
---

The April 8 target shows a yellow frame on a green canvas, with two thick yellow arcs inside, one at the top and one at the bottom. KoenH draws everything with html alone. Its border is the frame. The two arcs are one ring, painted by a gradient in a tile that is too narrow for it.

With **Teaching colors**, the border and each stop of the gradient get their own color, even the transparent ones.

{% include animations/2026-04-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                          /* html */
  margin: 30 130;            /* a 140 × 240 box in the middle */
  border: 5vw solid #FAE29E; /* 20px: the frame */
  background:
    50% / 70%                /* a centered tile, 70px wide */
    space                    /* whole tiles only: one fits */
    #4A9A86                  /* the whole canvas */
    radial-gradient(
      1q,                    /* a circle, 0.945px of radius */
      #0000 45px,            /* the hole */
      #FAE29E 0 90q,         /* the ring, from 45px to 85.04px */
      #0000                  /* nothing after it */
      /* the end of the code closes the rest */
```

## How it works

### 1. html is the frame

At the top level of a style sheet, `&` is the root of the page: html. Its margins have no unit: CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px.

- Width: 400 − 2 × 130 = 140px.
- Height: in quirks mode, html fills the height of the window minus its margins: 300 − 2 × 30 = 240px.

getBoundingClientRect gives 140 × 240 at (130, 30). `5vw` is 5% of 400px, so the border is 20px thick. Inside it, 100 × 200 is left.

### 2. The background goes to the canvas

html is the root, so the browser paints its background on the whole canvas, not only in its box. `#4A9A86` colors the page. The border stays on the box.

The gradient goes to the canvas too, but it is still placed from html's box: its reference is the 100 × 200 area inside the border.

### 3. A gradient bigger than its circle

`1q` is a quarter of a millimeter, 0.945px. With a single length, the gradient is a circle, and this is its radius. It is tiny, but the stops in px are not limited to it: they go on at their own distance from the center.

- `#0000 45px`: transparent up to 45px. This is the hole.
- `#FAE29E 0 90q`: yellow up to 90q, which is 85.04px. Its start, `0`, is before the previous stop. A stop cannot go back, so it counts as 45px, and the edge is sharp.
- `#0000`: transparent again. With no position, the last stop is at 100%, the radius of the circle: 0.945px. That is before 90q, so it counts as 90q, and this edge is sharp too.

The result is a ring 40.04px thick.

### 4. A tile that is too narrow

`70%` is the width of the tile: 70% of 100px, so 70px. Its height is not written. A gradient has no size of its own, so the tile takes the whole height, 200px. `50%` centers it: it goes from x = 165 to x = 235.

The ring is 170.08px wide. The tile only shows the middle 70px, and the hole is 90px wide: it takes the whole width of the tile at mid-height. So the ring is cut in two: one arc at the top, one at the bottom.

### 5. Only one tile

A background repeats by default. As html's goes to the canvas, the tiles would cover the whole canvas, outside the frame too.

`space` only keeps the whole tiles that fit in the reference area, and shares the free space between them. Here the area is 100px wide and 200px tall. There is room for one tile in each direction. In that case, nothing repeats, and the tile goes where `50%` puts it.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `space` is four characters shorter than `no-repeat`. With `no-repeat` (131 characters), the picture is the same. Without any keyword (122 characters), the tiles cover the canvas: 50,168 pixels change. `round` is as short as `space`, but it stretches the tile to 100px and repeats it: 52,840 pixels change.
- `1q` does two jobs. It makes the gradient a circle, and it puts the last stop before 90q. Without `1q,` (124 characters), the gradient is an ellipse and 6,204 pixels change. With `circle` (131 characters), the last stop is further than 90q, and the yellow fades instead of stopping: 2,428 pixels change.
- `0` is three characters shorter than `45px`. With `45px 90q` (130 characters), the picture is the same. With no start at all (125 characters), the yellow fades in from 45px to 90q: 5,686 pixels change.
- The last `#0000` needs no position. With `#0000 90q` (131 characters), the picture is the same.
- `#0000` is six characters shorter than `transparent`. With the word both times (139 characters), the picture is the same.
- `90q` is one character shorter than `85px`, and `5vw` one shorter than `20px`. With `20px` (128 characters), the picture is the same. With `85px` (128 characters), 8 pixels change.
- `&` is three characters shorter than `html`. With `html` (130 characters), the picture is the same. `*` is as short as `&`, but it targets body too, which gets its own margins and border: a yellow 40 × 140 rectangle appears, and 5,600 pixels change.
- The position and the size come before the gradient, so the gradient ends the code and its parenthesis stays open. With `50%/70%space` after it (128 characters), the picture is the same.
- A `%` ends a value and a `#` starts one: no space is needed there. The code uses this in `solid#`, `70%space` and `space#`. With the three spaces (130 characters), the picture is the same.
- The end of the code closes the gradient and the rule. With `)}` (129 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 151 pixels differ from the target by more than 8 in one channel. All of them are on the curved edges, within 0.61px of the two circles. My render has only two colors: the edges of the ring go straight from yellow to green. The target has 17 colors, with in-between shades on these edges. The CSS Battle judge gives the official code a 100% match.
