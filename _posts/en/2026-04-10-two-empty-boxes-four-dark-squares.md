---
title: "Two empty boxes, four dark squares: a broken sun in 140 characters"
ref: 2026-04-10
permalink: /2026/04/10/two-empty-boxes-four-dark-squares/
description: "How one rule gives body and p the same two square shadows, and how nested scale:-1 sends them to opposite sides of a yellow disc, in the April 10, 2026 CSS Battle target."
target: /assets/targets/2026-04-10.png
target_url: https://cssbattle.dev/play/r0eoY0WsZX6OvG776V08
colors: ["#f0cd48", "#394257"]
player: emohdaziz
chars: 140
score: 705.33
match: 100
code: |
  <p><style>&{*{scale:-1;margin:37.5%50%;color:394257;box-shadow:5vh 5vh 0 37Q,5ch 5ch 0 5vw}background:radial-gradient(1Q,#f0cd48,74Q,#394257
---

The April 10 target shows a yellow disc on a dark blue-gray canvas, cut in two by a staircase in the same blue-gray. Mohamed Ali paints the disc with html's background. The staircase is made of four square shadows, cast by two empty boxes: body and p. Both share one rule, and `scale:-1` sends their shadows to opposite sides.

With **Teaching colors**, each shadow gets its own color: you see which square comes from body and which one from p.

{% include animations/2026-04-10.html lang=page.lang %}

## The code, spaced out

```css
<p>                        /* a second empty box, inside body */
<style>
& {                        /* html */
  * {                      /* & *: body and p (head and style are not displayed) */
    scale: -1;             /* flips each box around its center */
    margin: 37.5%50%;      /* body: 150px and 200px, a 0 × 0 box at (200, 150) */
    color: 394257;         /* the color of the shadows */
    box-shadow:
      5vh 5vh 0 37Q,       /* moved by 15px, a square of 69.92px */
      5ch 5ch 0 5vw        /* moved by 40px, a square of 40px */
  }
  background: radial-gradient(1Q,  /* a circle, radius 0.945px */
    #f0cd48,
    74Q,                   /* a hint: the last stop moves out to 69.92px */
    #394257
    /* the end of the code closes the rest */
```

## How it works

### 1. Two boxes, one rule

At the top level, `&` stands for the root: html. The nested `*` means `& *`: every element inside html. That is head, body, p and style. head and style are not displayed, so two boxes are left: body, and p inside it.

### 2. The disc

html's background covers the whole canvas. Its gradient is centered at (200, 150).

`1Q` is a quarter of a millimeter, 0.945px. A single length makes the gradient a circle, with that radius.

`74Q` comes between the two colors, with no color of its own. It is a transition hint. The last color has no position, so it would go to the edge of the circle, at 0.945px. But a stop can't come before a hint that precedes it. So it moves out to 74Q = 69.92px. The hint and the last stop are at the same place, so there is no mix: yellow up to 69.92px, then blue-gray, with a sharp edge.

### 3. body is a point

Margins in % count on the width of the parent, even at the top and bottom. html is 400px wide:

- `37.5%` at the top and bottom: 150px;
- `50%` on the left and right: 200px.

body has 400 − 200 − 200 = 0px of width left. CSS Battle pages have no doctype, so they are in quirks mode, where body fills the height of the window, minus its margins: 300 − 150 − 150 = 0. getBoundingClientRect gives 0 × 0 at (200, 150), the center of the disc.

### 4. Two square shadows

A shadow has the size of its box, plus its spread on each side. Here the box is 0 × 0, so the spread alone makes the square:

- `5vh 5vh 0 37Q`: moved by 5% of 300 = 15px to the right and down. 37Q = 34.96px, so the square is 69.92px wide;
- `5ch 5ch 0 5vw`: moved by 40px, because `1ch` is 8px in my Chrome. 5vw = 20px, so the square is 40px wide.

The shadows have no color of their own, so they take the text color. `color:394257` has no `#`: quirks mode accepts it.

### 5. body's flip

`scale:-1` flips a box around its center, on both axes. body's center is the point itself, so body stays there, and only its shadows move. The offsets (15, 15) and (40, 40) become (−15, −15) and (−40, −40).

On the canvas, the big square covers x from 150 to 220 and y from 100 to 170. The small one covers x from 140 to 180 and y from 90 to 130. That is the top-left half of the staircase.

### 6. p, flipped twice

p gets the same rule. Its margins in % count on body's width, which is 0: they are all 0. p stays on the same point, and getBoundingClientRect gives 0 × 0 at (200, 150) again.

p is inside body, so body's flip applies to it too. Then comes its own flip: −1 × −1 = 1. Its shadows end up at (+15, +15) and (+40, +40), as written in the code. The big square covers x from 180 to 250 and y from 130 to 200, the small one x from 220 to 260 and y from 170 to 210. That is the bottom-right half.

The staircase is the same when you turn the picture by 180°. One rule writes one half, and the nesting gives the other.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `<p>` costs 3 characters and brings two more squares. Without it (137 characters), the bottom-right half is missing: 3,758 pixels change.
- `scale:-1;` costs 9 characters. Without it (131 characters), body's shadows and p's fall on the same place, at the bottom right: 3,759 pixels change. Writing the four shadows on body alone, with no p and no scale, takes 160 characters for the same picture.
- The % in the margin keeps p in place. `margin:150 200` is one character shorter (139 in total), but p would get those margins too: it lands at (0, 150), its squares miss the disc, and 3,758 pixels change.
- `37.5%50%` needs no space: the `%` ends the first value. With the space (141 characters), the picture is the same.
- `color` is written once for two shadows. With `#394257` in each shadow and no `color` (141 characters), the picture is the same.
- `394257` works without its `#`. With it (141 characters), the picture is the same.
- `5vh`, `5ch`, `5vw` and `37Q` are 3 characters each, the px values 4. With `15px 15px` or `40px 40px` (142 characters each), or `20px` (141), the picture is the same.
- `37Q` is the closest whole number of `Q` to 35px. With `36Q` 278 pixels change, with `38Q` 286.
- `1Q` makes the gradient a circle. Without a size, a gradient is an ellipse in the proportions of the canvas: with `radial-gradient(#f0cd48 74Q,#394257 0` (139 characters), the disc is squashed and 2,854 pixels change. With `circle` instead (146 characters), the picture is the same.
- `74Q` can be a hint or the end of the yellow: `#f0cd48 74Q,#394257` gives the same picture at the same length. Without `74Q` (136 characters), the disc shrinks to a dot hidden by the squares: 6,246 pixels change.
- `&` is shorter than `html`. With `html{` (143 characters), the picture is the same.
- The code ends inside the gradient: the end of the code closes everything. With `)}` at the end (142 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 193 pixels differ from the target by more than 8 in one channel. 189 of them are on the edge of the disc, within 0.63px of its circle: my render goes straight from yellow to blue-gray there, while the target has some shades in between. The other 4 are corners of the two big squares, a little lighter in my render: rgb(70, 76, 85) instead of rgb(57, 66, 87). They come from the 34.96px spread: with `35px` instead of `37Q`, only the 189 pixels of the disc's edge differ. The CSS Battle judge gives the official code a 100% match.
