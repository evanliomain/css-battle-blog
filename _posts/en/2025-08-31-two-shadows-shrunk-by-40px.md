---
title: "Two shadows shrunk by 40px: a black outline with white corners in 120 characters"
ref: 2025-08-31
permalink: /2025/08/31/two-shadows-shrunk-by-40px/
description: "How one invisible box and its three shadows, one grown and two shrunk, draw the August 31, 2025 CSS Battle target."
target: /assets/targets/2025-08-31.png
target_url: https://cssbattle.dev/play/ZiqvLe1OqThdaLBZJL1Z
colors: ["#e8ad6d", "#ffffff", "#000000"]
player: beo
chars: 120
score: 727.45
match: 100
code: |
  <style>&{background:#E8AD6D;border-radius:0 32q;margin:90 140;box-shadow:5pc 5pc 0-5ch#FFF,-5pc -5pc 0-5ch#FFF,0 0 0 5ch
---

The August 31 target shows a thick black square outline on a sand background. Two of its corners are round. The two others, at the top left and at the bottom right, are covered by a white square. Beo draws all of it with html alone. The box itself does not show: one shadow grows around it and makes the outline, two others shrink and make the white squares.

Use **Teaching colors** to tell the three shadows apart.

{% include animations/2025-08-31.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                           /* html */
  background: #E8AD6D;        /* goes to the whole canvas */
  border-radius: 0 32q;       /* two sharp corners, two round ones */
  margin: 90 140;             /* 120 × 120px, in the center */
  box-shadow:
    5pc 5pc 0-5ch#FFF,        /* 40px square, bottom right */
    -5pc -5pc 0-5ch#FFF,      /* 40px square, top left */
    0 0 0 5ch                 /* the outline, in the text color */
```

## How it works

### 1. A box you cannot see

Outside any other rule, `&` matches html. The side margins leave 400 − 2 × 140 = 120px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 90 = 120px. The box goes from x = 140 to x = 260, and from y = 90 to y = 210.

The background of html goes to the whole canvas. The box has the same color as everything around it, so it does not show. It is there to give its shape to three shadows.

### 2. Two sharp corners, two round ones

With two values, `border-radius` gives the first one to the top left and bottom right corners, and the second one to the top right and bottom left corners. 1q is a quarter of a millimeter, so `32q` is 30.24px.

### 3. The outline is a shadow that grows

A shadow takes two offsets, a blur, a spread and a color. In `0 0 0 5ch`, only the spread is not zero. The shadow stays behind the box and grows on each side by five times the width of a 0: 40px in my Chrome. It is 120 + 2 × 40 = 200px wide.

A shadow is not painted under its own box. The middle keeps the color of the canvas, and what is left is an outline 40px thick. It has no color of its own, so it takes the color of the text, black by default.

The corners do not all grow the same way:

- a corner with a radius of 0 stays sharp, whatever the spread;
- a round corner gets a larger radius. I compared the shadow with boxes of several radii: 69.65px is the closest one, a little less than 30.24 + 40.

### 4. Two shadows that shrink

`5pc` is 5 × 16 = 80px. The first shadow moves 80px to the right and 80px down. The second one has the opposite offsets.

A negative spread takes 40px off each side: 120 − 2 × 40 = 40px. Each shadow is now a 40px square. The radius also loses 40px. It was only 30.24px, so nothing is left of it, and the four corners are sharp.

From the center of the box, at (200, 150), the first shadow goes to (280, 230). It fills exactly the corner of the outline.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| outline | 100 to 300 | 50 to 250 | 200 × 200px |
| inside of the outline | 140 to 260 | 90 to 210 | 120 × 120px |
| top left white square | 100 to 140 | 50 to 90 | 40 × 40px |
| bottom right white square | 260 to 300 | 210 to 250 | 40 × 40px |

### 5. The black shadow comes last

The white squares and the outline overlap. In a list of shadows, the first one is on top. The black one is written last, so it goes under the two white ones. The order of the two white ones does not matter: they do not touch each other.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The black shadow has no color. With `#000`, the same picture takes 124 characters.
- With the black shadow first in the list (120 characters too), the white squares disappear, and 3,200 pixels change. That is the area of the two squares.
- An outline would be painted over the shadows. With `outline:5ch solid` in place of the last shadow (128 characters), the white squares disappear too, and 3,560 pixels change. The 360 others are on the edges of the round corners.
- `0-5ch#FFF` has no space. After a 0 with no unit, the minus sign starts a new value, and so does the `#` after `5ch`. With all the spaces, the same picture takes 124 characters.
- The space in `-5pc -5pc` has to stay. Without it (119 characters), the browser no longer reads two lengths. The whole `box-shadow` is dropped, and 24,079 pixels change.
- The 0 before `-5ch` is the blur. Without it, `5pc -5ch` (118 characters), -5ch becomes the blur. A blur cannot be negative, so the whole `box-shadow` is dropped again.
- Without the two negative spreads and the blur, `5pc 5pc#FFF` (108 characters), the white shadows stay 120px wide, and 21,704 pixels change.
- Two values are enough for the four corners. With `0 32q 0 32q`, the same picture takes 126 characters. With `32q` alone (118 characters), the outline gets four round corners, inside and outside, and the white squares hide only a part of the two new outer ones. 798 pixels change.
- `5ch` is one character shorter than `40px`, and it is there three times: with `40px`, the same picture takes 123 characters. `5pc` is one shorter than `80px`, and it is there four times: with `80px`, 124 characters.
- `32q` is one character shorter than `30px`. The two values are not equal: with `30px` (121 characters), 377 pixels change, on the round corners.
- `&` is three characters shorter than `html`: the same picture takes 123 characters with it.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 124 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 367 pixels differ from the target. All of them are on the edges of the round corners, less than 1px away from the curve. The straight edges and the white squares are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 40,125 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 8px high, and 20,677 pixels change. The CSS Battle judge gives the official code a 100% match.
