---
title: "Circles parked below the canvas: a blue M in 117 characters"
ref: 2026-02-23
permalink: /2026/02/23/circles-parked-below-the-canvas/
description: "How one repeated gradient, set on html and on body at the same time, draws a blue M with two hollow feet in the February 23, 2026 CSS Battle target."
target: /assets/targets/2026-02-23.png
target_url: https://cssbattle.dev/play/aRotJJFSZF9yoX4o8pZ8
colors: ["#5370d9", "#b6ebe7"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <style>*{margin:25 10;background:45vw 33in/100%424%radial-gradient(1q,#5370D9 32q,#0000 0 25vw,#5370D9 0 50vw,#B6EBE7
---

The February 23 target shows a blue M on pale turquoise. It is made of two quarter rings that meet in the middle, with a small blue quarter disc in each bottom corner. Ilya Streltsyn draws it with one rule and one background, on html and on body at the same time. On body, the circles land right on the bottom corners. On html, the same circles land below the canvas, and only the plain turquoise is left.

**Wide view** shows the circles of html below the canvas. With **Teaching colors**, html and body each have their own colors.

{% include animations/2026-02-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  margin: 25 10;                   /* counted twice for body */
  background:
    45vw 33in                      /* 180px right, 3168px down */
    / 100% 424%                    /* as wide as the box, 4.24 times as tall */
    radial-gradient(1q,            /* a circle, with a tiny radius */
      #5370D9 32q,                 /* blue disc: 30.2px */
      #0000 0 25vw,                /* transparent, up to 100px */
      #5370D9 0 50vw,              /* blue ring, up to 200px */
      #B6EBE7                      /* turquoise everywhere else */
```

## How it works

### 1. Two boxes, one inside the other

`*` also matches head and style, but they are not displayed. That leaves html and body.

CSS Battle pages have no doctype, so they are in quirks mode, where a margin without a unit is in px, and html and body fill the height of the page. The canvas is 400 × 300px.

- html is 400 - 2 × 10 = 380px wide and 300 - 2 × 25 = 250px tall.
- body is 380 - 2 × 10 = 360px wide and 250 - 2 × 25 = 200px tall. It goes from (20, 50) to (380, 250), exactly the frame around the blue shapes.

### 2. A disc, a hole, a ring

`1q` as the size makes the gradient a circle. `32q` is 30.2px, `25vw` is 100px and `50vw` is 200px. From the center, there is a blue disc up to 30.2px, nothing up to 100px, and a blue ring up to 200px.

The stops go far past the radius of 1q, which is 0.945px, and that is allowed. A stop at `0` can't go back before the previous one, so it starts right there, with a sharp edge.

The last color has no position. It gets 100%, the end of the radius: 0.945px. That is also before the previous stop, so it moves up to 200px. The turquoise starts sharply there, with no blend. `#B6EBE7 0` gives the same picture.

### 3. On body, two centers on the bottom corners

The tile is as wide as the box and 4.24 times as tall: 360 × 848px on body. The center of the circles is in the middle of the tile, 180px from its left and 424px from its top.

- Across, `45vw` moves the tile by 180px, half of its width. A center lands on the right edge of body, and the next one on the left edge.
- Down, the center is at 3168 + 424 = 3592px. The tile repeats every 848px, so there is also a center at 3592 - 4 × 848 = 200px, the bottom edge of body.

The centers are at (20, 250) and (380, 250), and body only keeps a quarter of each circle. The next centers up and down are 848px away, so they don't show.

One tile stops and the next one begins at x = 200. The circles have a radius of 200px, and that line is only 180px from each center. So the tile cuts them there, and the two rings meet in a point, at y = 163. The left half is the mirror of the right half.

### 4. On html, nothing but turquoise

The background of html covers the whole canvas, margins included, but its tiles are placed from the box of html. That box is taller, so the tiles are taller too: 250 × 4.24 = 1060px.

The center is at 3168 + 530 = 3698px, and 3698 - 3 × 1060 = 518px. The box starts at y = 25, so that is y = 543. The top of the circle is at 543 - 200 = 343, or 43px below the canvas. One tile higher, the center is at y = -517, and that circle ends at y = -317.

On the canvas, only the last color of the gradient is left.

### 5. html through body

body paints its background over the one of html. In the hole between 30.2px and 100px, body is transparent, and the turquoise of html shows. It also shows in the margins around body.

Above the point of the M, the turquoise comes from body itself.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- With `45vw 0/100%200%`, the circles of body are at the same place, and the code is only 114 characters. But the tiles of html are then 500px tall, with the centers at y = 275. The circles of html are on the canvas, and 41,264 pixels change. The 3 extra characters of `33in` and `424%` push them out.
- `33in` is a short way to write a long distance. With `3168px`, the same picture takes 119 characters.
- `424%` has to be exact, because the tile repeats several times before it reaches body. With `423%`, the circles of body are 7px too low, and 4,340 pixels change. With `425%`, they are 7px too high, and 3,846 pixels change.
- `45vw` can't be a percentage. The tile is as wide as the box, so a percentage has nothing to share out. With `50%33in` (115 characters), one circle sits in the middle, and 43,888 pixels change.
- `1q` is there to make a circle, and to keep the last stop sharp. Without it (114 characters), the gradient is a giant ellipse, and 73,553 pixels change. With `circle` (121 characters), the last color becomes a long blend, and 69,741 pixels change.
- `#0000` is 2 characters shorter than `#B6EBE7`. With the turquoise there, the same picture takes 119 characters.
- The last color can't be `#0000` too (115 characters). html would have no color left, and 73,792 pixels change to white.
- `0` as a first position saves writing the previous one again. With `#0000 32q 25vw`, it is 119 characters.
- `vw` is one character shorter than `px` here. With `180px`, `100px` or `200px` instead of `45vw`, `25vw` or `50vw`, the same picture takes 118 characters each time.
- The margins need no unit, thanks to quirks mode. With `25px 10px`, it is 121 characters.
- A `%` ends a value, so `100%424%radial-gradient` needs no spaces. With `100% 424% radial-gradient`, it is 119 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right places, but 386 pixels differ from the target by more than 8 in one channel. All of them are along the edges of the circles. 192 of them differ by more than 60.

My render has only two colors, the blue and the turquoise, with no in-between shade on the curves. The target has 42 colors, because its curves are smoothed. The CSS Battle judge gives the official code a 100% match.
