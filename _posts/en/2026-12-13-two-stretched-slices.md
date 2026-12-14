---
title: "Two stretched slices: an eye in 129 characters"
lang: en
ref: 2026-12-13
permalink: /2026/12/13/two-stretched-slices/
description: "How one html box, a target-shaped background and a border-image that keeps only two stretched slices of a holed sheet draw the December 13, 2026 CSS Battle target: a navy eye with a cream ring and an orange pupil."
target: /assets/targets/2026-12-13.png
target_url: https://cssbattle.dev/play/X8oBXZqgoPqTVqIxWxIJ
colors: ["#faf3e3", "#e76f51", "#da32", "#1e3a5f"]
player: selenit
chars: 129
score: 716.98
match: 100
code: |
  <style>&{border-image:radial-gradient(9q,#0000.95in,#FAF3E3)83/50%0;background:radial-gradient(1q,#E76F51 5vw,#DA32 0 5ch,#1E3A5F
---

The December 13 target is a navy eye on a cream background, pointed at both ends, with a cream ring and an orange pupil in the middle. Ilya Streltsyn draws it with `html` alone and two gradients. The background is a target: orange, cream, then navy everywhere. The `border-image` covers it with a cream sheet that has a round hole, but it keeps only the top and bottom slices of that sheet and stretches them. The two caps of the hole become the two arcs of the eye.

Turn on **Teaching colors** to see the border-image picture and its slices.

{% include animations/2026-12-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                                  /* the root: html, 400 × 300 */
  border-image:
    radial-gradient(9q,              /* a circle */
      #0000 .95in,                   /* transparent up to 91.2px */
      #FAF3E3)                       /* cream beyond: a sheet with a hole */
    83                               /* cut 83px from each edge */
    / 50% 0;                         /* top and bottom 150 tall, sides 0 */
  background:
    radial-gradient(1q,              /* a circle */
      #E76F51 5vw,                   /* orange up to 20px */
      #DA32 0 5ch,                   /* 13% mustard up to 40px: cream on white */
      #1E3A5F                        /* navy beyond */
```

## How it works

### 1. One box, the root

The page has no doctype, so it runs in quirks mode. At the top level of a style sheet, `&` means the root: `html`. In quirks mode, `html` fills the window: I measured a 400 × 300 box at (0, 0). The `body` sits inside it, but nothing styles it: it draws nothing.

The background of the root is painted over the whole canvas. The `border-image` is painted in `html`'s own box, above that background. Here the box is the whole canvas too.

### 2. The background: a target with hard edges

`radial-gradient(1q, …)` is centered on the box, at (200, 150). Its stops:

- `#E76F51 5vw`: orange up to 5vw. 1vw is 1% of the 400px width, 4px: the pupil has a radius of 20.
- `#DA32 0 5ch`: a stop with two positions. It starts at 0, which is pulled up to the previous stop, 20, and ends at 5ch. 1ch is the width of a "0" in the font, 16px Times here: 8px, measured. The ring runs from 20 to 40.
- `#1E3A5F`: navy beyond.

Why `1q`? With no size, a radial gradient is an ellipse that reaches the farthest corner. I tried it without `1q`: the orange becomes a 20 × 15 ellipse, and there is no plain navy at all, because the last color only arrives at the corners, fading in.

A single length makes the gradient a circle of that radius, and `1q` (0.945px) is the shortest one. The radius itself does not matter. The last color has no position, so it would sit at 100% of the radius, 0.945px. A stop can never come before the previous one, so it moves up to 40px. The edge between the cream ring and the navy is hard.

### 3. #DA32: cream from the white canvas

`#DA32` is the 4-digit form of `#dda33322`: a mustard with an alpha of 0x22 = 34/255, about 13%.

Under the root's background, the canvas is white. 13% of mustard over white gives 250.5, 242.7 and 227.8. My Chrome paints (251, 244, 228) on the ring, within 1 of the target's cream, `#faf3e3` = (250, 243, 227), on each channel. That is 5 characters instead of 7.

### 4. The border-image picture: a sheet with a hole

The source of the `border-image` is another radial gradient. A gradient has no size of its own, so it takes the size of the box: 400 × 300.

`9q` makes it a circle again, and again its radius does not matter. `#0000` (transparent) runs up to `.95in`. 1in is 96px, so 0.95in is 91.2px. `#FAF3E3` has no position: it moves up to 91.2px, with a hard edge.

So the picture is a cream sheet with a round hole of radius 91.2, centered at (200, 150). Painted whole over the box (I checked with `fill 0/0`), the hole runs from y 59 to y 240.

### 5. The 83 cut keeps two slices

`83` is the slice: lines 83px from each edge of the picture cut it into 9 pieces. The middle column runs from x 83 to 317 (234 wide); the top row from y 0 to 83, the bottom row from y 217 to 300.

`html` has no border, so the sizes of the border areas come from the widths after the slash: `50%0`, which is 50% for top and bottom, 0 for left and right. Without these widths, the border-image paints nothing.

- Left and right are 0: the corners and the two side pieces are 0 wide, they are not painted.
- There is no `fill`: the middle piece is not painted either.

Only the top middle and bottom middle slices are left, 234 × 83 each. The hole reaches into both: its top is at y 58.8, its bottom at y 241.2. Each slice holds a cap of the hole, 24.2 tall.

### 6. The 50% 0 widths stretch them

A percentage in `border-image-width` is taken from the box: 50% of 300 is 150. The top band is 150 tall, the bottom band too: together they cover all 300, and the middle area is 0 tall. With 0 on the sides, each band spans all 400 across.

Each slice is stretched into its band: ×1.71 across (400/234) and ×1.81 down (150/83). A stretched circle is an ellipse, so each cap becomes a flat arc.

- At the cut line, the hole is 2 × 61.9 wide. Stretched, that is 211.6: the arcs meet at about x 94 and x 306, on the line y = 150. These are the two points of the eye.
- The top of the hole, 24.2 above the cut, lands 43.7 above the middle: y 106.3. The bottom lands at y 193.7.

My render matches: navy from x 95 to 304 on the middle line, from y 106 to 193 on the middle column.

Inside the almond, the border-image is transparent: the background shows through, navy with the ring and the pupil in the middle. Everywhere else, the cream of the border-image covers it.

`test.sh` finds 0 wrong pixels on the flat areas, and 468 on the curves, from anti-aliasing.

## Golf notes

- One element: `&` reaches `html` in one character, and in quirks mode it is already 400 × 300. No size, no margin.
- The eye is not drawn: it is the hole left by a border-image that covers everything else.
- `9q` and `1q` turn both gradients into circles in 2 characters. Their radius is irrelevant: the last color, written without a position, is pushed up to the previous stop and gives a hard edge.
- `#DA32` (5 characters) replaces `#faf3e3` (7) on the ring: a translucent color over the white canvas.
- `#DA32 0 5ch`: a two-position stop, `0` being the shortest start that gets pulled up to 20px.
- `5vw`, `5ch` and `.95in` are 20, 40 and 91.2 pixels in 3 or 5 characters.
- No spaces where none are needed: `#0000.95in`, `83/50%0`. The rule and the gradient are not closed.
