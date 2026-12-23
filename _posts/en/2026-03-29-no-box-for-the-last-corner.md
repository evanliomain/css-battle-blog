---
title: "No box for the last corner: three squares and a cross in 109 characters"
ref: 2026-03-29
permalink: /2026/03/29/no-box-for-the-last-corner/
description: "How three empty boxes, two shared shadows and three quarter turns draw the March 29, 2026 CSS Battle target, three white squares over a salmon cross."
target: /assets/targets/2026-03-29.png
target_url: https://cssbattle.dev/play/B1XIP7oUnuY68v1FX438
colors: ["#6319ff", "#fff", "#fb8c79"]
player: kieron
chars: 109
score: 741.54
match: 100
code: |
  <p><style>*{background:#6319ff;margin:37.5%50%;box-shadow:74q 74q 0 53q#fff,32q 32q 0 53q#FB8C79;rotate:90deg
---

The March 29 target is three white squares over a salmon cross, on an electric purple background. The bottom right corner is empty. Kieron draws it with one rule for three empty boxes: html, body and p. Each box has the same two shadows, a white square and a salmon one, and each box is turned a quarter more than its parent. Three boxes fill three corners.

Use **Teaching colors** to see which box draws which square.

{% include animations/2026-03-29.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* the third box, inside body */
<style>
* {                             /* html, body and p */
  background: #6319ff;          /* html's goes to the whole canvas */
  margin: 37.5% 50%;            /* html: 150px and 200px; body and p: 0 */
  box-shadow:
    74q 74q 0 53q #fff,         /* a white square, on top */
    32q 32q 0 53q #FB8C79;      /* a salmon square, under it */
  rotate: 90deg;                /* html 90, body 180, p 270 degrees */
```

## How it works

### 1. Three boxes, one rule

`*` matches every element. Three of them are displayed: html, body and p. They are nested: p is in body, and body is in html.

`background:#6319ff` goes to all three. The background of html is painted on the whole canvas: that is the purple. The other two backgrounds have nothing to paint, because their boxes are 0 × 0. I checked with a lime background on body and p: no lime pixel shows up.

### 2. Three boxes on one point

A margin in % is a share of the width of the parent, even at the top and at the bottom.

- For html, the parent width is the 400px of the page. 37.5% is 150px, and 50% is 200px. The width left is 400 − 200 − 200 = 0px. CSS Battle pages have no doctype, so they are in quirks mode, where html fills the height of the page minus its margins: 300 − 150 − 150 = 0px. html is a 0 × 0 box at (200, 150), the center of the canvas.
- For body, the parent is html, which is 0px wide. 37.5% and 50% of 0 are 0: no margin at all.
- For p, the parent is body, also 0px wide: no margin either.

So the three boxes are 0 × 0, on the same point.

### 3. A white square from nothing

`74q 74q 0 53q#fff` is a move to the right, a move down, no blur, a spread and a color. `q` is a quarter of a millimeter: 96 / 101.6 = 0.945px.

74q is 69.92px and 53q is 50.08px. The spread makes the 0 × 0 box grow by 50.08px on every side: a square of 100.16px. Before any turn, its center is 69.92px to the right of the center of the canvas, and 69.92px below it.

A shadow is never painted under its own box. Here the box is 0 × 0, so nothing is missing.

### 4. A salmon square under it

`32q 32q 0 53q#FB8C79` is a square of the same size, moved by 30.24px only. It is closer to the center.

In a list of shadows, the first one is on top. The white square hides a 60 × 60px corner of the salmon one. What is left of the salmon is an L, 40px thick.

### 5. Turns that add up

`rotate:90deg` turns a box, its shadows and everything inside it. The three boxes turn around the same point, the center of the canvas.

- html turns by 90 degrees. Its two shadows go from the bottom right to the bottom left.
- body is inside html, so it is already turned by 90 degrees. Its own turn makes 180: its shadows go to the top left.
- p is inside body: 180 + 90 = 270 degrees. Its shadows go to the top right.

I checked by hiding the shadows of two boxes and keeping those of the third one.

### 6. Three Ls make a cross

p is painted over body, and body over html. But no salmon square lands on the white square of another box: each one stops at the edge. Each white square only hides the salmon of its own box.

The three salmon squares do overlap each other, in the center. They have the same color, so the three Ls look like one cross.

### 7. The missing square

The bottom right corner is where the shadows are before any turn: 0 degrees, or 360. No box has this angle, because html, the first one, is already turned.

A fourth nested box would land there. I checked with a `<b>` inside p, set to `display:block`: its turn is 360 degrees, and a fourth white square fills the corner.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- Two shadows are written, six are painted. `*` gives the list to the three boxes, and `rotate` sends each copy to its corner.
- `;rotate:90deg` takes 13 characters. Without it (96 characters), the three boxes draw in the same corner, the bottom right one, and 45,512 pixels change.
- `<p>` is a third box for 3 characters. Without it (106 characters), the top right square is gone, with its part of the cross: 12,678 pixels change.
- The % in the margins do two jobs: they center html, and they are 0 for body and p. `margin:150 200` is one character shorter (108 in total), but then body and p have margins too. The boxes leave the center, and 56,631 pixels change.
- Two values are needed. With `margin:50%` (104 characters), the top margin is 200px: the whole drawing goes down by 50px, and 32,796 pixels change.
- No space is needed after a %. `37.5% 50%` gives the same picture in 110 characters.
- No space is needed before a `#`. With one in each shadow, the same picture takes 111 characters.
- `q` is one character shorter than `px`. The six lengths written `70px`, `30px` and `50px` take 115 characters.
- The `0` of the blur is needed. Without it in both shadows (105 characters), `53q` is the blur and the spread is 0. The shadow of a 0 × 0 box is then 0 × 0 too: the squares and the cross are gone, and 41,594 pixels change.
- The order of the shadows matters. With the salmon first (109 characters too), it covers a corner of each white square, and 11,403 pixels change.
- `90deg` is 2 characters shorter than `.25turn`, which gives the same picture in 111.
- The rule and the `<style>` tag are never closed. With `}</style>` at the end, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 754 pixels differ from the target by more than 8 in one channel, all of them on the edges of the squares and of the cross. This comes from `q`: some edges are up to 0.31px away from a whole pixel. With `70px`, `30px` and `50px` instead, my render is identical to the target, pixel for pixel. The CSS Battle judge gives the official code a 100% match.
