---
title: "A hole pushed into the corner: a letter t in 131 characters"
ref: 2026-03-23
permalink: /2026/03/23/a-hole-pushed-into-the-corner/
description: "How one inner shadow, shared by html and body, draws the March 23, 2026 CSS Battle target, a pale yellow letter t on green."
target: /assets/targets/2026-03-23.png
target_url: https://cssbattle.dev/play/Lzq2a3iPnY5ecRY1vnzy
colors: ["#4a9a86", "#fae29e"]
player: to1ne
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:inset 27q -27q 0 26q#fae29e;margin:85 150 165;*{margin:-50-55-130 25;border-radius:0 0 0 5in;background:#4a9a86
---

The March 23 target shows a pale yellow letter t on a green canvas, with a thick curve at the bottom. to1ne draws it with one inner shadow, shared by html and body. In body, the hole of the shadow is pushed into the top right corner, and leaves the stem and the curve. In html, the hole leaves the box, and the shadow fills the whole bar.

Use **Teaching colors** to tell the two shadows apart.

{% include animations/2026-03-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                         /* html, and body too */
  box-shadow: inset 27q -27q 0 26q#fae29e;  /* x, y, blur, spread */
  margin: 85 150 165;                       /* html: 100 × 50px */
  * {                                       /* body */
    margin: -50-55-130 25;                  /* 130 × 230px */
    border-radius: 0 0 0 5in;               /* bottom left corner */
    background: #4a9a86;                    /* goes to the canvas */
```

## How it works

### 1. A small html

CSS Battle pages have no doctype, so they are in quirks mode, where a margin without a unit is in px.

`margin:85 150 165` is 85 at the top, 150 on each side and 165 at the bottom. html is 400 − 300 = 100px wide. In quirks mode it also fills the height of the page, minus its margins: 300 − 85 − 165 = 50px. This box of 100 × 50 is the bar of the t.

### 2. A bigger body

The nested `*` matches body, which gets its own margin. `-50-55-130 25` is four values, because a minus sign starts a new number: −50 at the top, −55 on the right, −130 at the bottom, 25 on the left.

A negative margin pushes a side outward. body starts 25px to the right of html's left side, and goes 55px past its right side: 100 − 25 + 55 = 130px wide. In quirks mode it stretches in height too: 50 + 50 + 130 = 230px. It goes from x = 175 to 305, and from y = 35 to 265.

### 3. A background that leaves its box

Only the nested rule has a background, so html has none. In that case, the browser takes body's background for the whole canvas, and does not paint it in body's box.

This matters here. body is in front of html, and covers the right part of the bar. If the green were painted in its box, it would hide that part.

### 4. A shadow with a hole

An `inset` shadow is painted inside the box, around a hole. `26q` is the spread: it shrinks the hole by 24.57px on each side. `27q -27q` is the offset: it moves the hole by 25.51px to the right and 25.51px to the top.

In body, this gives:

- on the left and at the bottom, 24.57 + 25.51 = 50.08px of shadow;
- on the right and at the top, 24.57 − 25.51 = −0.94px, so nothing: the hole goes past these two sides.

What is left is a thick L.

### 5. The curve

`border-radius:0 0 0 5in` rounds the bottom left corner only. `5in` is 480px, too much for a box of 130 × 230. The browser cuts the radius down until it fits: 130px, the full width. The outer curve is a quarter of a circle, with its center at (305, 135).

The hole gets a round corner too. Its radius would be 130 − 24.57 = 105.43px, but the hole is only 80.87px wide. Cut down to that width, the radius is 80.87px, with its center at (305.94, 134.07). This is the curve of the target, less than 1px away from a circle of radius 80 around (305, 135). The two circles have almost the same center, so the curve keeps almost the same thickness all along.

### 6. The bar

html gets the same shadow. Its box is 100 × 50, so its hole is 50.87px wide, but only 50 − 2 × 24.57 = 0.87px tall. The offset moves this slit up, to y = 84.06. It ends at y = 84.93, just above the box, which starts at y = 85. So the shadow fills the whole box, and html is a plain yellow bar.

body's shadow is painted over it, in the same color. The left end of the bar is outside body. The right end shows through body's hole.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One `box-shadow` serves two boxes. With an `html` rule and a `body` rule that each have their own shadow, the same picture takes 176 characters. With the shadow alone in a `*` rule, then `html` and `body` rules for the rest, it takes 139.
- The nested `*` is 3 characters shorter than `body`, which takes 134 for the same picture.
- The background has to be in the nested rule. In the outer one, the length is the same (131), but html gets it too. Then the canvas takes html's background, body paints its own green in its box, and the right end of the bar is hidden: 1,230 pixels change.
- The offset is a bit bigger than the spread, and this is what empties the slit. With `26q -26q`, it stays inside html, as a green line on the top row of the right end of the bar, and the edge of body's shadow moves too: 385 pixels change.
- `27q -27q` needs its space. In `27q-27q` (130 characters), the browser reads one number with the unit `q-27q`, which does not exist. The shadow is dropped, and only the green canvas is left: 16,896 pixels change.
- In the margin, the numbers have no unit, so the minus sign is enough. With `-50 -55 -130 25`, the same picture takes 133 characters. No space is needed before the `#` either: with `26q #`, it takes 132.
- `27q` and `26q` are 3 characters each, and add up to 50.08px. `25px -25px 0 25px` would be exactly 50px thick, but takes 134 characters. 187 pixels change, all on the inner edge of body's shadow.
- `5in` needs no measuring: any radius of 130px or more gives the same picture. `2in`, `4cm` and `9in` are just as long and do the same, `130px` takes 133 characters. `1in` is only 96px, and 3,182 pixels change.
- `50%` is as short as `5in`, but it is half the width and half the height, 65 × 115: the corner becomes an ellipse, and 3,860 pixels change.
- `0 0 0 5in` is shorter than the full name of the corner: with `border-bottom-left-radius:5in`, the same picture takes 137 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bar, the stem and the outer curve are where the target has them, but the inner curve is wider. The radius of the hole's corner is not cut down to the width of the hole: it stays at 105.43px, and the curve is up to 11.3px away from the target's. 1,299 pixels differ from the target by more than 8 in one channel, up to 176.

This depends on the version of the browser. In Chrome 143 and Chrome 151, the same code gives the inner curve of the target, and 377 pixels differ: 50 are on the right side of the stem, and the others are all within 1px of the two curves. The animation above shows this version. The pixel counts of the golf notes come from Chrome 159. The CSS Battle judge gives the official code a 100% match.
