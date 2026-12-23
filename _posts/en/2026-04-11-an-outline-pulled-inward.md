---
title: "An outline pulled inward: a two-tone L in 165 characters"
ref: 2026-04-11
permalink: /2026/04/11/an-outline-pulled-inward/
description: "How one rule draws html and body as two purple pills with a square corner, and how a negative outline-offset puts a turquoise core in each, in the April 11, 2026 CSS Battle target."
target: /assets/targets/2026-04-11.png
target_url: https://cssbattle.dev/play/ft5s82FyfTiDn52Sh3aT
colors: ["#ddffe6", "#6d62ba", "#a1e6e4"]
player: beo
chars: 165
score: 683
match: 100
code: |
  <style>*{background:#0F42;border:solid+53q#6D62BA;border-radius:9in 9in 9in 0;margin:60 190 60 110;outline:solid+22q#A1E6E4;outline-offset:-53q;*{margin:30-130-50-50
---

The April 11 target shows a thick purple L with round ends, and a thinner turquoise L inside it, on a mint green canvas. Beo builds it from two boxes, html and body, that share one rule. A 50px border fills each box with purple. An outline, pulled 50px into the box, draws the turquoise core.

With **Teaching colors**, the borders and outlines of html and body get their own color: you see which one covers the other.

{% include animations/2026-04-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body (head and style are not displayed) */
  background: #0F42;             /* translucent green: #ddffe6 on the white canvas */
  border: solid +53q #6D62BA;    /* 50px in my Chrome: fills the box with purple */
  border-radius: 9in 9in 9in 0;  /* three round corners, square bottom left */
  margin: 60 190 60 110;         /* html: 100 × 180 at (110, 60) */
  outline: solid +22q #A1E6E4;   /* 20px in my Chrome, turquoise */
  outline-offset: -53q;          /* pulled in by 50px */
  * {                            /* * *: body */
    margin: 30-130-50-50;        /* body: 180 × 100 at (110, 140) */
    /* the end of the code closes the rules */
```

## How it works

### 1. One rule for html and body

The first `*` matches every element: html, body, and also head and style, which are not displayed. The nested `*` stands for `* *`: an element inside another one. html is inside nothing, so only body takes this second margin. Both selectors have the same specificity, zero. The nested rule comes later, so it wins on body.

### 2. html: 100 × 180

CSS Battle pages have no doctype, so they are in quirks mode, where unitless lengths in margins count as pixels.

`margin:60 190 60 110` is 60 at the top and bottom, 190 on the right, 110 on the left. html is 400 − 190 − 110 = 100px wide. In quirks mode, it stretches to the height of the viewport, minus its margins: 300 − 60 − 60 = 180. getBoundingClientRect gives 110, 60, 100 × 180.

### 3. A translucent green for the canvas

`#0F42` is `#00FF44` with an opacity of 2/15. html's background goes to the whole canvas. Over the white page, the red channel gives 255 × 13/15 = 221, green stays at 255, blue gives 230: `#ddffe6`.

body has the same background, but it does not show: a 50px border covers the box, and the inside is 0px tall. With `background:none` on body, not a single pixel changes.

### 4. A border that fills the box

One `q` is a quarter of a millimeter, 0.945px. `53q` is 50.08px, and getComputedStyle gives a 50px border in my Chrome. Two 50px borders use up the 100px of html's width. What is left inside is 0 × 80, a vertical line from (160, 110) to (160, 190). The box is all purple.

### 5. Three round corners, one square

`border-radius:9in 9in 9in 0` goes clockwise from the top left: only the bottom-left corner has no radius. 9in is 864px, far more than the box can hold. When the radii of a side do not fit, the browser scales all of them by the same factor. The tightest side is 100px long and asks for 864 + 864, so each radius becomes 864 × 100 / 1728 = 50px. The top of html is a half circle of radius 50, centered at (160, 110).

### 6. The outline, pulled inward

An outline is normally drawn outside the border. `outline-offset:-53q` moves it in by 50px on each side. The 100 × 180 box shrinks to 0 × 80: the outline surrounds that vertical line. `22q` is 20.79px, and getComputedStyle gives 20px. So the outline covers 20px on each side of the line: 40 × 120, at (140, 90), with nothing left empty in the middle.

The outline follows the shape of the box: a half circle of radius 20 at the top, a square corner at the bottom left.

### 7. body: the same shape, lying down

body sits in html's inside: 0 × 80 at (160, 110). `margin:30-130-50-50` is 30 at the top, −130 on the right, −50 at the bottom, −50 on the left. The negative margins make body larger than its parent:

- width: 0 + 130 + 50 = 180, from x = 160 − 50 = 110;
- height, in quirks mode: 80 − 30 + 50 = 100, from y = 110 + 30 = 140.

getBoundingClientRect gives 110, 140, 180 × 100. The bottom-left corner is at (110, 240), the same as html's. The right end is a half circle of radius 50, centered at (240, 190), and body's outline is 120 × 40 at (140, 170).

### 8. Each one hides the other's extra corners

The rule rounds three corners, but the L only needs two round corners per bar. Four corners are extra, and all are covered:

- body's round top-left corner, at (110, 140), falls on html's purple;
- html's round bottom-right corner, at (210, 240), lies under body's purple;
- the top-left corner of body's outline, at (140, 170), lies under html's outline, which is painted over body;
- the bottom-right corner of html's outline, at (180, 210), falls on body's outline.

The paint order matters. With `position:relative` on body, body and its outline go over html's outline: body's purple cuts the turquoise of the vertical bar, and 1,280 pixels change.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One rule serves two boxes. With separate `html{…}` and `body{…}` rules, and no background on body (268 characters), the picture is the same.
- The nested `*` is shorter than a name. With `body{` in its place (168 characters), the picture is the same.
- `#0F42` is 5 characters, the opaque `#DDFFE6` 7. With `#DDFFE6` (167 characters), the picture is the same.
- `53q` is 3 characters, `50px` 4. With `50px` for the border and `-50px` for the offset (167 characters), the picture is the same. No other whole number of `q` gives 50px here: with a `52q` border I get 49px, with `54q` 51px, and 945 and 2,123 pixels change.
- `22q` is 3 characters, `20px` 4. With `20px` (166 characters), the picture is the same. `21q` gives 19px and `23q` 21px: 550 and 545 pixels change.
- `9in` is a short way to say "as round as possible". With `50px 50px 50px 0` (168 characters), the picture is the same.
- The fourth radius matters. With a single `9in` (155 characters), the bottom-left corner of the L gets round too: 642 pixels change.
- Without `outline-offset` (145 characters), the outlines are drawn around the boxes instead of inside: 23,273 pixels change.
- Unitless margins count as px in quirks mode. With `px` on all of them (184 characters), the picture is the same.
- `30-130-50-50` needs no spaces: each minus starts a new number. With `30 -130 -50 -50` (168 characters), the picture is the same.
- `53q#6D62BA` and `22q#A1E6E4` need no space before the `#`. With the two spaces (167 characters), the picture is the same.
- In `solid+53q` and `solid+22q`, the plus sign separates the two values. A space does the same for the same length: the picture is the same.
- The code ends inside the rules: the end of the code closes them. With `}}` at the end (167 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 374 pixels differ from the target by more than 8 in one channel, all on the edges of the round ends, within 0.6px of their circles: the same edge pixels get a different shade. The canvas is one level apart in green: rgb(221, 255, 230) in my render, rgb(221, 254, 230) in the target. The CSS Battle judge gives the official code a 100% match.
