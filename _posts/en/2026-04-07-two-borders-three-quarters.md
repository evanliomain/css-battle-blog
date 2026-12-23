---
title: "Two borders, three quarters: a ring and a cut disc in 117 characters"
ref: 2026-04-07
permalink: /2026/04/07/two-borders-three-quarters/
description: "How one shared rule makes two round boxes, and how a right and a bottom border fill three quarters of a disc, in the April 7, 2026 CSS Battle target."
target: /assets/targets/2026-04-07.png
target_url: https://cssbattle.dev/play/NPgtecLNtfxS5PK0cf27
colors: ["#6d1477", "#f5e3b5"]
player: zakachou
chars: 117
score: 731.15
match: 100
code: |
  <style>*{background:#6D1477;border-radius:50%;margin:25 75;border:43q solid#F5E3B5;*{margin:25;border-width:0 60 60 0
---

The April 7 target shows a cream ring on a purple canvas, with a cream disc inside that has lost its top left quarter. Zakaria Chouafia draws it with html and body, two round boxes that share one rule. html's border is the ring. body's border is only on the right and at the bottom, and it fills three quarters of the disc.

With **Teaching colors**, each border gets its own color, and so does the missing quarter.

{% include animations/2026-04-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  background: #6D1477;      /* html's covers the whole canvas */
  border-radius: 50%;       /* two round boxes */
  margin: 25 75;            /* html: a 250 × 250 box in the middle */
  border: 43q solid #F5E3B5; /* 40px once painted: the ring */
  * {                       /* body only */
    margin: 25;             /* a 120 × 120 box, same center */
    border-width: 0 60 60 0 /* right and bottom: three quarters */
    /* the end of the code closes the rest */
```

## How it works

### 1. html is a square box

`*` targets every element. Here, html and body are the ones that paint something. The margins have no unit: CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px.

- Width: 400 − 2 × 75 = 250px.
- Height: in quirks mode, html fills the height of the window minus its margins: 300 − 2 × 25 = 250px.

getBoundingClientRect gives 250 × 250 at (75, 25). html is the root of the page, so the browser paints its background on the whole canvas, not only in its box. `#6D1477` colors the page.

### 2. Its border is the ring

`50%` of radius turns the square into a circle. `43q` is 43 quarters of a millimeter, so 40.63px. My Chrome rounds a border down to a whole number of pixels: the computed border is 40px.

The ring goes from 125px to 85px from the center. A 170 × 170 box is left inside.

### 3. body follows the same rule

The first `*` also targets body, so body gets the same radius and the same border. The second rule is nested: `*` inside `*` is any element inside another one. html is inside nothing, so this rule leaves it alone.

Both rules have the same weight, and the nested one comes later. So it wins on body, for the two properties it writes. `margin:25` leaves 170 − 2 × 25 = 120px in each direction. In quirks mode, body fills the height of html too. getBoundingClientRect gives 120 × 120 at (140, 90): the center is (200, 150), the same as html's.

### 4. Two borders for three quarters

`border-width:0 60 60 0` gives the top, right, bottom and left widths, in that order. The style and the color still come from the first rule.

60px is half of 120px. The right border covers the right half of the box, and the bottom border covers the lower half. They share the bottom right corner and meet there on a diagonal. As they have the same color, it does not show. The outside follows the round corners of the box, so the result is a disc without its top left quarter.

### 5. The missing quarter is painted too

What is left inside body's borders is a 60 × 60 square, at the top left. Its own top left corner is rounded with a 60px radius, so body's background paints a quarter disc there. It is the same purple as the canvas, so it does not show. With a red background on body, this quarter turns red, and 2,871 pixels change.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One rule serves both boxes. When html and body each get their own radius and border, the code grows to 155 characters, and no pixel changes.
- `43q` is one character shorter than `40px`. With `40px` (118 characters), the picture is the same. The neighbors do not fit: with `42q` the border is 39px and 1,717 pixels change, with `44q` it is 41px and 1,693 pixels change.
- `50%` suits both sizes. With `60px` (118 characters), the disc is still round but the ring becomes a rounded square: 17,167 pixels change. Without any radius (99 characters), everything is square: 22,813 pixels change.
- The nested `*` is three characters shorter than `body`. With `body` (120 characters), the picture is the same.
- Nesting is what keeps html out of the second rule. With `}*{` instead of `;*{`, the length is the same (117 characters), but html takes the new margin and the new widths too: 37,195 pixels change.
- The four widths are needed. With `0 60 60` (115 characters), the left border is 60px too and fills the quarter: 2,962 pixels change. With `60` alone (110 characters), the disc is full as well: 3,053 pixels change.
- `margin:25` centers body. Without it (107 characters), body keeps `25 75` and becomes an ellipse 60px wide: 4,058 pixels change.
- No unit on the margins and on the inner widths. With `px` on these five numbers (127 characters), the picture is the same.
- `border-width` keeps the style and the color. Writing `border:solid#F5E3B5` again before it (137 characters) gives the same picture.
- A `#` starts a new value: no space is needed in `solid#`. With the space (118 characters), the picture is the same.
- The end of the code closes both rules. With `}}` (119 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 1,504 pixels differ from the target by more than 8 in one channel. All of them are on the curved edges, within 0.67px of the three circles, whose radii are 125px, 85px and 60px. The in-between shades on these edges are not the same: my render has 253 colors in all, the target has 32. The CSS Battle judge gives the official code a 100% match.
