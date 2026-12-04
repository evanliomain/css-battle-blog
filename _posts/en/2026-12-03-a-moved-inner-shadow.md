---
title: "A moved inner shadow: a pink set square in 132 characters"
lang: en
ref: 2026-12-03
permalink: /2026/12/03/a-moved-inner-shadow/
description: "How one notched box and three shadows draw the December 3, 2026 CSS Battle target: a pink outlined set square with a thin white line inside."
target: /assets/targets/2026-12-03.png
target_url: https://cssbattle.dev/play/GgXicjaK8tycyOui6Ug2
colors: ["#492fb0", "#db5ead"]
player: emohdaziz
chars: 132
score: 713.68
match: 100
code: |
  <style>&{border-radius:0 0 0 50vh;corner-shape:notch;margin:65 115;color:492FB0;box-shadow:0 0 0 11Q#db5ead,inset 11Q -11Q,0 0 0 9in
---

The December 3 target is a set square on a purple canvas: a pink outline in the shape of a mirrored Γ, with a thin white line inside, along the top and down the right side. Mohamed Ali's solution draws it with a single box, `html`. `corner-shape:notch` cuts a square out of its bottom left corner. Then three shadows do the rest: a huge purple one, a thin pink one, and an inner one moved up and to the right, which leaves only a white line.

Use **Teaching colors** to tell the three shadows apart.

{% include animations/2026-12-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* the root: html */
  border-radius: 0 0 0 50vh;     /* bottom left corner only: 150px */
  corner-shape: notch;           /* that corner is cut by a square, not rounded */
  margin: 65 115;                /* html: 170 × 170 at (115, 65) */
  color: 492FB0;                 /* purple, used by the shadows with no color */
  box-shadow:
    0 0 0 11Q #db5ead,           /* pink outline, 10.39px */
    inset 11Q -11Q,              /* purple inside, moved right and up */
    0 0 0 9in;                   /* purple everywhere else */
}
```

## How it works

### 1. One box: html

`&` outside any rule is the root of the page: `html`. There is no doctype, so the page is in quirks mode. That is why `margin:65 115` works with no unit: the numbers are read as px.

In quirks mode, `html` is stretched to the height of the canvas, minus its margins: 300 − 65 − 65 = 170. The width is 400 − 115 − 115 = 170. I rendered the code with only the big shadow: `html` is a 170 × 170 box, from (115, 65) to (285, 235).

`html` has no background, and the body has none either. So inside the box, the white canvas shows. The white of the target is not painted: it is what the shadows leave.

### 2. A square notch

`border-radius:0 0 0 50vh` gives a radius to the bottom left corner only. 1vh is 3px on a 300px canvas, so 50vh = 150px.

`corner-shape:notch` changes what the radius does: instead of a rounded corner, the box loses a 150 × 150 square. It goes from x = 115 to 265 and from y = 85 to 235. What is left is a mirrored Γ:

- a bar of 170 × 20 on top, from y = 65 to 85;
- a leg of 20 × 170 on the right, from x = 265 to 285.

Without `corner-shape`, the bottom left corner is just rounded, with a radius of 150. I checked it: the render is far from the target.

### 3. The purple: a 9in shadow

A shadow with no color uses `color`. Quirks mode accepts `492FB0` without the `#`, so `color:492FB0` costs 1 character less than `color:#492FB0`.

`0 0 0 9in` is a shadow with no offset and no blur, spread by 9in = 864px. It covers the whole canvas around the shape. An outer shadow is never painted inside its own box, so the Γ stays white.

### 4. The pink outline

`0 0 0 11Q#db5ead` is spread by 11Q. 1Q is a quarter of a millimeter, 0.945px, so 11Q = 10.39px.

It is the first shadow in the list, so it is painted on top of the purple one. It follows the shape, notch included. I measured the render: the pink goes from x = 105 to 295 and from y = 55 to 245, and its notch is still 150 × 150, from the outer corner. Its inner edges are at x = 255 and y = 95. The outline has the same width everywhere.

### 5. The inner shadow, moved

`inset 11Q -11Q` is an inner shadow moved 10.39px to the right and 10.39px up, in the purple of `color`. An inner shadow paints the box minus a copy of the box, moved by the offset. Here the copy has the same notch, so the shadow covers:

- a band of 10.39px along the left edge and along the bottom;
- a band of 10.39px along both edges of the notch.

The white that is left is the part the two shapes share, a thinner Γ:

- along the top, from x = 125.4 to 285, and from y = 65 to 74.6;
- down the right side, from x = 275.4 to 285, down to y = 224.6.

This line is 20 − 10.39 = 9.6px wide. The target line is 10px wide: the last row and column are only 0.4px off. In my render, the edge pixels are a mix of white and purple, and the site gives the solution a 100% match.

## Golf notes

- One box draws everything: the notch gives the shape, and the three shadows give the three colors.
- Two shadows have no color: they use `color`, so the purple is written once.
- `50vh` is 150px in 4 characters, one less than `150px`. `11Q` is 10.39px in 3 characters, and `9in` is big enough to cover the whole canvas.
- `border-radius:0 0 0 50vh` puts the notch on one corner only. The other three corners have a radius of 0, so they stay square.
- `&` is the shortest way to target `html`.
- The style tag and the rule are never closed. The browser closes them at the end of the page.
