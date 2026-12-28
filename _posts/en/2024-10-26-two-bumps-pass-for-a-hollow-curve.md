---
title: "Two bumps pass for a hollow curve: two red Ls in 161 characters"
ref: 2024-10-26
permalink: /2024/10/26/two-bumps-pass-for-a-hollow-curve/
description: "How html and body make a plus sign, and how six shadows turn it into two thick red Ls with a rounded inner corner, in the October 26, 2024 CSS Battle target."
target: /assets/targets/2024-10-26.png
target_url: https://cssbattle.dev/play/QC3obmsXgIyidQHq1f5O
colors: ["#191210", "#84271c"]
player: gabriele19
chars: 161
score: 686.23
match: 100
code: |
  <style>*{background:#191210;color:84271C;border-radius:1in;margin:0 65%225-265;box-shadow:25vw 75vh,-31q 231q,-60q 2in,425px 0,590q 9q,615q 33q;*{margin:-125 165
---

The October 26 target shows two thick dark red Ls on an almost black background, one at the bottom left, the other at the top right. The second one is the first one, turned by half a turn. Their ends are round, and so is their inner corner, which is hollowed into a small curve. Gabriele crosses html and body to make a plus sign, and copies it twice with a shadow. For the hollow curve, there is no curve to dig: four more shadows slide the round ends of html into the two corners.

Use **Wide view** to see the plus sign, which is mostly outside the canvas, and **Teaching colors** to tell the shadows apart.

{% include animations/2024-10-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html, then body */
  background: #191210;         /* the canvas */
  color: 84271C;               /* the color of the shadows */
  border-radius: 1in;          /* 96px, cut down to 37.5px */
  margin: 0 65%225-265;        /* html: 405 × 75px */
  box-shadow:
    25vw 75vh,                 /* 100px, 225px: the L at the bottom left */
    -31q 231q,                 /* a bump in its corner */
    -60q 2in,                  /* another one */
    425px 0,                   /* the L at the top right */
    590q 9q,                   /* a bump in its corner */
    615q 33q;                  /* another one */
  * {                          /* body */
    margin: -125 165           /* 75 × 325px */
```

## How it works

### 1. Two boxes with the same center

The first `*` matches every element, html first. The nested `*` only matches elements inside another one. head and style are not displayed, so it is there for body.

The page has no doctype, so it is in quirks mode. A margin without a unit is in pixels, and a color without its `#` is accepted in `color`. html fills the height of the window minus its margins, and body does the same inside html.

`0 65%225-265` is four values: top, right, bottom, left. `65%` is 65% of the 400px of the canvas, so 260px.

- html: 400 − 260 + 265 = 405px wide, 300 − 225 = 75px high;
- body: 405 − 2 × 165 = 75px wide, 75 + 2 × 125 = 325px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | -265 to 140 | 0 to 75 | 405 × 75px |
| body | -100 to -25 | -125 to 200 | 75 × 325px |

body has the same margin at the top and at the bottom, and the same on the left and on the right. So it stays centered on html. One lies down, the other stands up: together, they make a +. Its center is at (-62.5, 37.5).

Nobody sees this +. The background of html goes to the whole canvas, in the same color as the box. body has the same background too, and it is outside the canvas anyway.

### 2. Round ends

`1in` is 96px. Two corners of 96px don't fit in a thickness of 75px. The browser then reduces the radii until they fit: 37.5px. The four ends of the + are half circles.

### 3. One shadow for each L

A shadow has the shape of its box. html and body read the same list, so each shadow moves the whole +:

| shadow | shift | center of the + |
| --- | --- | --- |
| `25vw 75vh` | 100px, 225px | (37.5, 262.5) |
| `425px 0` | 425px, 0 | (362.5, 37.5) |

Both centers are 37.5px away from two edges of the canvas. That is half of the thickness, so the bars touch the edges. Two arms of the + leave the canvas, and the two others make an L.

At the bottom left, the right arm and the top arm are left. At the top right, it is the left arm and the bottom arm. A + is the same after half a turn. So the second L is turned over, but nothing in the code turns.

### 4. Two bumps in each corner

On the target, the inner corner of each L is filled by a small hollow curve. I compared it with quarter circles from 23 to 27px: the closest one has a radius of 25px. The shadows here are pills: their ends bulge, they are never hollow. Gabriele puts two of these ends there instead.

The four other shadows do that, with html only. The end of html comes just past the two bars:

| shadow | shift | end of html | y |
| --- | --- | --- | --- |
| `-31q 231q` | -29.3px, 218.3px | right, at x = 110.7 | 218.3 to 293.3 |
| `-60q 2in` | -56.7px, 192px | right, at x = 83.3 | 192 to 267 |
| `590q 9q` | 557.5px, 8.5px | left, at x = 292.5 | 8.5 to 83.5 |
| `615q 33q` | 581.1px, 31.2px | left, at x = 316.1 | 31.2 to 106.2 |

In the bottom left corner, the bars stop at x = 75 and y = 225. The first bump rises 6.7px above the horizontal bar. The second one goes 8.3px past the vertical bar. Between the two, there is a small dent. The outline stays within 1.5px of the 25px curve.

These bumps are small. Together, the four shadows change 298 pixels, on a canvas of 120,000.

The same four shadows exist for body, but they all land outside the canvas. With a second list for body that only has the two shadows of the Ls, no pixel changes.

### 5. Against the target

I measure the same edges on the target and in my render:

| | x | y |
| --- | --- | --- |
| bottom left L, vertical bar | 0 to 75 | from 100 down |
| bottom left L, horizontal bar | 0 to 240 | 225 to 300 |
| top right L, horizontal bar | 160 to 400 | 0 to 75 |
| top right L, vertical bar | 325 to 400 | down to 200 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list serves two boxes. With a second list for body, `box-shadow:25vw 75vh,425px 0`, the same picture takes 190 characters.
- The bumps cost 36 characters. Without them (125 characters), the two inner corners are sharp, and 298 pixels change.
- Each bump counts. Without `-31q 231q` (151 characters), 59 pixels change. Without `-60q 2in` (152), 61. Without `590q 9q` (153), 60. Without `615q 33q` (152), 45.
- `q` is a quarter of a millimeter, 0.945px. It has one character less than `px`. With the nearest whole pixels, `-29px 218px`, `-57px 2in`, `557px 9px` and `581px 31px`, the code takes 168 characters, and 93 pixels change.
- `25vw` is one character shorter than `100px`, and `75vh` one shorter than `225px`. Each of these gives the same picture in 162 characters. `2in` is two shorter than `192px`: the same picture takes 163.
- `1in` only has to be more than 37.5px. With `38px`, the same picture takes 162 characters. `50%` is as short (161 characters), but it follows the width and the height of each box. The bars become ellipses, and 10,643 pixels change.
- Without the radius (143 characters), the ends and the bumps are square, and 3,520 pixels change.
- `65%` needs no space after it. With `260 225`, the same picture takes 162 characters.
- No space before the minus of `-265`. With it, the same picture takes 162 characters.
- The margins of body are two values, because it stays centered on html.
- The red is written once, in `color`. With `#84271C` at the end of each of the six shadows and no `color`, the same picture takes 190 characters. With no color at all (148 characters), the Ls are black, and 52,831 pixels change.
- `color:84271C` has no `#`. With it, the same picture takes 162 characters. The background keeps its own: without it (160 characters), the declaration is ignored, the canvas is white, and 67,761 pixels change.
- The margins have no unit. With `px`, the same picture takes 170 characters.
- The second rule is nested. With `}*>*{`, the same picture takes 163 characters. With `}body{`, it takes 164.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 171 characters.

## If you try it at home

The colors of the target image waver a little near the edges, so I only count a pixel as different when a channel is more than 30 levels away. In my Chrome (version 159 when this was written), 218 pixels differ. 53 of them are in the two inner corners, and the 165 others along the other edges. All are at most 1px away from an edge.

I also drew the two Ls with real curves of 25px in the corners. 173 pixels differ then: 8 in the two corners, and 165 elsewhere.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored. The red is gone, and 58,378 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, they are 0px high, and the whole canvas is dark. The CSS Battle judge gives the official code a 100% match.
