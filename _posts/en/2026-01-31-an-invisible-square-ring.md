---
title: "An invisible square ring: four slit discs in 124 characters"
ref: 2026-01-31
permalink: /2026/01/31/an-invisible-square-ring/
description: "How a dotted border on html, a square ring on body and one rotation shared by both draw the January 31, 2026 CSS Battle target."
target: /assets/targets/2026-01-31.png
target_url: https://cssbattle.dev/play/MKqHNhQxCf3UBCh7upBb
colors: ["#555fd9", "#efbb74"]
player: h_blierzt
chars: 124
score: 722.68
match: 100
code: |
  <style>*{rotate:45deg;margin:-96;border:solid 24q#555FD9}&{scale:.9;margin:6%74;background:#555FD9;border:dotted 118q#EFBB74
---

The January 31 target shows four orange discs in a cross, on a violet blue background. The top and bottom discs have a horizontal slit, the left and right ones a vertical slit. H_Bliertz draws them with html and body only. The discs are the dotted border of html. The slits come from the border of body: a square ring in the color of the background, which only shows where it crosses the discs.

With **Teaching colors**, the ring is pink and easy to follow. **Wide view** shows the discs going slightly out of the canvas before they shrink.

{% include animations/2026-01-31.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  rotate: 45deg;                 /* body turns twice: 90deg */
  margin: -96;                   /* for body: 96px bigger on each side */
  border: solid 24q #555FD9      /* for body: a 22px ring */
}
& {                              /* html */
  scale: .9;                     /* shrinks html and body */
  margin: 6% 74;                 /* a 252px square */
  background: #555FD9;           /* the whole canvas */
  border: dotted 118q #EFBB74    /* four 111px dots */
```

## How it works

### 1. Two rules, two boxes

There is no element in the code besides `<style>`, which goes into head and is not displayed. Only html and body are left.

`*` targets both. `&`, at the top level, is html. Both selectors weigh nothing, so for html the last rule wins: its `margin` and `border` replace those of `*`. html only keeps `rotate:45deg` from the first rule. body takes everything from it: the rotation, the negative margin and the solid border.

### 2. html is a square

A margin in percent uses the width of the page, even at the top: 6% of 400 is 24px. The sides get 74px.

- Width: 400 - 2 × 74 = 252px.
- Height: the page has no doctype, so html fills the height of the canvas: 300 - 2 × 24 = 252px.

html is a 252px square, and its center is the center of the canvas, (200, 150).

### 3. Four dots, one per corner

`118q` is 111.5px, and the browser rounds a border down to a whole number of pixels: 111. In a dotted border, each dot is a disc as wide as the border, and there is one in each corner. On each side, 252 - 2 × 111 = 30px are left between two dots. No other dot fits, and the discs do not touch.

### 4. A ring bigger than its parent

Inside its borders, html has a 30 × 30px square left. body goes there, and without a doctype it fills the height too. The margin of -96 pushes each of its sides 96px outward: 30 + 2 × 96 = 222px. body is a 222px square with the same center as html.

`24q` is 22.7px, rounded down to 22. The border draws a square ring, painted over the dots of html. body has no background, so the dots stay visible inside the ring.

### 5. One rotation, counted twice

html turns by 45deg around its center. The four dots go from the corners of a square to the tips of a cross: the top left one goes to the top, the top right one to the right, the bottom right one to the bottom, the bottom left one to the left.

body is inside html, so it turns with it. Then it turns by its own 45deg, around the same center. That makes 90deg in total: its sides are horizontal and vertical again.

### 6. Why the slits are in the middle

Two distances from the center have to match:

- the center of a dot is at (252 - 111) / 2 = 70.5px from the center of html, in both directions. On the diagonal, that is 70.5 × √2 = 99.7px;
- the middle of a side of the ring is at (222 - 22) / 2 = 100px.

So each side of the ring goes through the middle of a disc. The top and bottom sides are horizontal: they cut a horizontal slit in the top and bottom discs. The left and right sides are vertical: they cut a vertical slit in the other two. Everywhere else, the ring is blue on blue, and it can't be seen.

### 7. Everything at 0.9

`scale:.9` on html shrinks html and body around the same center. The discs go from 111 to 99.9px, the ring from 22 to 19.8px thick, and the centers of the discs from 99.7 to 89.7px away from the center of the canvas.

In the target, the discs are 100px wide, centered on (200, 60), (290, 150), (200, 240) and (110, 150), and the slits are 20px thick.

The background of html covers the whole canvas, and in my Chrome it neither turns nor shrinks. To check, I put stripes in its place: they stay horizontal, with the same thickness.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes.

- One `rotate` is written for two boxes. With the `*` rule nested in the `&` rule, html no longer gets it, and it has to be written twice: the same picture takes 137 characters.
- With `rotate:45deg` in the `&` rule only, the length is the same, but body turns by 45deg only. The ring crosses the discs at an angle, and 11,602 pixels change.
- The order of the two rules matters. With the `&` rule first, the length is the same, but `*` wins on html too. The dotted border is gone, and 24,690 pixels change.
- `&` is 3 characters shorter than `html`, which gives the same picture.
- `6%74` uses a percentage because the `%` needs no space after it. `24 74` takes 125 characters for the same picture.
- `118q` is one character shorter than `111px`, and `24q` one character shorter than `22px`. Both give the same picture. With `117q`, the dots are 110px wide, and 2,417 pixels change. With `23q`, the ring is 21px thick, and 400 pixels change.
- `scale:.9` costs 9 characters with its semicolon. Without it, the discs are 111px wide and go out of the canvas, and 17,227 pixels change.
- A `#` needs no space before it. With a space before the two colors of the borders, the same picture takes 126 characters.
- Without a doctype, margins need no unit. With `-96px` and `74px`, the same picture takes 128 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the colors are the same as in the target, but 1,724 pixels differ from it by more than 8 on one channel. They are all on the edges of the discs and of the slits. In my render, the slits are 19.8px thick instead of 20.

With a doctype, my Chrome ignores the margins without a unit. Even with `px` added, body no longer fills the height, the ring is flattened, and 25,419 pixels change.

The page is a bit taller than the canvas. If your browser shows a scroll bar that takes some width, html is no longer a square: with a 15px bar, it is 237px wide and 254px tall, and the left disc ends up 11px lower than the right one. The CSS Battle judge gives the official code a 100% match.
